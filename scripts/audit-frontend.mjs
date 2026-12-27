#!/usr/bin/env node
/**
 * SoftFlow Static Frontend DNA & Quality Auditor (Zero-Dependency, Node 18+).
 *
 * Usage:
 *   node scripts/audit-frontend.mjs <page.html> [--ref <ref.html> ...] [--min 75]
 *                                   [--preview] [--free-layout] [--strict] [--json] [--check-images]
 *   node scripts/audit-frontend.mjs --selftest
 *
 * Checks: DNA fidelity vs reference HTML (fonts, radius, spacing, sections, motion, SVG/vector,
 * palette roles), adjacent monotonous card detection, real copy (no lorem/TODO), no internal spec
 * ID leaks, prefers-reduced-motion, duplicate IDs, complete </html>, local/remote image checks.
 * Exit 0 = all gates pass, 1 = gate failed, 2 = usage/IO error.
 */

import fs from "node:fs";
import path from "node:path";

const FILLER_RE = /\b(?:lorem ipsum|dolor sit amet|TODO|FIXME|placeholder text)\b|your (?:company|brand) here|\[insert\b/gi;
const SPEC_LEAK_RE = /\b(?:REQ|SCR|MOD|API|TBL|ADR|NFR|FIT|SECREQ|VULN|BOUND)-\d+\b/g;

function readWithLocalCss(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const dir = path.dirname(path.resolve(htmlPath));
  let css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");
  for (const m of html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/gi)) {
    const href = m[1].trim();
    if (!/^https?:|^\/\//i.test(href)) {
      const full = path.resolve(dir, href.split("?")[0]);
      if (fs.existsSync(full) && fs.statSync(full).isFile()) {
        css += "\n" + fs.readFileSync(full, "utf8");
      }
    }
  }
  const js = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join("\n");
  const scriptSrcs = [...html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1]);
  return { html, css, js, scriptSrcs, dir };
}

function jaccard(a, b) {
  const sa = new Set(a);
  const sb = new Set(b);
  if (sa.size === 0 && sb.size === 0) return 1;
  let inter = 0;
  for (const x of sa) if (sb.has(x)) inter++;
  return inter / (sa.size + sb.size - inter);
}

function classifyArchetype(blockHtml, index, total) {
  const tag = (blockHtml.match(/^<([a-z]+)/i)?.[1] || "section").toLowerCase();
  if (tag === "header") return "header";
  if (tag === "footer") return "footer";
  const idCls = (blockHtml.match(/^<[^>]+>/)?.[0] || "").toLowerCase();
  if (index <= 1 && /<h1\b/i.test(blockHtml)) return "hero";
  if (/faq|tanya|<details\b/i.test(idCls) || /<details\b/i.test(blockHtml)) return "faq";
  if (/pric|harga|paket|plan/i.test(idCls)) return "pricing";
  if (/testimoni|ulasan|review|kata/i.test(idCls)) return "testimonials";
  if (/kontak|contact|book|daftar|cta/i.test(idCls) && index >= total - 3) return "cta/contact";
  if (/step|cara|alur|proses|how/i.test(idCls)) return "steps";
  if (/stat|angka|metric/i.test(idCls)) return "stats";
  if (/gallery|galeri|katalog|catalog|properti|portofolio|produk|armada/i.test(idCls)) return "catalog/gallery";
  return "section";
}

function extractSections(html) {
  const stripped = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "");
  const matches = [...stripped.matchAll(/<(header|section|footer)\b([^>]*)>([\s\S]*?)<\/\1>/gi)];
  return matches.map((m, idx) => {
    const tag = m[1].toLowerCase();
    const attrs = m[2] || "";
    const inner = m[3] || "";
    const id = attrs.match(/\bid=["']([^"']+)["']/i)?.[1] || "";
    const childClasses = [];
    for (const cm of inner.matchAll(/<(?:article|li|div|a|figure)\b[^>]*\bclass=["']([^"']+)["']/gi)) {
      const sig = cm[1].trim().split(/\s+/).sort().join(" ");
      if (sig) childClasses.push(sig);
    }
    const counts = new Map();
    for (const c of childClasses) counts.set(c, (counts.get(c) || 0) + 1);
    let topSig = null;
    let topCount = 0;
    for (const [k, v] of counts) {
      if (v > topCount) {
        topSig = k;
        topCount = v;
      }
    }
    return {
      tag,
      id,
      label: id ? `${tag}#${id}` : `${tag}[${idx}]`,
      archetype: classifyArchetype(m[0], idx, matches.length),
      cardSig: topCount >= 3 ? topSig : null,
      cardCount: topCount >= 3 ? topCount : 0,
    };
  });
}

