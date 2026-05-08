const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class LLMBridge {
    constructor() {
        this.agentsDir = path.resolve(__dirname, '../../../agents');
        this.activeAgentProfile = "";
    }

    /**
     * 2.1 Agent Context Loader
     */
    loadAgent(agentName) {
        const agentFile = path.join(this.agentsDir, `${agentName.toLowerCase()}.md`);
        if (fs.existsSync(agentFile)) {
            this.activeAgentProfile = fs.readFileSync(agentFile, 'utf8');
            return true;
        }
        return false;
    }

    /**
     * 2.2 & 2.3 API Client & Fuzzy Logic Evaluator (Real implementation via Claude CLI)
     */
    evaluateFuzzyCondition(condition) {
        console.log(`\n🧠 [AI BRIDGE] Asking AI to evaluate fuzzy condition: "${condition}"`);
        
        try {
            // Attempt to run the actual Claude CLI
            // We append the Agent context if loaded, otherwise just the plain question
            const systemPrompt = this.activeAgentProfile ? `--system "${this.activeAgentProfile.replace(/"/g, '\\"')}"` : '';
            const query = `Evaluate this condition based on the workspace: ${condition}. Respond strictly with the word YES or NO.`;
            
            // Run the claude CLI. We use a 30s timeout so we don't hang forever.
            const output = execSync(`claude -p "${query}" ${systemPrompt}`, { encoding: 'utf8', timeout: 30000 });
            
            const aiResponse = output.trim().toUpperCase();
            console.log(`🤖 [CLAUDE RESPONSE]: ${aiResponse}`);
            return aiResponse.includes('YES');

        } catch (error) {
            console.log(`⚠️  [AI BRIDGE FAULT] Claude CLI failed or timed out. Falling back to deterministic local mock.`);
            // Fallback mock logic if CLI isn't available or fails
            let mockResponse = "YES"; 
            if (condition.includes('fail') || condition.includes('error') || condition.includes('risk')) {
                mockResponse = "NO";
            }
            console.log(`🤖 [MOCK RESPONSE]: ${mockResponse}`);
            return mockResponse === "YES";
        }
    }
}

module.exports = { LLMBridge };