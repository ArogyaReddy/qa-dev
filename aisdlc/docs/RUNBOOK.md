# AI-SDLC Framework: Agentic DSL Runbook

## Core Identity & Purpose
**WHAT**: A programmable Software Development Life Cycle (SDLC) framework governed by a custom Domain Specific Language (DSL). It maps traditional control-flow primitives (`IF`, `WHILE`, `WHEN`, `DO`, `SELECT`, `LOG`) to AI agent behaviors, allowing developers to orchestrate multiple AI personas (Architect, Builder, Debugger) autonomously.

**WHY**: AI tools currently lack deterministic orchestration. By wrapping non-deterministic LLMs in deterministic logic gates (like `WHILE errors DO fix`), we create reliable, reproducible, and verifiable AI workflows that act as pipeline guardrails.

**HOW**: By building a 3-layer architecture:
1. **Syntax Parser**: Reads `.aisdlc` files and generates an Abstract Syntax Tree (AST).
2. **State Engine**: Tracks the current context (active codebase, errors, active agent).
3. **Dispatcher**: Routes `DO` and `SELECT` commands via Model Context Protocol (MCP), CLI, or API to Copilot/Claude.

**WHEN**: Triggered by standard CI/CD hooks, local file-system watchers, or manual invocations via the IDE Command Palette.

**WHERE**: Executed locally in the developer's workspace (VS Code) with the ability to run headlessly in CI environments.

**WHO**: Developers mapping organizational SDLC standards into executable AI runbooks.

---

## 💡 Iteration 1: The Local MVP (CLI + YAML/JSON Interpreter)

**Idea**: Keep it simple. Use YAML to mock the syntax. Build a Python/Bash script to parse the workflow and execute shell commands (or Claude CLI).

**Strategy**: 
- Map `WHEN` to local git hooks (e.g., `pre-commit`).
- Map `SELECT` to appending system prompts (`"Act as Debugger"`).
- Map `DO` to existing `.skill` files or bash scripts.
- Map `IF/WHILE` to standard script exit codes (0 = pass, 1 = fail).

**Innovations**: Immediate value with zero complex infrastructure. Turns AI workflows into executable scripts.
**Problem Solving**: Resolves the "blank canvas" problem by giving the AI a rigid checklist.

**Evaluation 1**:
- *Pros*: Fast to build. Works well with local command liners.
- *Cons*: Doesn't "feel" like a new language. Hard to handle complex LLM-based `IF` statements (e.g., `IF code_is_secure`).
**Review 1**: A solid starting point for proof of concept, but it fails to capture the magic of an LLM evaluating its own conditional logic.

---

## 💡 Iteration 2: The MCP Integration (Custom AST + Python Evaluator)

**Idea**: Build a true parser for the custom syntax (using Python `lark` or regex). Expose this parser as a Model Context Protocol (MCP) server so that GitHub Copilot or Claude Desktop can natively read and execute these `.ai-sdlc` workflows.

**Strategy**:
- **Lexer/Parser**: Define a grammar recognizing `WHEN`, `SELECT`, `DO`, etc.
- **MCP Server**: Create tools like `execute_sdlc_workflow(path)`.
- **Hybrid Evaluation**: `WHILE (failures_exist)` executes a bash command (run tests), but `IF (security_risk_detected)` injects an LLM prompt and parses the "YES/NO" response to determine branching.

**Innovations**: Allows the IDE's built-in AI (Copilot) to read your custom workflow file and execute it step-by-step, acting as both the agent and the runner.
**Problem Solving**: Solves context-switching by feeding the workflow state directly into the MCP context.

**Evaluation 2**:
- *Pros*: Deeply integrates into the AI context. Allows LLM-driven conditional logic.
- *Cons*: Running persistent loops (`WHILE`) inside an MCP server or LLM chat context can cause context exhaustion or timeouts.
**Review 2**: Powerful integration, but maintaining state in long-running `WHILE` loops requires a robust external state manager so the LLM doesn't forget where it is.

---

## 💡 Iteration 3: The "AI-OS" (VS Code Extension + Autonomous Daemon)

**Idea**: Build a local background process (daemon) or VS Code Extension that natively manages the event loop, treating the AI purely as stateless functions. This acts like an "Operating System" for AI agents.

**Strategy**:
- **Event Loop**: A continuous background loop listening to VFS (Virtual File System) events (`WHEN file_saved`).
- **State Machine**: The framework maintains memory (using the `/memories/` folders) and orchestrates via Copilot extensions API.
- **Multi-Agent Orchestration**: `SELECT architect` actually summons a different model or completely different system prompt, while the Daemon passes only the relevant file context.

**Innovations**: Decouples the Runner from the Intelligence. The AI doesn't run the loop; the loop runs the AI. 
**Problem Solving**: Prevents LLM token limits and context bleed by tightly controlling exactly what is fed into each `DO` operation.

**Evaluation 3**:
- *Pros*: Enterprise-grade reliability. Infinite autonomous looping without context loss.
- *Cons*: High development effort. Requires VS Code extension development and custom event listeners.
**Review 3**: This is the "Best in Class" architecture. It treats AI as standard compute nodes inside a traditional deterministic programming framework.

---

## 📝 Summary & Final Architectural Recommendation

After analyzing the three iterations, here is the curated synthesis of strategies, ideas, and problem-solving approaches:

### Recommended Architecture (Hybrid Approach)
We should synthesize **Iteration 2 (Custom Parser)** and **Iteration 3 (Stateless AI Function Calls)**.

1. **The Language Definition (The Lexicon)**:
   - We will write a Python orchestrator that parses your exact syntax (the `.sdlc` files).
2. **The Execution Model (The Strategy)**:
   - **Deterministic Logic**: `WHILE`, `DO script`, and `WHEN` are executed by the Python engine.
   - **Non-Deterministic Logic**: `DO skill`, `SELECT`, and `IF (fuzzy condition)` are delegated to Copilot/Claude.
3. **Innovations to Implement**:
   - *LLM-Evaluated Conditionals*: When the script hits `IF (secure)`, the Python engine pauses, asks Claude "Is this secure? YES or NO", parses the output, and routes the code flow.
   - *Workspace Memory*: Variables generated by `DO` actions are saved into session memory so the next step can use them.

### Next Steps to Execute:
1. **Define the Grammar**: Formally define the exact syntax rules for `.aisdlc` files in a new directory (`framework/sdlc-engine/`).
2. **Write the Parser**: Use Python to parse a sample workflow file into a JSON state machine.
3. **Build the Dispatcher**: Create the execution loop that steps through the JSON state machine and prints logs to `debug.html`.