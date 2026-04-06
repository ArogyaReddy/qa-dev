# Agents Playbook

Practical usage guide for the six pair-programming agents in this folder.

## Purpose

This playbook answers three questions:

- When should I use each agent?
- How should I use each agent?
- What real outcomes should I expect?

Use this as your daily decision guide.

## Fast Start

### Option A: Claude chat/web

1. Open a new conversation.
2. Copy full contents of one agent file.
3. Paste it as your first message.
4. Add your real task under it (code, error, requirement, constraints).

### Option B: Claude Code slash commands

1. Copy these files into .claude/commands in your project.
2. Keep names the same (navigator.md, builder.md, etc.).
3. Invoke with slash commands such as /navigator or /reviewer.

## Which Agent To Use (Decision Matrix)

| Your situation | Best agent | Why |
|---|---|---|
| New codebase, unclear flow | Navigator | Maps system before you edit anything |
| You know what to build | Builder | Implements step-by-step with explainability |
| Errors, crashes, wrong behavior | Debugger | Finds root cause and verifies fix |
| Before PR/release | Reviewer | Finds ship blockers and risk hotspots |
| New concept or pattern | Teacher | Teaches one concept with QA-first bridge |
| Big design decision | Architect | Compares options/tradeoffs before coding |

## How To Use Each Agent

## Navigator

### When to use

- First time in a repo/module
- Unclear request flow or ownership boundaries
- You are unsure where to start safely

### What to provide

- File tree or module path
- Relevant API endpoint/function
- Any architecture notes you already have

### Best prompt

"Act as my Navigator. I need to understand the payment retry flow. Here is the file tree and service code. Build me a map from user action to DB write, and point to exact files I should inspect next."

### Real use case

Situation:
- A login bug appears only after MFA enrollment.

What you do:
1. Ask Navigator to map auth path: UI -> API -> service -> token store -> session middleware.
2. Ask for blast radius and likely integration seams.

Outcome:
- You get a precise inspection path and avoid random edits.
- Time-to-first-useful-fix usually drops because investigation is focused.

## Builder

### When to use

- Feature implementation is agreed
- You need production-ready code in controlled steps
- You want to learn while building, not just copy/paste

### What to provide

- Requirement + acceptance criteria
- Existing code to modify
- Language/framework and constraints

### Best prompt

"Act as my Builder. Add idempotency to order creation. Node + Express + Postgres. Keep changes minimal, comment each block, show one success and one failure test call for each step."

### Real use case

Situation:
- Need to add CSV export for reports with filters.

What you do:
1. Builder first creates query/DTO layer.
2. Then adds CSV formatter.
3. Then adds endpoint wiring and tests.

Outcome:
- Implemented feature with clearer reasoning and fewer regression edits.
- You learn structure patterns while shipping.

## Debugger

### When to use

- Crash/stack trace
- Correct execution but wrong output
- Intermittent failures (race/timing/integration)

### What to provide

- Full error text and stack trace (not summarized)
- Relevant source code
- Expected vs actual behavior
- What already changed/tried

### Best prompt

"Act as my Debugger. Production throws TypeError in invoice generation. Here is full stack trace, function code, and sample input. Find root cause, propose minimal fix, and give verification steps plus one regression test."

### Real use case

Situation:
- Intermittent null errors when webhook payloads arrive.

What you do:
1. Debugger classifies bug type (integration + data shape drift).
2. Forms hypothesis from trace + payload mismatch.
3. Proposes guard + schema validation + test.

Outcome:
- Root cause fixed instead of symptom patching.
- Recurrence risk reduced by adding targeted regression test.

## Reviewer

### When to use

- Before opening PR
- Before release/deploy
- After bug fix to ensure no hidden regressions

### What to provide

- Full changed code/diff
- Requirement/ticket
- Test evidence and known constraints

### Best prompt

"Act as my Reviewer. Here is my PR diff and requirement. Give severity-tagged findings only. Blockers first. Also call out missing tests and edge-case failures."

### Real use case

Situation:
- PR introduces bulk import endpoint.

What you do:
1. Reviewer checks correctness, security, performance, test coverage.
2. Flags N+1 inserts and missing authz scope check.

Outcome:
- Two release-blocking issues are caught before merge.
- Avoids costly rollback/hotfix cycle.

## Teacher

### When to use

