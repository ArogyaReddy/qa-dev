# IMPLEMENTATION GUIDE

## Folder Structure Rules (Simple, Easy, Minimal)
```text
aisdlc/
├── docs/                 # All architectural docs (SPECS, PLAN, etc.)
├── engine/               # Node.js source for the runner
│   ├── index.js          # Main entrypoint CLI 
│   ├── parser.js         # Lexer that understands keywords
│   ├── executor.js       # Bridges commands to bash/AI
├── workflows/            # Your .aisdlc scripts
├── .env                  # Environment vars (e.g., CLAUDE_API_KEY)
└── package.json          # Node dependencies
```

## Architectural Guidelines
1. **Separation of Concerns:** The `parser.js` should *only* turn text into a JSON instruction block. The `executor.js` should *only* consume the JSON block and run commands.
2. **Stateless AI:** The AI agents should not remember across `SELECT` commands unless explicitly passed the context. The *Engine* holds the state, not the LLM.
3. **Fail-Fast:** If a terminal command fails in a `DO` block and there is no `WHILE` loop to catch it, the engine should exit with a non-zero code to halt the CI/CD pipeline.