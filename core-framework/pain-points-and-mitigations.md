# Claude & Claude Code: Pain Points & Mitigations

This document outlines the core issues encountered when using Claude (both as a VS Code Plugin and the Claude Code CLI) and provides robust mitigations to enforce compliance.

## 1. Claude Plugin (VS Code) Pain Points

| Issue / Pain Point | Impact | Frequency | Need / Trigger | Solution / Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Context Amnesia** | High (5) | High (5) | Long conversations cause Claude to forget initial system prompts and rules. | **Mitigation:** Implement a "Task Contract" that must be re-validated at the start of every major turn. Use `.clauderc` or workspace `CLAUDE.md` to inject rules continuously. |
| **Silent Failures & Halucinations** | High (5) | Med (3) | Complex codebases where file linking isn't fully grasped. | **Mitigation:** Enforce the **Read-Before-Write Rule**. Claude must explicitly state which files it is reading before proposing a fix. |
| **Ignoring Output Formats** | High (4) | High (4) | Complex prompts overwhelm the instruction hierarchy. | **Mitigation:** Use hard XML delimiters `<rules>`, `<output_format>`. Instruct Claude to *always* output a specific start token (e.g., `[FORMAT_ACK]`) to force attention to formatting. |
| **Overwriting Good Code (Regressions)** | Critical (5) | Med (3) | Code refactoring tasks where Claude rewrites entire files instead of specific functions. | **Mitigation:** Enforce "Diff-only" or "Function-only" edit rules. Require Claude to use explicit `replace_string_in_file` semantics or provide unified diffs. |
| **Ignoring Negative Prompts** | Med (3) | High (5) | Saying "Do not do X" often makes Claude focus on X. | **Mitigation:** Use positive constraints. Instead of "Do not write tests", use "ONLY write the source code implementation. Halt immediately after." |

## 2. Claude Code CLI Pain Points

| Issue / Pain Point | Impact | Frequency | Need / Trigger | Solution / Mitigation Strategy |
| :--- | :--- | :--- | :--- | :--- |
| **Unbounded File Edits** | Critical (5) | Med (3) | Running `claude` with broad commands (e.g., "fix the app"). | **Mitigation:** Use `--restrict-paths` or strict globbing. Require an explicit Execution Plan before allowing writes. |
| **Terminal/WSL Hangs & Loops** | High (4) | Low (2) | Complex recursive fixes or large test suites in WSL/CLI. | **Mitigation:** Use `--timeout` flags. Enforce a "Max Steps" rule in the task prompt. |
| **Context Bloat / Token Exhaustion** | High (4) | High (4) | Parsing large directories or log files. | **Mitigation:** Use `/compact` frequently. Pipe `rip-grep` or `find` results directly instead of making Claude search blindly. |
| **Losing Session State** | Med (3) | Med (3) | Quitting the CLI wipes memory of the immediate task. | **Mitigation:** Force Claude to maintain a `session_state.md` or `.claude_memory` file in the workspace to serialize its current context before exiting. |

## The Ultimate Mitigation "Manthra"

To force Claude to obey:

1.  **Anchor the Context:** Rules must be the *very first* and *very last* thing in the prompt context.
2.  **State Machines:** Treat Claude as a state machine. It cannot move to state `WRITE` until it successfully outputs state `PLAN_ACKNOWLEDGED`.
3.  **Micro-Stepping:** Never give Claude a macro-task. Break it down using the Task Contract, and review after each micro-step.
4.  **Implicit Penalty:** Use assertive language: "If you deviate from the output format, the request will be automatically rejected by the system."