function extractDna({ html, css, js, scriptSrcs }) {
  const fonts = new Set();
  for (const m of html.matchAll(/fonts\.googleapis\.com\/css2?\?[^"']*family=([^"'&]+)/gi)) {
    for (const fam of decodeURIComponent(m[1]).split("|")) {
      fonts.add(fam.split(":")[0].replace(/\+/g, " ").trim().toLowerCase());
    }
  }
  for (const m of css.matchAll(/font-family\s*:\s*([^;{}]+)/gi)) {
    const first = m[1].split(",")[0].replace(/['"]/g, "").trim().toLowerCase();
    if (first && !/^(sans-serif|serif|monospace|system-ui|inherit|var\()/.test(first)) fonts.add(first);
  }

  const radii = new Set();
  for (const m of css.matchAll(/border-radius\s*:\s*([^;{}]+)/gi)) radii.add(m[1].trim().replace(/\s+/g, " "));
  for (const m of html.matchAll(/\b(rounded(?:-[a-z0-9[\]]+)?)\b/g)) radii.add(m[1]);

  const spacing = new Set();
  for (const m of css.matchAll(/(?:padding|gap)\s*:\s*([^;{}]+)/gi)) {
    const v = m[1].trim().replace(/\s+/g, " ");
    if (v.length <= 36) spacing.add(v);
  }
  for (const m of html.matchAll(/\b((?:p|px|py|gap)-\d+(?:\.\d+)?)\b/g)) spacing.add(m[1]);

  const sections = extractSections(html);

  const motionFeats = new Set();
  const fullJs = js + " " + scriptSrcs.join(" ");
  if (/\bgsap\b/i.test(fullJs)) motionFeats.add("gsap");
  if (/ScrollTrigger/i.test(fullJs)) motionFeats.add("ScrollTrigger");
  if (/\blenis\b/i.test(fullJs)) motionFeats.add("lenis");
  if (/IntersectionObserver/.test(js)) motionFeats.add("IntersectionObserver");
  if (/requestAnimationFrame/.test(js)) motionFeats.add("rAF");
  if (/@keyframes\b/i.test(css)) motionFeats.add("keyframes");
  if (/animation-timeline\s*:/i.test(css)) motionFeats.add("css-scroll-timeline");
  if (/startViewTransition|view-transition/i.test(css + js)) motionFeats.add("view-transitions");
  if (/prefers-reduced-motion/i.test(css + js)) motionFeats.add("reduced-motion");
  if (/:hover[^{]*\{[^}]*(?:transform|translate|scale)/i.test(css)) motionFeats.add("hover-transform");

  const vectorFeats = new Set();
  const svgCount = (html.match(/<svg\b/gi) || []).length;
  if (svgCount > 0) vectorFeats.add("inline-svg");
  if (/<symbol\b/i.test(html)) vectorFeats.add("svg-sprite");
  if (/feTurbulence/i.test(html)) vectorFeats.add("grain");
  if (/stroke-linecap=["']?round/i.test(html + css)) vectorFeats.add("cap-round");
  if (/<canvas\b/i.test(html)) vectorFeats.add("canvas");

  const hexes = [...(css + " " + html).matchAll(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi)].map((m) => m[0].toLowerCase());
  const bgMatch = css.match(/(?:body|:root)[^{]*\{[^}]*background(?:-color)?\s*:\s*(#[0-9a-f]{3,6})/i);
  let bgMode = "unknown";
  if (bgMatch) {
    let h = bgMatch[1].slice(1);
    if (h.length === 3) h = [...h].map((c) => c + c).join("");
    const lum = (parseInt(h.slice(0, 2), 16) * 0.299 + parseInt(h.slice(2, 4), 16) * 0.587 + parseInt(h.slice(4, 6), 16) * 0.114) / 255;
    bgMode = lum < 0.35 ? "dark" : "light";
  }

  return {
    fonts: [...fonts],
    radii: [...radii],
    spacing: [...spacing],
    sections,
    motionFeats: [...motionFeats],
    vectorFeats: [...vectorFeats],
    svgCount,
    bgMode,
    uniqueHexCount: new Set(hexes).size,
  };
}

export function diffDna(ref, cand, { preview = false, freeLayout = false } = {}) {
  const drift = [];
  let score = 0;
  let skipped = 0;

  function part(name, weight, sim, detail) {
    if ((preview && name === "sections changed") || (freeLayout && name === "sections changed")) {
      skipped += weight;
      return;
    }
    const clamped = Math.max(0, Math.min(1, sim));
    score += weight * clamped;
    if (clamped < 0.85) drift.push(`${name} (${Math.round(clamped * 100)}%): ${detail}`);
  }

  part("fonts changed", 16, jaccard(ref.fonts.slice(0, 3), cand.fonts.slice(0, 3)), `${ref.fonts.join(",")} -> ${cand.fonts.join(",")}`);
  part("radius scale changed", 12, jaccard(ref.radii.slice(0, 8), cand.radii.slice(0, 8)), `${ref.radii.slice(0, 4).join(",")} -> ${cand.radii.slice(0, 4).join(",")}`);
  part("spacing rhythm changed", 10, jaccard(ref.spacing.slice(0, 10), cand.spacing.slice(0, 10)), `${ref.spacing.length} -> ${cand.spacing.length} tokens`);

  const ar = ref.sections.map((s) => s.archetype);
  const ac = cand.sections.map((s) => s.archetype);
  const countSim = ar.length ? 1 - Math.min(1, Math.abs(ar.length - ac.length) / Math.max(ar.length, 1)) : 1;
  part("sections changed", 20, (jaccard(ar, ac) + countSim) / 2, `${ar.length} (${ar.join(">")}) -> ${ac.length} (${ac.join(">")})`);

  const missingMotion = ref.motionFeats.filter((f) => !cand.motionFeats.includes(f));
  const mSim = jaccard(ref.motionFeats, cand.motionFeats) - 0.12 * missingMotion.length;
  part("motion changed", 16, mSim, `missing [${missingMotion.join(",") || "none"}]`);

  part("vector/SVG style changed", 14, jaccard(ref.vectorFeats, cand.vectorFeats), `[${ref.vectorFeats.join(",")}] -> [${cand.vectorFeats.join(",")}]`);
  const palSim = ref.bgMode === "unknown" || cand.bgMode === "unknown" ? 1 : ref.bgMode === cand.bgMode ? 1 : 0.4;
  part("palette mode changed", 12, palSim, `${ref.bgMode} -> ${cand.bgMode}`);

  const finalScore = skipped > 0 ? Math.round((score * 100) / (100 - skipped)) : Math.round(score);
  return { score: finalScore, drift };
}

async function checkRemoteImage(url) {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
    const ct = res.headers.get("content-type") || "";
    return res.ok && (!ct || ct.startsWith("image/"));
  } catch {
    return false;
  }
}

export async function auditPage(pagePath, { refs = [], min = 75, preview = false, freeLayout = false, strict = false, checkImages = false } = {}) {
  const loaded = readWithLocalCss(pagePath);
  const dna = extractDna(loaded);
  const gates = [];
  const add = (gate, ok, evidence, fix = "", house = false) => {
    const warn = !ok && house && !strict;
    gates.push({ gate, pass: ok || warn, warn, evidence, fix: ok ? "" : fix });
  };

  for (const r of refs) {
    const rdna = extractDna(readWithLocalCss(r));
    const { score, drift } = diffDna(rdna, dna, { preview, freeLayout });
    add(
      `fidelity vs ${path.basename(r)}`,
      score >= min,
      `${score}/100 (min ${min})${drift.length ? "; drift: " + drift.slice(0, 5).join(" | ") : ""}`,
      "align drifted traits to the reference DNA"
    );
  }

  const visibleHtml = loaded.html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, "");
  const fillerHits = [...new Set([...visibleHtml.matchAll(FILLER_RE)].map((m) => m[0]))];
  add("real copy (no lorem/TODO)", fillerHits.length === 0, fillerHits.join(", ") || "clean", "replace placeholder text with real copy");

  const leakHits = [...new Set([...visibleHtml.matchAll(SPEC_LEAK_RE)].map((m) => m[0]))];
  add("no internal spec ID leaks", leakHits.length === 0, leakHits.join(", ") || "0 leaks", "remove internal REQ/SCR/MOD/API IDs from visible UI");

  const hasMotion = dna.motionFeats.some((f) => f !== "reduced-motion");
  const hasReduced = dna.motionFeats.includes("reduced-motion");
  add("reduced-motion handled", !hasMotion || hasReduced, hasReduced ? "present" : hasMotion ? "missing" : "static page", "add @media (prefers-reduced-motion: reduce)");

  const adjacentSame = [];
  for (let i = 0; i < dna.sections.length - 1; i++) {
    const a = dna.sections[i];
    const b = dna.sections[i + 1];
    if (a.cardSig && b.cardSig && a.cardSig === b.cardSig) {
      adjacentSame.push(`${a.label}+${b.label} (${a.cardSig})`);
    }
  }
  add("cards not monotonous", adjacentSame.length === 0, adjacentSame.join("; ") || `${dna.sections.filter((s) => s.cardSig).length} card sections varied`, "vary card spans/fills/content between adjacent sections");

  const ids = [...visibleHtml.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]);
  const dupIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  add("unique ids", dupIds.length === 0, dupIds.join(", ") || `${ids.length} unique`, "rename duplicate element ids");

  const complete = /<\/html>\s*$/i.test(loaded.html.trim());
  add("file complete", complete, complete ? "ends with </html>" : "missing closing </html>", "finish writing truncated HTML file");

  const imgTags = [...visibleHtml.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  let emptySrc = 0;
  let missingLocal = [];
  let brokenRemote = [];
  for (const tag of imgTags) {
    const src = tag.match(/\bsrc=["']([^"']*)["']/i)?.[1]?.trim() || "";
    if (!src) {
      emptySrc++;
      continue;
    }
    if (/^data:|^blob:/i.test(src)) continue;
    if (/^https?:\/\//i.test(src)) {
      if (checkImages && !(await checkRemoteImage(src))) brokenRemote.push(src);
    } else {
      const clean = src.split("?")[0].split("#")[0];
      if (!fs.existsSync(path.resolve(loaded.dir, clean))) missingLocal.push(src);
    }
  }
  add(
    "images valid",
    emptySrc === 0 && missingLocal.length === 0 && brokenRemote.length === 0,
    `${imgTags.length} img, ${emptySrc} empty, ${missingLocal.length} missing local${checkImages ? `, ${brokenRemote.length} broken remote` : ""}`,
    "fix missing/broken image paths"
  );

  add("sections present", preview || dna.sections.length >= 3, `${dna.sections.length} structural blocks`, "verify all planned sections exist", true);
  return gates;
}

async function selftest() {
  const os = await import("node:os");
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sf-audit-"));
  const refHtml = `<!doctype html><html lang="id"><head><link href="https://fonts.googleapis.com/css2?family=Gantari:wght@400;700&display=swap" rel="stylesheet"><style>
body{font-family:'Gantari',sans-serif;background:#ffffff;color:#0b1724}
.card{border-radius:3px;padding:24px;gap:16px}
.btn:hover{transform:translateX(4px)}
@keyframes rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style></head>
<body><header id="top"><a href="#fitur">Fitur</a></header>
<section id="hero"><h1>Judul Utama</h1><svg viewBox="0 0 24 24" stroke-linecap="round"><path d="M4 4h16"/></svg></section>
<section id="fitur"><div class="card">A</div><div class="card">B</div><div class="card">C</div></section>
<section id="katalog"><article class="tile-wide">1</article><article class="tile">2</article><article class="tile">3</article></section>
<footer id="kaki">Footer</footer><script>new IntersectionObserver(()=>{});</script></body></html>`;

  const faithfulHtml = refHtml.replace("Judul Utama", "Sewa Mobil Presisi").replace("Footer", "Kaki Baru");
  const driftedHtml = `<!doctype html><html><head><style>body{font-family:Roboto;background:#090909}.card{border-radius:24px;padding:12px}</style></head>
<body><header id="dup"></header>
<section id="dup"><h1>Lorem ipsum SCR-01</h1><div class="card">1</div><div class="card">2</div><div class="card">3</div></section>
<section id="b"><div class="card">4</div><div class="card">5</div><div class="card">6</div></section></body>`;

  const refP = path.join(tmp, "ref.html");
  const goodP = path.join(tmp, "faithful.html");
  const badP = path.join(tmp, "drifted.html");
  fs.writeFileSync(refP, refHtml);
  fs.writeFileSync(goodP, faithfulHtml);
  fs.writeFileSync(badP, driftedHtml);

  const goodGates = await auditPage(goodP, { refs: [refP], min: 80, strict: true });
  const badGates = await auditPage(badP, { refs: [refP], min: 75, strict: true });
  fs.rmSync(tmp, { recursive: true, force: true });

  const failedGood = goodGates.filter((g) => !g.pass);
  if (failedGood.length > 0) {
    console.error("SELFTEST FAIL (faithful failed):", failedGood);
    process.exit(1);
  }
  const byName = Object.fromEntries(badGates.map((g) => [g.gate, g.pass]));
  for (const mustFail of ["fidelity vs ref.html", "real copy (no lorem/TODO)", "no internal spec ID leaks", "cards not monotonous", "unique ids", "file complete"]) {
    if (byName[mustFail] !== false) {
      console.error(`SELFTEST FAIL (drifted should fail "${mustFail}")`, byName);
      process.exit(1);
    }
  }
  console.log("PASS: audit-frontend.mjs selftest ok (faithful=100% PASS, drifted caught all 6 defects).");
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes("--selftest")) return selftest();
  let page = null;
  const refs = [];
  let min = 75;
  let preview = false;
  let freeLayout = false;
  let strict = false;
  let asJson = false;
  let checkImages = false;

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--ref") { refs.push(argv[++i]); continue; }
    if (a === "--min") { min = Number(argv[++i]); continue; }
    if (a === "--preview") { preview = true; continue; }
    if (a === "--free-layout") { freeLayout = true; continue; }
    if (a === "--strict") { strict = true; continue; }
    if (a === "--json") { asJson = true; continue; }
    if (a === "--check-images") { checkImages = true; continue; }
    if (!a.startsWith("-")) page = a;
  }

  if (!page || !fs.existsSync(page) || refs.some((r) => !fs.existsSync(r))) {
    console.error("Usage: node scripts/audit-frontend.mjs <page.html> [--ref <ref.html>] [--min 75] [--preview] [--free-layout] [--strict] [--json] [--check-images]");
    process.exit(2);
  }

  const gates = await auditPage(page, { refs, min, preview, freeLayout, strict, checkImages });
  if (asJson) {
    console.log(JSON.stringify(gates, null, 2));
  } else {
    for (const g of gates) {
      const tag = g.warn ? "WARN" : g.pass ? "PASS" : "FAIL";
      console.log(`${tag.padEnd(5)} ${g.gate}: ${g.evidence}${g.fix ? `\n      fix: ${g.fix}` : ""}`);
    }
    console.log(`\n${gates.filter((g) => g.pass).length}/${gates.length} automated frontend gates passed.`);
  }
  process.exit(gates.every((g) => g.pass) ? 0 : 1);
}

main();
