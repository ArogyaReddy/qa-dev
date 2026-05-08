# AI-SDLC: Getting Started Guide

Welcome to the AI-SDLC Keyword-Driven Framework! This guide will get you running automated, intelligent software development workflows in under 5 minutes.

## 1. Verify Installation
Ensure the global command is available on your machine.
Open your terminal and type:
```bash
aisdlc
```
If you see the usage guide (`Usage: aisdlc [run|watch] <path-to-file.aisdlc>`), you are fully installed!

## 2. Create Your First Blueprint
Workflow blueprints exist in `.aisdlc` files.
Create a new file called `my-workflow.aisdlc`:

```text
WHEN manual_trigger
SELECT Architect
LOG "Starting a new plan..."

IF (is_code_dirty)
  LOG "Code is messy, let's clean it."
  DO npm run lint
ELSE
  LOG "Code is beautiful!"
ENDIF
```

## 3. Run the Blueprint (Standard Mode)
To run your workflow top-to-bottom, execute:
```bash
aisdlc run my-workflow.aisdlc
```
The Engine will print the steps to the terminal and automatically keep a record in `session-log.md`.

## 4. Run the Blueprint (Watch Mode)
Want the AI to work for you while you code? 
```bash
aisdlc watch my-workflow.aisdlc
```
This tells the Daemon to sit quietly in the background. Every time you save a `.py` or `.js` file in your workspace, the daemon triggers the workflow automatically!

## 5. Adding New Agents
By default, `SELECT Architect` expects a file at `/agents/architect.md`. 
To create a new agent (e.g. `SELECT DatabaseExpert`), simply create a text file at `agents/databaseexpert.md` containing the system prompt parameters you want the AI to follow.

## Troubleshooting
- **Claude CLI is failing:** If your `IF (fuzzy)` logic fails and spits out `[AI BRIDGE FAULT]`, ensure you have installed Anthropic's Claude CLI (`npm install -g @anthropic-ai/claude-cli`) and authenticated it in your terminal. The Engine will safely fallback to default deterministic logic if it cannot reach the API.
- **Syntax looks boring:** Ensure you have installed the `aisdlc-language` VS Code extension (Found in `aisdlc/vscode-extension/`).