# Core Framework Architecture
## The Ultimate Claude Compliance Pack

This directory contains the definitive, ultimate framework designed to force Claude (VS Code plugin) and Claude Code (CLI) into strict compliance. 

### Why the previous framework failed
The previous "framework" was merely a list of observations and unlinked templates. It lacked enforcement mechanisms, deterministic gates, and actionable rules. It allowed Claude to dynamically interpret guidelines instead of treating them as rigid boundaries.

### How this Framework Works (The Mantra)
**"Command, Constrain, and Contract."**
To control LLM agents, you do not use "guidelines." You use state-machine-like constraints. This framework operates on a **Gate System**. Claude cannot proceed to execute code without passing the preceding gates.

### Core Architecture Components

1. **`pain-points-and-mitigations.md`**
   * *What it is:* The architectural diagnosis of Claude's failures.
   * *How to use it:* As a reference manual for the user to understand *why* Claude misbehaves and which framework rule counteracts it.

2. **`claude-compliance-rules.md` (The Engine)**
   * *What it is:* The absolute constraints.
   * *How to use it:* This is the file you inject into your core `.clauderc`, workspace settings, or the absolute top of the system prompt. This overrides Claude's default whimsical nature.

3. **`task-contract-template.md` (The Boundary)**
   * *What it is:* A templated agreement injected at the start of *every* new conversation or major task.
   * *How to use it:* Fill it out, paste it. Claude is instructed to halt and acknowledge this contract. This prevents scope creep and context hallucination.

4. **`evaluation-checklist.md` (The Self-Correction Loop)**
   * *What it is:* Forced reflection.
   * *How to use it:* Claude must run through this checklist silently (or explicitly) before finalizing its output. It traps placeholder errors (`// existing code`) and scope bleeding before they reach the user.

### Enforcing the Framework

**For Claude VS Code Plugin:**
Link or copy the contents of `claude-compliance-rules.md` into your Custom Instructions (`.vscode/settings.json` -> `github.copilot.chat.codeGeneration.instructions` or similar, depending on the exact plugin architecture like Cline, Copilot, etc.). 

**For Claude Code CLI:**
Inject the rules into your global `~/.clauderc` or project-level `.claude.md`.

This framework replaces suggestions with **directives**, wishes with **contracts**, and assumption with **checklists**.