# Phase 1: Core Engine

## What is it?
The Core Engine is the foundational parser and execution environment for the `.aisdlc` language. It is built in Node.js and sits in `/aisdlc/engine/executor.js`. 

## How to use it?
It runs seamlessly in the background whenever you execute `aisdlc run`. 

## How does it work?
It acts as an interpreter (Lexer/Parser). It maps plain-text scripts into executable JavaScript logic. It intentionally lacks LLM functionality; its sole job is to guarantee deterministic execution of standard loops and shell commands.

## How to Configure
No direct configuration is needed. It automatically parses any `.aisdlc` file fed to it.

## When to use it?
It is always active. 

## Expected Outcomes
Predictable, synchronous script execution that never deviates from the workflow blueprint.

## Real Use Cases
Parsing a blueprint into command line events without bringing up an AI model (e.g., simply running a `DO npm install` followed by a `LOG done`).