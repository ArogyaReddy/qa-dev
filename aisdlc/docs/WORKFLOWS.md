# AI-SDLC Workflows Guide

## What are Workflows?
In the AI-SDLC framework, a Workflow (`.aisdlc` file) is a specialized, deterministic script that orchestrates AI agents to perform complex software development lifecycle tasks. Think of a workflow as a "blueprint" that guides non-deterministic LLMs using strict, predictable programming constructs. They prevent AI agents from getting stuck in endless loops and give the developer absolute control over the execution flow.

## How to use these Workflows
Workflows are executed via the `aisdlc` global CLI that we built.
- **Single Run:** `aisdlc run workflows/tdd.aisdlc` 
  Reads the file top-to-bottom and exits.
- **Daemon/Watch Mode:** `aisdlc watch workflows/tdd.aisdlc`
  Watches the `workflows/tdd.aisdlc` file and automatically re-evaluates the workflow whenever the code or the workflow file is saved.

## What are the Keywords?
The language currently supports **8 Keywords** designed to handle logging, shell execution, agent selection, and control flow.

1. **LOG**: Outputs text to the console.
2. **SELECT**: Changes the active AI persona for subsequent tasks (e.g., `SELECT reviewer`).
3. **DO**: Executes a standard shell command (e.g., `DO "npm test"`).
4. **IF**: Evaluates a fuzzy condition. If true, enters the block.
5. **ELSE**: Executes if the preceding `IF` condition is false.
6. **ENDIF**: Closes an `IF` block.
7. **WHILE**: Repeats a block of code as long as the fuzzy condition remains true (maximum 5 iterations safety limit).
8. **ENDWHILE**: Closes a `WHILE` block.

## When to use them?
Use `.aisdlc` workflows when you have standard operating procedures (SOPs) that require *both* rigid execution (like running test runners, linters, or deployment scripts) and fuzzy intelligence (like writing missing code, fixing failing logic, or reviewing syntax).
- Code Review & Auto-linting
- Test Driven Development (TDD) pipelines
- Incident response and auto-rollback loops
- Automated documentation generation

## More Examples & Usages

**Example 1: Safe Dependency Upgrades**
```aisdlc
LOG "Testing Dependency Upgrades"
DO "npm update"
DO "npm test"
IF (tests_failing_after_update)
    SELECT debugger
    LOG "Agent fixing breaking changes..."
    DO "npm run ai-bridge -- fix"
    DO "npm test"
    IF (tests_still_failing)
        LOG "Rolling back..."
        DO "git restore package.json && npm install"
    ENDIF
ENDIF
```

## Tips and Tricks
1. **Always use DO for determinism:** Avoid asking an agent to run terminal commands. Instead, use `DO` in your `.aisdlc` file to ensure the command is run explicitly.
2. **Fuzzy IF statements:** The `IF (condition)` is evaluated by the Claude CLI. Use descriptive condition names like `IF (compile_failed)` or `IF (linting_errors_present)` so the LLM intuitively knows what context it is evaluating.
3. **Keep it modular:** Don't write 200-line workflows. Write smaller workflows like `security.aisdlc` and `lint.aisdlc`.