- You hit a concept you cannot apply confidently
- You need conceptual clarity fast before implementation
- You want QA-anchored understanding

### What to provide

- One concept only (example: async/await)
- Current project context where concept appears
- Your current mental model (if any)

### Best prompt

"Act as my Teacher. Explain async/await with QA analogy and a minimal example from API calls. Then ask me to explain it back in my own words."

### Real use case

Situation:
- You keep mis-handling promise chains in API tests.

What you do:
1. Teacher gives small runnable example.
2. Explains failure modes (missed await, swallowed errors).
3. Runs comprehension check.

Outcome:
- Fewer async-related bugs and cleaner error handling.
- Faster transition from copying patterns to reasoning independently.

## Architect

### When to use

- Starting a non-trivial feature
- Multiple implementation options exist
- Concerned about scale, coupling, or migration risk

### What to provide

- Outcome goal (user impact)
- Existing system constraints
- Non-negotiables (timeline, tech choices, backward compatibility)

### Best prompt

"Act as my Architect. I need multi-tenant reporting with role-based access. Existing stack: Django + Postgres. Constraint: no downtime migration. Compare 2-3 options, tradeoffs, build order, and pre-mortem risk."

### Real use case

Situation:
- Need to introduce audit logs for compliance.

What you do:
1. Architect compares app-level logging vs DB triggers vs event bus.
2. Recommends phased rollout with rollback path.
3. Defines build sequence and risk guardrails.

Outcome:
- Better long-term decision with fewer rewrite risks.
- Clear design rationale for team alignment.

## Agent Chains That Work Well

### Chain 1: New feature, low risk of rework

1. Architect: pick approach and sequence
2. Builder: implement incrementally
3. Reviewer: block defects before merge

Typical outcome:
- Less rework, cleaner PRs, better confidence.

### Chain 2: Unknown bug in complex module

1. Navigator: map flow and likely failure points
2. Debugger: isolate root cause and verify fix
3. Reviewer: ensure no sibling regressions

Typical outcome:
- Faster diagnosis and safer patch.

### Chain 3: Skill growth while delivering tasks

1. Teacher: explain one key concept you are missing
2. Builder: apply concept in real code
3. Reviewer: quality feedback loop

Typical outcome:
- Better understanding and better code quality in the same session.

## Anti-Patterns To Avoid

- Using Builder before requirement/design is clear
- Using Debugger without full stack trace
- Asking Teacher to explain many concepts at once
- Asking Reviewer for motivation instead of findings
- Skipping Reviewer before merge

## Input Quality Checklist

Before invoking any agent, provide:

- Actual code or diff
- Actual error/output
- Expected outcome
- Constraints (time, tech, non-breakable behavior)

Higher input quality gives dramatically better output quality.

## Ready-to-Copy Real Prompts

## Prompt 1: Fast triage for production bug

"Act as my Navigator first for 5 minutes, then switch to Debugger. Map request path for order confirmation. Then diagnose this stack trace and propose minimum root-cause fix + one regression test. Here are logs, trace, and relevant files."

Expected outcome:
- Clear fault location + validated fix strategy.

## Prompt 2: Build with guardrails

"Act as my Architect to decide approach for bulk file upload validation. Then switch to Builder and implement in 3 small steps with tests after each step. Finally switch to Reviewer and list blockers before merge."

Expected outcome:
- Structured build and fewer late surprises.

## Prompt 3: Learning + implementation

"Act as my Teacher and explain dependency injection in 8 lines of code using QA analogy. After I explain back, switch to Builder and refactor this service constructor safely."

Expected outcome:
- Concept learned and applied correctly in production code.

## Outcome Expectations (What Good Looks Like)

Per session, you should see at least one of these measurable improvements:

- Fewer random file edits before finding right location
- Fewer back-and-forth fix attempts for same bug
- Clear severity-labeled review findings before PR
- Better first-pass design choices with explicit tradeoffs
- Better concept retention through explain-back loop

## Suggested Team Operating Rhythm

Daily:
1. Navigator or Architect at task start (5-10 min)
2. Builder for implementation
3. Reviewer before PR

Incident mode:
1. Navigator quick map
2. Debugger root cause + verification
3. Reviewer for regression hardening

## Files in This Folder

- README.md
- navigator.md
- builder.md
- debugger.md
- reviewer.md
- teacher.md
- architect.md
- AGENTS-PLAYBOOK.md (this file)
