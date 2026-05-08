/**
 * State Machine & Executor for the .aisdlc AST
 * Handles state bridging, deterministic execution, IF branching, and WHILE loops.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { LLMBridge } = require('./llm-bridge');

class Executor {
    constructor() {
        this.state = {
            currentAgent: null,
            lastExitCode: 0,
            variables: {}
        };
        this.logFile = path.join(__dirname, '..', 'session-log.md');
        this.aiBridge = new LLMBridge();
    }

    log(message) {
        const agentName = this.state.currentAgent || 'SYSTEM';
        const logLine = `[${agentName}] ${message}`;
        console.log(`📝 ${logLine}`);
        fs.appendFileSync(this.logFile, `- ${logLine}\n`);
    }

    evalCondition(condition) {
        if (condition === "tests_fail" || condition === "tests_failing" || condition === "command_failed") {
            return this.state.lastExitCode !== 0;
        } else if (condition === "tests_pass" || condition === "command_success") {
            return this.state.lastExitCode === 0;
        } else {
            // It's a fuzzy logic check, let the AI decide
            return this.aiBridge.evaluateFuzzyCondition(condition);
        }
    }

    executeBlock(ast, startIndex = 0, stopKeyword = null) {
        let i = startIndex;
        let skipBlock = false;

        while (i < ast.length) {
            const node = ast[i];

            // Exit the recursive block if we hit the stop keyword
            if (stopKeyword && node.keyword === stopKeyword) {
                return i;
            }

            if (node.keyword === 'ENDIF') {
                skipBlock = false;
                i++;
                continue;
            }
            if (node.keyword === 'ELSE') {
                skipBlock = !skipBlock; 
                i++;
                continue;
            }
            
            if (skipBlock) {
                i++;
                continue;
            }

            switch(node.keyword) {
                case 'WHEN':
                    console.log(`[ENGINE] 🔔 Listening for event: ${node.args}. Triggered!`);
                    break;
                
                case 'SELECT':
                    this.state.currentAgent = node.args;
                    const loaded = this.aiBridge.loadAgent(node.args);
                    console.log(`\n👨‍💻 [CONTROLLER] Context switched to: ${node.args.toUpperCase()}`);
                    break;
                
                case 'LOG':
                    this.log(node.args);
                    break;
                
                case 'DO':
                    console.log(`\n⚡ [EXECUTE] Running deterministic command: ${node.args}`);
                    try {
                        const output = execSync(node.args, { encoding: 'utf8', stdio: 'pipe' });
                        if (output.trim()) this.log(`Output:\n${output.trim()}`);
                        this.state.lastExitCode = 0;
                        console.log(`✅ [SUCCESS] Command exited with code 0`);
                    } catch (error) {
                        this.log(`Command failed: ${error.message}`);
                        this.state.lastExitCode = error.status || 1;
                        console.log(`❌ [FAILED] Command exited with code ${this.state.lastExitCode}`);
                    }
                    break;
                    
                case 'IF':
                    const isTrue = this.evalCondition(node.args);
                    if (!isTrue) {
                        skipBlock = true;
                    }
                    break;

                case 'WHILE':
                    // We must find where the loop ends first
                    let endIdx = i + 1;
                    let depth = 1;
                    while (endIdx < ast.length) {
                        if (ast[endIdx].keyword === 'WHILE') depth++;
                        if (ast[endIdx].keyword === 'ENDWHILE') {
                            depth--;
                            if (depth === 0) break;
                        }
                        endIdx++;
                    }
                    
                    console.log(`\n🔄 [LOOP START] Evaluating WHILE (${node.args})`);
                    let iteration = 1;
                    // Max 5 iterations circuit breaker to prevent infinite AI loops
                    while (this.evalCondition(node.args) && iteration <= 5) {
                        console.log(`\n▶️  [LOOP] Iteration ${iteration}`);
                        this.executeBlock(ast, i + 1, 'ENDWHILE');
                        iteration++;
                    }
                    
                    if (iteration > 5) {
                        console.log(`🛑 [CIRCUIT BREAKER] Loop aborted. Max 5 iterations reached.`);
                    }

                    console.log(`⏹️  [LOOP END] Condition resolved. Exiting WHILE loop.`);
                    i = endIdx; // Skip to the end of the loop
                    break;
            }
            i++;
        }
        return i;
    }

    execute(ast) {
        console.log("==========================================");
        console.log("⚙️  STARTING AI-SDLC ENGINE ⚙️ ");
        console.log("==========================================\n");
        fs.writeFileSync(this.logFile, '# AI-SDLC Session Log\n\n');

        this.executeBlock(ast);
        
        console.log("\n==========================================");
        console.log("🎉 WORKFLOW COMPLETE 🎉");
        console.log("==========================================");
    }
}

module.exports = { Executor };
