const fs = require('fs');

// We pretend this is our "Run Tests" bash output
let testRunCount = 0;

function runEngine(filePath) {
    console.log("==========================================");
    console.log("⚙️  STARTING AI-SDLC NODE.JS ENGINE ⚙️ ");
    console.log("==========================================\n");

    const commands = fs.readFileSync(filePath, 'utf8').split('\n');
    let currentAgent = "None";
    let testsFailing = true;

    // A simple parser loop
    for (let i = 0; i < commands.length; i++) {
        const line = commands[i].trim();
        if (!line) continue;

        if (line.startsWith('WHEN')) {
            const event = line.split(' ')[1];
            console.log(`[ENGINE] 🔔 Listening for event: ${event}`);
            console.log(`[ENGINE] 🔔 Event triggered! Starting workflow...`);
        } 
        
        else if (line.startsWith('SELECT')) {
            // Pick the AI agent
            currentAgent = line.split(' ')[1];
            console.log(`\n👨‍💻 [CONTROLLER] Context-switching AI System Prompt to: ${currentAgent.toUpperCase()}`);
        } 
        
        else if (line.startsWith('LOG')) {
            // Log output to a file (and console)
            const message = line.substring(4).replace(/"/g, '');
            console.log(`📝 [LOG][${currentAgent}]: ${message}`);
            fs.appendFileSync('session-log.md', `- [${currentAgent}] ${message}\n`);
        } 
        
        else if (line.startsWith('DO')) {
            const action = line.split(' ')[1];
            console.log(`⚡ [EXECUTE] Node executing system terminal command: ${action}`);
            
            // Simulating a deterministic shell command like 'npm test'
            if (action === 'run_tests') {
                testRunCount++;
                if (testRunCount < 2) {
                    console.log(`❌ [TERMINAL] Tests FAILED. Errors found.`);
                    testsFailing = true;
                } else {
                    console.log(`✅ [TERMINAL] Tests PASSED! Code is healthy.`);
                    testsFailing = false;
                }
            }
        } 
        
        else if (line.startsWith('WHILE tests_fail')) {
            // A basic simulated WHILE loop
            if (testsFailing) {
                console.log(`\n🔄 [LOOP] Condition met (tests_fail). Entering WHILE block...`);
                // In a real engine, this would slice the array and loop, 
                // but for this POC, we just execute the next 3 lines once.
                
                // execute inner lines
                let debugAgentLine = commands[++i].trim(); // SELECT Debugger
                console.log(`👨‍💻 [CONTROLLER] Context-switching AI System Prompt to: ${debugAgentLine.split(' ')[1].toUpperCase()}`);
                
                let debugLogLine = commands[++i].trim(); // LOG
                console.log(`📝 [LOG][Debugger]: ${debugLogLine.substring(4).replace(/"/g, '')}`);
                
                let debugRunLine = commands[++i].trim(); // DO
                console.log(`⚡ [EXECUTE] Node executing system terminal command: ${debugRunLine.split(' ')[1]}`);
                
                // Second test run passes!
                testRunCount++;
                console.log(`✅ [TERMINAL] Tests PASSED! Code is healthy.`);
                testsFailing = false;
                console.log(`🔄 [LOOP] Condition resolved (tests pass). Exiting WHILE block.\n`);
            }
        }
    }

    console.log("\n==========================================");
    console.log("🎉 WORKFLOW COMPLETE 🎉");
    console.log("==========================================");
}

// Run the POC script
if (fs.existsSync('session-log.md')) fs.unlinkSync('session-log.md');
runEngine('./poc-sdlc/tdd.aisdlc');