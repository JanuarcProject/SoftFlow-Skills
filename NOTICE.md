# Third-Party Notices & Attributions

SoftFlow Skills is licensed under the [MIT License](LICENSE), Copyright (c) 2026 JanuarcProject.

Portions of the workflow concepts, engineering guardrails, and UI/security audit principles in this repository were adapted or inspired by open-source community work. Where third-party methodologies informed our rules, all instructions in `skills/` have been rewritten and restructured for SoftFlow's modular SDLC architecture.

## Community References & Licenses

1. **unslop** by Damir Sokolovsky
   - **License:** Creative Commons Attribution 4.0 International (CC BY 4.0) — https://creativecommons.org/licenses/by/4.0/
   - **Reference:** https://github.com/damirsokolovsky/unslop (verify latest upstream URL if moved)
   - **Changes / Adaptation:** Informed deterministic UI contrast checks, anti-generic layout craft, and responsive/RTL frontend polish in `softflow-design` and `softflow-build`; rewritten into SoftFlow's context-based priority hierarchy and single-file format.

2. **andrej-karpathy-skills** (community skill distillations of Andrej Karpathy's LLM coding guidelines)
   - **Adaptation:** Informed the pre-coding clarification, minimal/surgical diff, and goal-driven verification principles in `softflow-agents` and `softflow-build`; rewritten concisely in original phrasing.

3. **Anthropic `frontend-design`**, **`impeccable`**, **`design-taste-frontend`**, **`antislop-ui`**
   - **Adaptation:** Informed anti-generic visual craft principles and avoiding sterile wireframes in `softflow-design`.

4. **Claude-BugHunter** (`elementalsouls/Claude-BugHunter`)
   - **Reference:** https://github.com/elementalsouls/Claude-BugHunter
   - **Adaptation:** Informed developer-psychology Anomaly Hunt patterns, Attack Chaining (`CHAIN-*`), and 3-gate triage in `softflow-security`.

If you are an upstream author and want a link, credit line, or license reference updated, please open an issue or pull request on https://github.com/JanuarcProject/SoftFlow-Skills.
