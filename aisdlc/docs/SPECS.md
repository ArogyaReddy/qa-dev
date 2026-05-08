# AI-SDLC Framework: Master Specifications & Bible

## 1. Executive Summary
### 1.1. What is it?
The AI-SDLC Framework is a deterministic, **Keyword-Driven Execution Engine** combined with a custom Domain Specific Language (`.aisdlc`). It acts as an orchestrator that controls, limits, and routes AI Agents (like Claude or GitHub Copilot) through standard Software Development Life Cycle (SDLC) phases autonomously.

### 1.2. Why are we doing this? (The Problem)
Today, AI usage in coding is hyper-manual:
1. You prompt the AI.
2. You wait for code.
3. You run manual tests to verify it.
4. You copy-paste terminal errors back to the AI if it fails.

This causes **context pollution** (the AI gets confused by too much history) and **human bottlenecking**. We are building this framework to automate the feedback loop between the code, the terminal, and the AI.

### 1.3. How does it help? (The Solution)
- **Keyword-Driven Abstraction:** Workflows are written in incredibly simple English-like syntax (`WHEN`, `DO`, `SELECT`).
- **Context Isolation:** By using `SELECT Architect`, the AI is given *only* planning prompts. When we switch to `SELECT Builder`, its memory is reset with coding prompts.
- **Autonomous Remediation:** The `WHILE tests_fail` loop allows the machine to self-correct in the background without developer intervention.

---

## 2. Architecture Overview
The framework consists of three tightly integrated layers:

1. **The Lexicon (The `.aisdlc` Scripts)**
   Human-readable text files that define the rules of engagement. They act as "Macros" or "Blueprints" for SDLC phases.
2. **The Engine (Node.js)**
   A local, lightweight compiler that reads the `.aisdlc` script line-by-line, maintains state (e.g., `tests_passing: false`), and delegates tasks.
3. **The LLM Bridge**
   The interface layer where the Engine speaks to Copilot or Claude via API or CLI, trading prompts for code.

---

## 3. The `aisdlc` Language Definitions & Patterns

The language uses a strict **Keyword-Driven Approach**. Each keyword acts as a functional trigger.

### 3.1. Core Keywords
*   `WHEN [EventTrigger]`
    *   **Purpose:** The entry point. Listens for external hooks.
    *   **Usage:** `WHEN pr_opened`, `WHEN tests_fail`, `WHEN user_invoked`.
*   `SELECT [AgentPersona]`
    *   **Purpose:** Context-switches the AI system prompt. Loads rule files from `/agents/*.md`.
    *   **Usage:** `SELECT Architect`, `SELECT Debugger`.
*   `DO [Action/Command]`
    *   **Purpose:** Deterministic execution. Runs bash commands or predefined `.skill` files locally.
    *   **Usage:** `DO npm run test`, `DO lint_code`.
*   `LOG [String]`
    *   **Purpose:** Audit trailing. Prints to console and appends to `session-log.md`.
    *   **Usage:** `LOG "Beginning security review..."`

### 3.2. Logic Gates (The Magic)
*   `IF [Condition] THEN / ELSE`
    *   **Deterministic Evaluation:** Checks bash exit codes. `IF (exit_code == 0)`.
    *   **Fuzzy (AI) Evaluation:** `IF (is_code_secure)`. The Engine pauses, sends a hidden prompt to the AI ("Is this secure? YES/NO"), and routes the script based on AI sentiment.
*   `WHILE [Condition]`
    *   **Purpose:** The autonomous refinement loop. It locks the AI into a loop of fixing its own errors until a deterministic check (like a test suite) passes.
    *   **Usage:** `WHILE tests_fail DO run_debugger`.

### 3.3. Framework Patterns (Example Implementation)
**The Test-First / TDD Pattern:**
```text
WHEN feature_ticket_created
LOG "Starting TDD Phase..."
SELECT Architect
DO generate_plan
SELECT Tester
DO write_failing_tests
WHILE tests_fail
  SELECT Builder
  DO write_implementation
  DO run_tests
ENDWHILE
LOG "Feature complete and verified!"
```

---

## 4. Technical Implementation Decisions

### 4.1. Why Node.js for the Engine?
- **Ecosystem:** JavaScript/Node.js possesses excellent child process execution (`child_process.exec`), easy file reading, and vast API integrations natively.
- **Async friendly:** Awaiting LLM API responses and terminal outputs is seamless with Node's async/await model.

### 4.2. Stateless Agents
Agents must be **stateless**. The framework does not rely on a giant, long-running chat thread.
- If we `SELECT Builder`, it gets the source code and the failing test. Nothing else.
- If we `SELECT Reviewer`, it gets the built code and the security guidelines.
- **Why?** To prevent LLM token-exhaustion and to enforce strict Role-Based constraints.

### 4.3. The Working Directory Structure
- `/aisdlc/workflows/`: Houses the `.aisdlc` semantic workflow files.
- `/aisdlc/engine/`: The core Node.js parser/runner logic.
- `/aisdlc/docs/`: Where this file and other specs live.
- `/agents/` (Root): Defines the system prompts that coordinate with the `SELECT` keyword.

---

## 5. Visual Studio Code Interactive UI Specification
**5.1. The AI-SDLC Activity Bar**
We will contribute a Custom View Container directly to the VS Code sidebar.
*   **ID:** `aisdlc-sidebar`
*   **Icon:** Custom AI-SDLC robot/brain icon.

**5.2. Views (Tree Data Providers)**
1.  **Workflows View (`aisdlc-workflows`)**: 
    *   Recursively scans the active workspace for any `*.aisdlc` files.
    *   Displays them in a neat hierarchy.
    *   *Inline Actions:* Play (runs `aisdlc run`), Watch (runs `aisdlc watch`).
2.  **Agents View (`aisdlc-agents`)**:
    *   Scans the workspace for markdown profiles (assumed to be in `agents/`).
    *   Clicking an agent opens the profile instantly for prompt editing.

**5.3. Integrated Engine Routing**
Execution from the UI will not run blindly in the background. It will securely route the process into a standard VS Code Terminal (named `[AI-SDLC] workflow.aisdlc`) so developers have visual confirmation of Agent actions.
