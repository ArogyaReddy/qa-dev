# How AI-SDLC Works: End-to-End Architecture

This document breaks down the execution flow from the moment you type `aisdlc run` to the final output.

## High-Level Execution Flow

**1. Starting Point (`aisdlc run file.aisdlc`)**
- The user triggers the global CLI command from their terminal.
- The command invokes `aisdlc/engine/index.js`. 

**2. Lexing & Parsing (`executor.js`)**
- What happens: The engine reads the `.aisdlc` file, splitting it by lines.
- It scans the first word of every line looking for known Keywords (`LOG`, `DO`, `IF`, etc.).
- Internal AST (Abstract Syntax Tree) logic maps nested blocks (`IF` -> `ENDIF` and `WHILE` -> `ENDWHILE`).

**3. State Execution (The Event Loop)**
- The parsed commands are executed synchronously top-to-bottom.
- **State Trackers:** The engine tracks `activeAgent` (who we SELECTed) and `lastExitCode` (the result of the last DO command).
- **Block Evaluation:** 
  - If it encounters a `LOG`, it simply `console.log`s to the terminal.
  - If it encounters a `DO`, it fires `child_process.execSync()` in the host environment.

**4. The LLM Bridge Intervenes (Fuzzy Logic)**
- When the engine hits an `IF (condition)` or `WHILE (condition)`, deterministic math cannot solve "is the code clean?".
- What's called: `llm-bridge.js` is invoked.
- What happens: It packages the current `activeAgent` profile (from `agents/*.md`) and the recent execution context (like the terminal output from the last `tests_failed` DO command).
- It opens a subprocess to the Claude CLI (e.g., `claude -P "{agent_prompt} Answer boolean: {condition}"`).
- Claude returns exactly `YES` or `NO`. 

**5. Flow Application & Circuit Breakers**
- If `YES`, the engine enters the block. 
- If resolving a `WHILE` loop, the `executor.js` increments an internal counter `loopCount`. 
- **The Circuit Breaker:** If `loopCount > 5`, it throws an exception: `Maximum AI iterations reached` to prevent runaway spending.

**6. Status & Results**
- The execution finishes when `EOF` (End of File) is reached.
- The engine resets all state and safely exits the Node process.
- The user is returned to their standard terminal prompt.

## The Agent Flow
`WORKFLOW (Blueprint)` -> `ENGINE (Parser)` -> `SELECT (Load Agent Markdown Profile)` -> `IF/WHILE (Send Profile + Context to LLM via Bridge)` -> `RESULT (Boolean YES/NO routed back to Engine)` -> `DO (Engine executes system action)`.
