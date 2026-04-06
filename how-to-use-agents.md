All 6 agents are real files now — download the zip or grab them individually.

---

Here's exactly how to use them:

**On Claude.ai (right now, today):**
Open any agent file → copy everything → paste it as your first message → then write your actual question below it. That's it. The agent activates immediately.

**In Claude Code (your daily tool):**
Create `.claude/commands/` in your project → drop all 6 `.md` files in there → type `/navigator`, `/builder`, `/debugger` etc. as slash commands directly in Claude Code. This is the setup I'd recommend doing today since you use Claude Code daily.

---

**When to use which — the one-line version:**

| You're thinking... | Use this |
|---|---|
| "I have no idea how this system works" | 🗺️ Navigator |
| "I need to build this thing" | ⚙️ Builder |
| "Something is broken and I don't know why" | 🔍 Debugger |
| "Is my code good enough to submit?" | 📋 Reviewer |
| "I keep seeing this word and don't understand it" | 📚 Teacher |
| "I don't know how to approach this feature" | 🏗️ Architect |

**What to expect from each:**

- **Navigator** never writes code — it only maps. Expect arrows, flows, plain English.
- **Builder** builds in small pieces and waits for your confirmation before continuing. Expect commented every-line code.
- **Debugger** will ask for the full error before answering. Never paste a summary — paste the raw error.
- **Reviewer** will not be gentle. Expect 🔴/🟠/🟡 labels and a verdict.
- **Teacher** will ask you to explain the concept back before ending. That's the comprehension check — don't skip it.
- **Architect** will challenge whether you should build the thing at all before designing it. Expect tradeoff tables.

Now — download the zip, drop the files into `.claude/commands/`, and bring me your first real problem.