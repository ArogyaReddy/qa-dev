# AI-SDLC VS Code Extension Guide

## What is it?
The AI-SDLC VS Code Extension transforms your editor into a fully interactive control center for autonomous AI workflows. Instead of manually typing commands in the terminal, you get an integrated Application Sidebar, syntax highlighting, and "one-click" workflow execution.

## Key Features
1. **Dedicated Application Sidebar:** A new robot icon in your Activity Bar that acts as the mission control for your workflows.
2. **Native Syntax Highlighting:** Beautiful execution syntax formatting for `.aisdlc` files (`LOG`, `DO`, `SELECT`, `IF`, `WHILE`, etc.).
3. **One-Click Execution:** Run or Watch workflows instantly from the UI.
4. **Agent Management:** Easily access and edit AI persona prompts directly from the sidebar.

---

## How to Use the Extension

### 1. The Workflows Explorer
*   **Location:** Click the AI-SDLC icon on the left Activity Bar to open the UI. The top panel is your **Workflows** view.
*   **What it does:** It recursively scans your entire workspace for any `.aisdlc` blueprint files and lists them neatly.
*   **Actions:** 
    *   *Open:* Click on any workflow name to open the file in your editor.
    *   *Play (Run):* Hover over a workflow and click the **Play (▶)** icon. This opens a dedicated VS Code terminal named `[AI-SDLC]` and synchronously runs the workflow.
    *   *Watch (Daemon):* Hover over a workflow and click the **Eye (👁)** icon. This spawns a background watcher terminal that continuously monitors files and re-evaluates the AI-SDLC script automatically on file save.

### 2. The Active Agents Panel
*   **Location:** The bottom panel in the AI-SDLC sidebar.
*   **What it does:** Lists all available AI markdown profiles (the brains of your agents) found in the `agents/` directories.
*   **Actions:**
    *   Click on any agent (e.g., `builder` or `architect`) to instantly open their `.md` profile. This allows you to rapidly tweak system prompts on the fly during a workflow.

---

## Real Use Cases & Examples

### Use Case 1: The UI-Driven TDD Loop (Test-Driven Development)
1. You are working on a new feature in `app.js`.
2. You open the AI-SDLC sidebar and hover over `workflows/tdd.aisdlc`.
3. You click the **Eye (Watch)** icon.
4. A terminal pops up: `[AI-SDLC WATCH] tdd.aisdlc`.
5. Now, you just write your unit tests and hit save. The UI background task automatically senses the change, runs the tests via a `DO` command, sees they fail, `SELECT`s the Builder agent, fixes the code, and re-runs the tests. You never have to alt-tab or run terminal commands manually!

### Use Case 2: On-Demand Security Audits
1. Your team brings in new dependencies.
2. You open the AI-SDLC sidebar and locate `workflows/security-scan.aisdlc`.
3. You click the **Play** icon.
4. The workflow runs down your repo. If it finds security vulnerabilities, it automatically invokes the `Architect` agent to attempt an auto-patch.

### Use Case 3: Rapid Prompt Engineering
1. Your `reviewer` agent is being too strict on formatting rules.
2. Under "Active Agents" in the sidebar, click `reviewer`.
3. The `agents/reviewer.md` file opens instantly.
4. You add the line: `"Ignore trailing whitespace warnings."`
5. You go back to "Workflows" and click **Play** on your `pr-review.aisdlc` script. The new agent identity is instantly injected into the engine.

---

## Tips & Tricks
*   **Refresh Button:** If you manually create a new `.aisdlc` file or a new `agent.md` file outside of VS Code, click the `Refresh` icon at the top of the AI-SDLC panel to rescan your workspace.
*   **Terminal Organization:** The extension spins up cleanly-named terminals (like `[AI-SDLC] security-scan.aisdlc`). You can have multiple workflows running in parallel in different terminal tabs entirely managed by the extension UI!
