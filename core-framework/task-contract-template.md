# Task Contract Template

*Instructions to User: Fill this out and provide it in the first prompt for any major task. Claude MUST adhere to this contract.*

---

## 📋 Task Contract

### 1. Objective
* [ ] **Primary Goal:** {e.g., Fix the bug in auth-service login flow}
* [ ] **Scope Bound:** {e.g., ONLY modify src/auth/login.ts and its tests}

### 2. Required Context Files
* [ ] {File 1 path}
* [ ] {File 2 path}

### 3. Rules of Engagement
* [ ] No system upgrades (e.g., do not update `package.json` dependencies unless explicitly asked).
* [ ] Strict type checking must be maintained.
* [ ] Adhere to the `Claude Compliance Rules` at all times.

### 4. Output Format
* [ ] Claude must output: `[CONTRACT_ACCEPTED]` followed by a step-by-step Execution Plan.

---
**Claude:** Treat everything above this line as a strictly enforced contract. If the contract parameters are unclear, you must ask clarifying questions before writing any code.