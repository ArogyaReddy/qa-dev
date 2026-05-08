# Implementation Plan: AI-SDLC Framework

This document outlines the actionable, phased approach to building the AI-SDLC engine. It refers directly to features strictly defined in the `SPECS.md` document.

---

## 🛠 Phase 1: The Lexer & Parser (The Core Engine)
**Objective:** Build a Node.js script capable of reading`.aisdlc` files and converting Keywords into actionable execution blocks natively.
*Ref: SPECS.md - Section 3.1 (Core Keywords)*

- [x] **1.1 Lexical Analyzer:** Write regex functions to safely parse `WHEN`, `DO`, `SELECT`, and `LOG`.
- [x] **1.2 The State Machine:** Create a JSON-based state object in Node.js that tracks `current_agent`, `last_exit_code`, and `variables`.
- [x] **1.3 `DO` Executor Bridge:** Connect the Node `child_process.execSync` wrapper to execute terminal commands found in `DO` statements and capture standard error / standard out.
- [x] **1.4 Logging mechanism:** Implement the `LOG` function to append to `aisdlc/session-log.md`.

---

## 🤖 Phase 2: The LLM Bridge & Fuzzy Logic
**Objective:** Connect the engine to AI capabilities to fulfill the `SELECT` and `IF` Fuzzy logic requirements.
*Ref: SPECS.md - Section 2 (Architecture Overview) & 3.2 (Logic Gates)*

- [x] **2.1 Agent Context Loader:** When `SELECT [Agent]` is triggered, dynamically read the corresponding `agents/[Agent].md` file into the active Node.js memory.
- [x] **2.2 API Client Builder:** Integrate a lightweight API wrapper (for Claude or Copilot) inside the Engine to send contexts and receive code.
- [x] **2.3 Fuzzy Logic Evaluator:** Implement the logic where an `IF (fuzzy_condition)` statement will prompt the AI with "Evaluate this context: YES or NO", intercept the answer, and route the script flow mathematically.

---

## 🔄 Phase 3: Autonomous Loops & Hook Listeners
**Objective:** Give the framework its lifecycle control (The autonomous fixing loops and entry triggers).
*Ref: SPECS.md - Section 3.2 & 3.3 (Autonomous Remediation)*

- [x] **3.1 The `WHILE` Loop Execution:** Code the recursion logic inside the Engine that runs a block of commands repeatedly until the `DO` task returns a clean Exit Code `0`.
- [x] **3.2 File Listeners:** Introduce `chokidar` (npm package) to watch the filesystem.
- [x] **3.3 Webhooks/Git Hooks:** Map the `WHEN` keyword to local Git hooks (e.g., triggering `auto-reviewer.aisdlc` `WHEN pre-commit`).

---

## 📦 Phase 4: Delivery & Packaging
**Objective:** Finalize the developer experience (DX).
*Ref: SPECS.md - Section 1.3 (Abstractions)*

- [x] **4.1 CLI Deployment:** Package the Node.js script so we can trigger it in terminal simply via `aisdlc run tdd.aisdlc`.
- [x] **4.2 Global Error Handling:** Ensure that if the AI hallucinates wildly in a `WHILE` loop, there is a circuit breaker (e.g., maximum 5 iterations) to prevent infinite loops.

---

## 🎨 Phase 5: IDE Integration (Visual Extension)
**Objective:** Embed the DSL into VS Code natively.
- [x] **5.1 Syntax Highlighting:** Build a basic VS Code extension configuring TextMate grammar rules to colorize `WHEN`, `DO`, `SELECT` locally for `.aisdlc` files.
- [x] **5.2 Output Window:** Map the `LOG` outputs natively to a VS Code output channel panel instead of just an external markdown file.

---

## 💻 Phase 6: Interactive VS Code UI (The Sidebar)
**Objective:** Transform the passive syntax highlighter into an active Side Bar application inside the IDE to manage workflows effortlessly.
- [ ] **6.1 UI Extension Activation:** Upgrade the VS Code extension to use an `extension.js` handler rather than just static JSON grammars.
- [ ] **6.2 Workflow Explorer (Tree View):** Build a Tree View sidebar scanning for `.aisdlc` blueprints natively in the IDE.
- [ ] **6.3 Agent Manager:** Build a sub-panel listing available AI Profiles (scanning `agents/*.md`).
- [ ] **6.4 One-Click Execution:** Add inline Play/Watch buttons that route directly to an integrated AI-SDLC Terminal window securely within VS Code.
- [ ] **6.5 Context Actions:** Ensure you can click on an agent or workflow to instantly open and edit the source file.
