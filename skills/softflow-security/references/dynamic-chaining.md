# Safe Dynamic Checks, Attack Chaining (`CHAIN-*`), & Incident Response *(Child of `softflow-security`)*

Read this file **only** when running safe local/staging dynamic verification, synthesizing Attack Chains (`CHAIN-*`), or handling Mode D (Incident / Leaked Secret).

## 1. Safe Dynamic Checks *(Local / Staging Owned Assets Only)*
- Use 4 synthetic owned test accounts (**Anon, User A, User B, Admin**) strictly on local or staging environments—never production or third-party hosts:
  - Verify the real **Access Matrix** (`Anon | User A | User B | Admin | Expected | Diff`) against `PRD.md` / `SECREQ-*`.
  - Verify HTTP security headers, cookie flags (`HttpOnly`, `Secure`, `SameSite`), foreign CORS preflight behavior, expired/tampered tokens, harmless unique input markers (for reflected/stored encoding checks), a few dozen requests for rate limits, and 2 concurrent requests on test stock/coupons for race conditions.
  - **Stop immediately once a weakness is proven**—never run DoS, brute-force, or destructive payloads.

## 2. Attack Chaining (`CHAIN-*`)
- Before finalizing an audit, synthesize all `Medium`, `Low`, and `Info` findings together:
  - Ask: *"Can 2–3 minor flaws chain together into a `High` or `Critical` exploit scenario?"*
  - Record each proven chain as `CHAIN-*`, raise its effective priority accordingly, and explicitly identify the **cheapest single link to break first**.

## 3. Mode D — Incident / Leaked Secret Playbook
Execute strictly in order:
1. **Contain & Rotate:** Immediately revoke exposed credentials/API keys/tokens at the provider and invalidate compromised sessions. *(Removing a secret from git history never undoes prior exposure).* Mask secret values in all logs and reports.
2. **Trace Impact:** Inspect audit/access logs to establish exposure window and affected resources.
3. **Recover Root Cause:** Fix the leak path (wrong public env prefix, committed `.env`, debug log dump, misconfigured bucket) via `softflow-build`.
4. **Notify:** Flag whether affected users/regulators may need notification (mark legal requirements `TBD` for legal counsel).
5. **Prevent:** Enable pre-commit & CI secret scanning (`gitleaks`/`trufflehog`) and branch protection.
