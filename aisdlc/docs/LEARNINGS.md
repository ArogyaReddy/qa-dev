# AI-SDLC Learning Log

*This file will be updated continuously as we implement the framework. It will track technical debt, issues faced, and architectural pivots.*

### May 7, 2026 - Initial Ideation
- **Insight**: Combining deterministic logic gates (`WHILE`, `IF`) with non-deterministic LLMs prevents token-limit exhaustion and context-pollution.
- **Decision**: Node.js was selected for the engine to easily integrate with frontend tooling and `child_process`. Python was discarded as the primary runner based on user preference and environment synergy.
- **Pivots**: Moved from an MCP-only design to a standalone Keyword-driven CLI approach to retain full control over loops without depending solely on LLM context windows.

### May 7, 2026 - Implementation Finalization & Reviews
- **Limitation Discovered - Nested IF logic**: The current lexer implementation for `IF/ELSE/ENDIF` uses a linear `skipBlock` boolean. It does not natively support deep recursive nested blocks (e.g. `IF` inside another `IF`). For minimal, simple agentic workflows, keeping it linear reduces scripting confusion for the developer. Tracked as an enhancement if deep nesting becomes required.
- **Graceful Fallbacks**: The LLM Bridge correctly defaults to deterministic regex string matching if the `claude` CLI is not installed globally or if the API connection drops. This prevents CI/CD pipelines from hanging indefinitely.
- **Circuit Breakers Added**: Built a hard-stop max of 5 iterations on the `WHILE` loops to ensure AI doesn't burn token budgets trying to fix an unfixable build error.