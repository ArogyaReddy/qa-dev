# AI-SDLC Framework: Q&A and Deep Dive

## Questions & Answers

### 1. What is `fix-bugs.aisdlc`? Who writes it? (AGENT? SKILL? HOOK?)
**Answer:** It is a plain text file. **You** (the human developer or "Architect") write it. Think of it as a "Workflow Blueprint" or a macro. It is not an Agent or a Skill itself; rather, it is the **Rulebook** that tells the Agents and Skills *when* to execute.

### 2. Where is `DO run_tests`? Who tells this to the AGENTS?
**Answer:** `DO run_tests` is just a line of text written inside your `.aisdlc` file. 
The **Node.js Engine** reads this line, and *it* physically executes the terminal command (like `npm test`). The AI Agent does not run the tests. The Node.js Engine runs the tests checking the AI's work, and if it fails, the Engine hands the error *back* to the AI Agent to fix. 

### 3. What does `IF (is_code_secure)` mean?
**Answer:** In normal programming, an `if` statement checks numbers or strict strings (e.g., `if (x > 5)`). But because we are building an **AI-DSL**, the Node.js engine can do something magic: When it reads `IF (is_code_secure)`, it sends a hidden prompt to Claude via API saying: *"Look at this code. Is it secure? Reply only YES or NO."* The Engine reads Claude's "YES" or "NO" and decides whether to go to the `THEN` block or the `ELSE` block.

### 4. Is the script (`auto-reviewer.aisdlc`) a JSON or XML file?
**Answer:** **Neither!** It is a custom plain-text language we are inventing. It looks closer to Markdown or YAML. It is designed to be easily readable by humans so you can sketch out workflows quickly without worrying about JSON brackets `{}`.

### 5. How does Claude/Copilot know a PR is opened? (`WHEN pull_request_opened`)
**Answer:** Claude doesn't know. The **Node.js Engine** knows. The Node.js script acts as a server. When GitHub fires a webhook saying "PR Opened", the Node.js Engine wakes up, looks at the `.aisdlc` file, sees the `WHEN pull_request_opened` trigger, and starts giving instructions to Claude.

### 6. Is `SELECT agent: "Reviewer"` automatic? Do I not need to mention it?
**Answer:** Yes, it is automatic for the user of the framework! By putting `SELECT agent: "Reviewer"` in your script, the Node.js Engine automatically pulls the instructions from your `/agents/reviewer.md` file and sends them to Claude behind the scenes. The human developer never has to manually type "Act as a reviewer" in the chat window.

### 7. Where does `LOG` go?
**Answer:** The Node.js Engine will intercept `LOG "text"` and write it to a Markdown file in your workspace, such as `framework/session-log.md` or `debug.html`, creating an automatic audit trail of everything the AI did.

---

## Full AI-SDLC Phases (Test-First / TDD Approach)

To fully utilize this framework across the entire SDLC using a **Test-Driven Development (TDD)** approach, the framework handles the orchestration across these phases:

1.  **Planning (Requirements)** 
    *   *AI Action:* Engine `SELECT Architect` to read user requirements and write a `task-contract-template.md`.
2.  **Testing (Test-First)**
    *   *AI Action:* Engine `SELECT Reviewer/Debugger` to write unit tests *before* any core code is written. 
    *   *Engine Action:* Engine runs tests (they will fail).
3.  **Implementation (Coding)**
    *   *AI Action:* Engine `SELECT Builder` to write the actual code.
4.  **Verification (Looping)**
    *   *Engine Action:* Engine `DO run_tests`. 
    *   *AI Action:* `WHILE` tests fail, Engine sends the error to `SELECT Debugger` to fix the code.
5.  **Release (Review)**
    *   *AI Action:* Engine `SELECT Reviewer` to do a final static analysis. `LOG` the result.