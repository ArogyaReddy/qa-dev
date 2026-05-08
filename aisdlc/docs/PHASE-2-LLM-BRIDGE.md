# Phase 2: LLM Bridge & Profiles

## What is it?
The intelligence layer. Located in `/aisdlc/engine/llm-bridge.js`. It forms the connection between the deterministic Core Engine loop and non-deterministic Language Models.

## How does it work?
When an `IF` or `WHILE` statement requires human-like deduction (e.g., `IF (code_is_secure)`), the LLM bridge loads the Markdown profile of the currently `SELECT`ed agent (e.g., `agents/reviewer.md`), combines it with CLI context, and shells out to `claude -p "prompt"`. 

## How to Configure
Agent definitions are stored in Markdown files under `/agents`. To change their behavior, simply edit the prompts inside `architect.md`, `reviewer.md`, etc.

## When to use it?
It is utilized automatically during fuzzy evaluation.

## Real Time Implementation
A TDD loop requires a `debugger` to know *why* a test failed. The engine invokes `llm-bridge.js`, which securely passes the test failure logs to Claude without breaking out of the sandbox.