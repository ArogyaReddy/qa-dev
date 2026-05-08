#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');
const { parse } = require('./parser');
const { Executor } = require('./executor');

const args = process.argv.slice(2);
let command = 'run';
let scriptFile = '';

if (args.length === 1) {
    scriptFile = args[0]; // default to run
} else if (args.length >= 2) {
    command = args[0];
    scriptFile = args[1];
}

if (!scriptFile) {
    console.error("❌ Usage: aisdlc [run|watch] <path-to-file.aisdlc>");
    process.exit(1);
}

const resolvedPath = path.resolve(process.cwd(), scriptFile);

if (!fs.existsSync(resolvedPath)) {
    console.error(`❌ Error: File not found -> ${resolvedPath}`);
    process.exit(1);
}

function runWorkflow() {
    const scriptContent = fs.readFileSync(resolvedPath, 'utf8');
    const ast = parse(scriptContent);
    const engine = new Executor();
    engine.execute(ast);
}

if (command === 'watch') {
    console.log(`==========================================`);
    console.log(`👁️  [WATCHER] AI-SDLC Daemon Initialized `);
    console.log(`==========================================\n`);
    console.log(`Watching workspace for changes... (Press Ctrl+C to stop)`);
    
    let isRunning = false;
    let pendingRun = false;

    // Watch files but ignore node_modules, git, markdown logs, and the aisdlc scripts themselves
    const watcher = chokidar.watch(process.cwd(), {
        ignored: /(^|[\/\\])\..|node_modules|session-log\.md|\.aisdlc/, 
        persistent: true,
        ignoreInitial: true
    });

    watcher.on('all', (event, eventPath) => {
        const relativePath = path.relative(process.cwd(), eventPath);
        console.log(`\n📁 [WATCHER] Detected '${event}' on file: ${relativePath}`);
        
        if (isRunning) {
            console.log(`⏳ [WATCHER] Workflow already running. Queuing next run...`);
            pendingRun = true;
            return;
        }

        const trigger = () => {
            isRunning = true;
            pendingRun = false;
            try {
                runWorkflow();
            } catch(e) {
                console.error("❌ Workflow crashed:", e);
            } finally {
                isRunning = false;
                // If a file was saved WHILE it was running, trigger it again
                if (pendingRun) {
                    setTimeout(trigger, 1000);
                }
            }
        };
        
        trigger();
    });

} else {
    // Normal run mode
    runWorkflow();
}
