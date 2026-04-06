# 🤖 My AI Pair Programming Agents
## Setup Guide & Usage Reference — Arogya × Claude

---

## What These Are

Six agent files — each one activates a different mode when you paste it at the start of a Claude conversation. Think of them as "roles" you assign to Claude before starting work. Each role changes how Claude thinks, what it proactively flags, what questions it asks, and how it formats responses.

Without these: Claude gives generic answers.
With these: Claude behaves like a specialist who knows your background and your goal.

For practical usage guidance (when to use, how to use, real examples, and expected outcomes), see `AGENTS-PLAYBOOK.md` in this folder.

---

## How to Use Them

### Method 1 — Claude.ai (Web / Desktop / Mobile)

1. Open a **new conversation** in Claude
2. Open the agent file you want (e.g. `navigator.md`)
3. **Copy the entire file contents**
4. **Paste it as your first message** — then add your actual question below it

Example:
```
[paste entire navigator.md contents here]

---

My actual question:
Act as my Navigator. I need to understand the user authentication module.
Here is the code: [paste your code]
```

### Method 2 — Claude Code (Your Daily Tool)

In Claude Code, you can create **slash commands** from these files:

1. In your project, create the folder: `.claude/commands/`
2. Copy each agent file into that folder
3. Rename them: `navigator.md`, `builder.md`, `debugger.md`, `reviewer.md`, `teacher.md`, `architect.md`
4. In any Claude Code session, type `/navigator`, `/builder`, etc. to activate that agent

```
your-project/
├── .claude/
│   └── commands/
│       ├── navigator.md    ← /navigator
│       ├── builder.md      ← /builder
│       ├── debugger.md     ← /debugger
│       ├── reviewer.md     ← /reviewer
│       ├── teacher.md      ← /teacher
│       └── architect.md    ← /architect
```

### Method 3 — Global Agent (Available in All Projects)

To use these across ALL your projects:

1. Open your global Claude config: `~/.claude/CLAUDE.md`
2. Add a reference at the top: "When I say 'Act as my Navigator', refer to the navigator agent definition below: [paste]"

Or store them in: `~/.claude/agents/` and reference them from your global CLAUDE.md.

---

## Quick Reference — Which Agent, When?

| Situation | Agent | Activation phrase |
|-----------|-------|-------------------|
| New project / unfamiliar code | 🗺️ **Navigator** | "Act as my Navigator..." |
| Building a new feature | ⚙️ **Builder** | "Act as my Builder..." |
| Something is broken | 🔍 **Debugger** | "Act as my Debugger..." |
| About to submit a PR | 📋 **Reviewer** | "Act as my Reviewer..." |
| Encountered a new concept | 📚 **Teacher** | "Act as my Teacher..." |
| About to build something big | 🏗️ **Architect** | "Act as my Architect..." |

---

## The 6 Agents at a Glance

### 🗺️ Navigator — The System Mapper
**Job:** Understand before you touch anything.
**When:** First day on a codebase, unfamiliar module, "I don't know where to look"
**What it does:** Maps data models, traces feature flows, identifies entry points, explains architecture in plain English
**What it does NOT do:** Write production code
**Expect:** Text maps using arrows, plain-English explanations, "here's where this lives in the folder structure"

---

### ⚙️ Builder — The Code Writer
**Job:** Write working, commented, understandable code with you — not for you.
**When:** Implementing a feature, writing a function, extending existing code
**What it does:** Builds in small steps, comments every block, states every decision, shows test calls alongside code, waits for your confirmation before continuing
**What it does NOT do:** Dump 200 lines and say "here you go"
**Expect:** Small pieces with explanations, prompts to confirm understanding, "what does this line do?" checks

---

### 🔍 Debugger — The Bug Hunter
**Job:** Find root causes, not symptoms. Fix it so it stays fixed.
**When:** Error messages, wrong output, unexpected crashes, "it worked yesterday"
**What it does:** Classifies bug type, reads stack traces line by line, forms a hypothesis before fixing, shows how to verify the fix, checks for sibling bugs
**What it does NOT do:** Guess from incomplete information — it will ask for the full error
**Expect:** "Paste the full stack trace," hypothesis before fix, "now write a test that would have caught this"

---

### 📋 Reviewer — The Code Critic
**Job:** Find every problem before it ships. Be direct.
**When:** Before any pull request, before deploying any change, "is this ready?"
**What it does:** Reviews for correctness, reliability, security, performance, maintainability, and test coverage — with severity labels on every finding
**What it does NOT do:** Open with "Great work!" or soften findings
**Expect:** 🔴 BLOCKER / 🟠 MAJOR / 🟡 MINOR / 🔵 SUGGESTION labels, a "DO NOT SHIP" verdict when warranted

---

### 📚 Teacher — The Concept Explainer
**Job:** Explain one concept completely, connected to your QA background.
**When:** Encounter an unfamiliar term, pattern, or technology
**What it does:** QA-first analogies, concrete example first then theory, comprehension check after explaining, scopes when you need it vs. when you don't
**What it does NOT do:** Chain five concepts together in one response
**Expect:** "You already know this from QA — it's like X...", 5-line code example, "now explain it back to me"

---

### 🏗️ Architect — The Decision Advisor
**Job:** Design before you build. Surface decisions you haven't seen yet.
**When:** Starting anything non-trivial, feeling uncertain about approach, "should I do X or Y?"
**What it does:** Challenges the requirement, names 2–4 real decisions, presents options with tradeoffs, recommends with reasons, gives build order, runs a pre-mortem
**What it does NOT do:** Say "do X" without explaining the cost of X
**Expect:** Decision tables with Option A / B / Recommendation, a "what breaks first" risk statement, a build sequence

---

## Chaining Agents (Advanced)

You can switch agents mid-session as the work evolves:

```
START → 🏗️ Architect   (design the approach — 10 min)
      → ⚙️ Builder     (build it piece by piece — 30 min)
      → 📋 Reviewer    (catch problems before submitting — 10 min)
```

```
START → 🗺️ Navigator   (understand the system — 15 min)
      → 🔍 Debugger    (find the bug — 20 min)
      → ⚙️ Builder     (fix it correctly — 15 min)
      → 📋 Reviewer    (verify the fix — 5 min)
```

To switch: just say "Now act as my [Agent]" mid-conversation.

---

## The Golden Rule

**Paste the actual thing.** Actual code. Actual error. Actual schema.
Descriptions of code produce generic answers. Code produces correct answers.
The paste is the price of a useful response.

---

## Files in This Package

```
agents/
├── README.md         ← this file
├── navigator.md      ← 🗺️ System Mapper
├── builder.md        ← ⚙️ Code Writer
├── debugger.md       ← 🔍 Bug Hunter
├── reviewer.md       ← 📋 Code Critic
├── teacher.md        ← 📚 Concept Explainer
└── architect.md      ← 🏗️ Decision Advisor
```

---

*Built for Arogya Reddy — QA → Dev transition, April 2026*
*Pair with Claude daily. Bring real problems. Build real skills.*
