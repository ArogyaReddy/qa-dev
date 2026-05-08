# AI-SDLC Wiki

Welcome to the AI-SDLC Wiki. This is a centralized index for all documentation.

### Core Documentation
* [GETTING-STARTED.md](./GETTING-STARTED.md): Start here! Quick 5-minute guide.
* [EXTENSION-UI-GUIDE.md](./EXTENSION-UI-GUIDE.md): Master the VS Code Extension, Sidebar, and interactive features.
* [SPECS.md](./SPECS.md): What the framework is, and the language definitions.
* [PLAN.md](./PLAN.md): Our phased roadmap for building the framework.
* [IMPLEMENTATION-GUIDE.md](./IMPLEMENTATION-GUIDE.md): Folder layout and coding rules.
* [RUNBOOK.md](./RUNBOOK.md): The original MVP analysis and iterations.
* [LEARNINGS.md](./LEARNINGS.md): A log of obstacles faced and solved.

### Terminology
* **.aisdlc**: The file extension for workflow blueprints.
* **Engine**: The Node.js controller that acts as the physical runner of the `.aisdlc` blueprints.
* **Keywords**: Reserved words (`WHEN`, `DO`, `SELECT`, `WHILE`, `IF`, `LOG`) that control the flow.
* **Fuzzy Logic**: When the engine pauses to let the AI LLM determine a YES/NO flag (e.g., "Is the code clean?").
* **Agents**: System prompts that force the AI to behave in a specific, narrow lane (e.g., `Architect`, `Builder`).