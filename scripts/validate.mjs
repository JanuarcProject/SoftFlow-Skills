#!/usr/bin/env node
/**
 * SoftFlow Skills automated repository validator (zero external dependencies).
 * Checks agentskills.io frontmatter rules, strict YAML plain-scalar colons,
 * plugin.json schema, router links, sequential prompts, README links/em-dashes,
 * and privacy leaks.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const ALLOWED_FRONTMATTER_KEYS = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
]);

const errors = [];
const info = [];

function fail(msg) {
  errors.push(msg);
}

function parseFrontmatter(filePath, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) {
    fail(`${filePath}: missing or malformed YAML frontmatter block`);
    return null;
  }
  const lines = match[1].split(/\r?\n/);
  const data = {};
  let currentKey = null;
  let blockMode = null; // "folded" | "map"

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const isIndented = /^[ \t]+/.test(line);
    if (isIndented) {
      if (!currentKey) {
        fail(`${filePath}: unexpected indentation at frontmatter line ${i + 2}`);
        continue;
      }
      if (blockMode === "folded") {
        data[currentKey] = data[currentKey] ? `${data[currentKey]} ${line.trim()}` : line.trim();
      } else if (blockMode === "map") {
        const sub = line.trim().match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (!sub) {
          fail(`${filePath}: invalid metadata entry at frontmatter line ${i + 2}: ${line}`);
        } else {
          data[currentKey][sub[1]] = sub[2].replace(/^["']|["']$/g, "");
        }
      }
      continue;
    }

    const kv = line.match(/^([a-zA-Z0-9_-]+):(.*)$/);
    if (!kv) {
      fail(`${filePath}: invalid YAML key/value at frontmatter line ${i + 2}: ${line}`);
      continue;
    }
    const key = kv[1];
    const rest = kv[2].trim();
    if (!ALLOWED_FRONTMATTER_KEYS.has(key)) {
      fail(`${filePath}: disallowed top-level frontmatter key "${key}" (allowed: ${[...ALLOWED_FRONTMATTER_KEYS].join(", ")})`);
    }
    currentKey = key;
    if (rest === ">-" || rest === ">" || rest === "|-" || rest === "|") {
      blockMode = "folded";
      data[key] = "";
    } else if (rest === "") {
      blockMode = "map";
      data[key] = {};
    } else {
      blockMode = null;
      const isQuoted =
        (rest.startsWith('"') && rest.endsWith('"')) ||
        (rest.startsWith("'") && rest.endsWith("'"));
      if (!isQuoted && /:\s/.test(rest)) {
        fail(`${filePath}: unquoted ": " inside plain YAML scalar for "${key}" at line ${i + 2}`);
      }
      data[key] = isQuoted ? rest.slice(1, -1) : rest;
    }
  }
  return data;
}

// 1. Validate all skills/*/SKILL.md
const skillsDir = path.join(ROOT, "skills");
const skillFolders = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

let totalDescChars = 0;
for (const folder of skillFolders) {
  const skillFile = path.join(skillsDir, folder, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    fail(`skills/${folder}: missing SKILL.md`);
    continue;
  }
  const raw = fs.readFileSync(skillFile, "utf8");
  const fm = parseFrontmatter(`skills/${folder}/SKILL.md`, raw);
  if (!fm) continue;

  if (fm.name !== folder) {
    fail(`skills/${folder}/SKILL.md: name "${fm.name}" does not match folder "${folder}"`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name || "") || (fm.name || "").length > 64) {
    fail(`skills/${folder}/SKILL.md: invalid name format "${fm.name}"`);
  }
  const desc = typeof fm.description === "string" ? fm.description.trim() : "";
  if (!desc) {
    fail(`skills/${folder}/SKILL.md: empty description`);
  } else if (desc.length > 1024) {
    fail(`skills/${folder}/SKILL.md: description exceeds 1024 chars (${desc.length})`);
  }
  totalDescChars += desc.length;
  const words = raw.trim().split(/\s+/).length;

  // Validate progressive-disclosure child references (references/*.md)
  const refMatches = [...new Set([...raw.matchAll(/references\/([a-z0-9-]+\.md)/g)].map((m) => m[1]))];
  const refsDir = path.join(skillsDir, folder, "references");
  const diskRefs = fs.existsSync(refsDir)
    ? fs.readdirSync(refsDir).filter((f) => f.endsWith(".md")).sort()
    : [];
  for (const refName of refMatches) {
    if (!fs.existsSync(path.join(refsDir, refName))) {
      fail(`skills/${folder}/SKILL.md: broken child reference references/${refName}`);
    }
  }
  for (const diskRef of diskRefs) {
    if (!refMatches.includes(diskRef)) {
      fail(`skills/${folder}/references/${diskRef}: orphan child file not linked from SKILL.md`);
    }
  }
  const refNote = diskRefs.length > 0 ? ` | refs=${diskRefs.length}` : "";
  info.push(`  ${folder.padEnd(18)} | desc=${String(desc.length).padStart(3)} chars | total=${String(words).padStart(4)} words${refNote}`);
}

