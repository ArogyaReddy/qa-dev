# Phase 3: Autonomous Loops & Hook Listeners

## What is it?
The daemon process that empowers continuous AI interventions. Built into `aisdlc watch`, it utilizes the `chokidar` library to listen to file system changes.

## How does it work?
It maintains a persistent Node process. When a file is saved on disk, `chokidar` fires an event. This event tells the Core Engine to re-evaluate the currently watched `.aisdlc` workflow from the top.

## How to Configure
The engine automatically ignores `node_modules` and `.log` files to prevent infinite watcher loops.

## How to run
`aisdlc watch ./workflows/tdd.aisdlc`

## Expected Outcomes
If you change a `.ts` file, the watcher triggers the DO command to re-run your `npm test`. If it fails, the `WHILE` loop immediately triggers the LLM Bridge to fix it.

## Real Use Cases
"Live Error Fixing." A developer saves a file with a typo. The watcher kicks in, tests it, discovers the typo, fixes it, and saves it in the background before the developer even alt-tabs to the terminal.