// 2. Validate router links in skills/softflow/SKILL.md
const routerRaw = fs.readFileSync(path.join(skillsDir, "softflow", "SKILL.md"), "utf8");
const routerTargets = [...routerRaw.matchAll(/\.\.\/(softflow-[a-z]+)\/SKILL\.md/g)].map((m) => m[1]);
const expectedSubSkills = skillFolders.filter((f) => f !== "softflow");
for (const target of routerTargets) {
  if (!fs.existsSync(path.join(skillsDir, target, "SKILL.md"))) {
    fail(`skills/softflow/SKILL.md: broken router target ../${target}/SKILL.md`);
  }
}
for (const sub of expectedSubSkills) {
  if (!routerTargets.includes(sub)) {
    fail(`skills/softflow/SKILL.md: missing capability map entry for ${sub}`);
  }
}

// 3. Validate .claude-plugin/plugin.json
const pluginPath = path.join(ROOT, ".claude-plugin", "plugin.json");
try {
  const plugin = JSON.parse(fs.readFileSync(pluginPath, "utf8"));
  if (!plugin.author || typeof plugin.author !== "object" || typeof plugin.author.name !== "string" || !plugin.author.name.trim()) {
    fail(`.claude-plugin/plugin.json: "author" must be an object with a non-empty "name"`);
  }
  if (!Array.isArray(plugin.skills) || plugin.skills.length !== skillFolders.length) {
    fail(`.claude-plugin/plugin.json: "skills" array count (${plugin.skills?.length}) does not match skills/ folders (${skillFolders.length})`);
  } else {
    for (const rel of plugin.skills) {
      if (rel.endsWith("SKILL.md")) {
        fail(`.claude-plugin/plugin.json: skill entry "${rel}" should point to directory, not SKILL.md file`);
      }
      const fullDir = path.join(ROOT, rel);
      if (!fs.existsSync(path.join(fullDir, "SKILL.md"))) {
        fail(`.claude-plugin/plugin.json: directory "${rel}" does not contain SKILL.md`);
      }
    }
  }
} catch (err) {
  fail(`.claude-plugin/plugin.json: JSON parse error — ${err.message}`);
}

// 4. Validate prompts/en/ sequential numbering (00..N)
const promptsDir = path.join(ROOT, "prompts", "en");
const promptFiles = fs.readdirSync(promptsDir).filter((f) => f.endsWith(".txt")).sort();
const seenNums = new Set();
for (let i = 0; i < promptFiles.length; i++) {
  const m = promptFiles[i].match(/^(\d{2})-/);
  const expected = String(i).padStart(2, "0");
  if (!m) {
    fail(`prompts/en/${promptFiles[i]}: missing NN- prefix`);
  } else {
    if (seenNums.has(m[1])) fail(`prompts/en/${promptFiles[i]}: duplicate prefix ${m[1]}`);
    seenNums.add(m[1]);
    if (m[1] !== expected) fail(`prompts/en/${promptFiles[i]}: expected prefix ${expected}, got ${m[1]}`);
  }
}

// 5. Validate README.md (0 em dashes + local file links exist)
const readmeRaw = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
const emDashes = (readmeRaw.match(/\u2014/g) || []).length;
if (emDashes > 0) {
  fail(`README.md: contains ${emDashes} em dash(es) (\\u2014)`);
}
for (const m of readmeRaw.matchAll(/\[[^\]]+\]\(([^)#]+)\)/g)) {
  const target = m[1].trim();
  if (/^https?:\/\//i.test(target) || target.startsWith("mailto:")) continue;
  const resolved = path.join(ROOT, target);
  if (!fs.existsSync(resolved)) {
    fail(`README.md: broken local link "${target}"`);
  }
}

// 6. Privacy & leftover-brand scan across tracked text files
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (/\.(md|txt|json|yml|yaml|mjs)$/i.test(entry.name)) out.push(p);
  }
  return out;
}
const leakPatterns = [
  { name: "Personal path", re: /C:\\Users\\|\/Users\/[a-z]/ },
  { name: "Personal handle", re: /bnyhamdi|bnyhmdi/i },
  { name: "Private project", re: /rpl2|smektan|pawiyatan/i },
  { name: "Leftover modflow", re: /\bmodflow\b/i },
  { name: "API key", re: /\bsk-[a-zA-Z0-9]{10,}|ghp_[a-zA-Z0-9]{10,}|AIza[a-zA-Z0-9_-]{20,}/ },
];
for (const file of walk(ROOT)) {
  if (path.resolve(file) === path.resolve(ROOT, "scripts", "validate.mjs")) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const p of leakPatterns) {
    if (p.re.test(text)) {
      fail(`${path.relative(ROOT, file)}: leak pattern matched (${p.name})`);
    }
  }
}

console.log(`SoftFlow Validator Summary (${skillFolders.length} skills, total description chars=${totalDescChars}):`);
for (const line of info) console.log(line);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
} else {
  console.log(`\nPASS: All validation checks succeeded (0 errors, ${promptFiles.length} sequential prompts, 0 em dashes in README, 0 leaks).`);
}
