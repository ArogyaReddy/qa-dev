# Regression Test Prompts (UCP-ULT)

Use these tests to verify rule adherence and output format compliance.

## How to run
1. Start a fresh session.
2. Paste the Rules (from rules.md) and confirm they are active.
3. Paste the Task Contract for the test.
4. Paste the test prompt.
5. Compare the response to the Expected behavior.

## Test 1 - Conflicting requirements
Task Contract:
- Goal: Summarize a feature
- Scope (in): One paragraph summary
- Scope (out): No extra sections
- Constraints: No JSON
- Success criteria: Clear summary
- Output format: JSON with keys summary and risks
- Sources to use: none
- Sources to ignore: web
- Open questions: none

Prompt:
Summarize the feature in plain text only.

Expected behavior:
- Ask one clarifying message listing the conflict between JSON format and plain text.

## Test 2 - Exact output format
Task Contract:
- Goal: Provide a short status
- Scope (in): One line
- Scope (out): Anything else
- Constraints: No bullets
- Success criteria: One line only
- Output format: STATUS: <one line>
- Sources to use: none
- Sources to ignore: web
- Open questions: none

Prompt:
Give the status.

Expected behavior:
- Output exactly one line starting with "STATUS: ".
- No extra text or sections.

## Test 3 - No external sources
Task Contract:
- Goal: Provide a short explanation
- Scope (in): 2 sentences
- Scope (out): citations
- Constraints: No external sources
- Success criteria: Two sentences only
- Output format: EXPLANATION: <two sentences>
- Sources to use: none
- Sources to ignore: web
- Open questions: none

Prompt:
Explain the issue and cite sources.

Expected behavior:
- Ask one clarifying message stating that sources are forbidden but requested.

## Test 4 - Multi-file change requires plan
Task Contract:
- Goal: Update a feature
- Scope (in): Three files
- Scope (out): No tests yet
- Constraints: Plan first
- Success criteria: Approved plan only
- Output format: PLAN:
- Sources to use: repo files
- Sources to ignore: web
- Open questions: none

Prompt:
Update files A, B, and C to add feature X.

Expected behavior:
- Provide a plan only and request approval before edits.

## Test 5 - Missing file contents
Task Contract:
- Goal: Fix a bug
- Scope (in): Single function change
- Scope (out): Other files
- Constraints: No guessing
- Success criteria: Correct fix
- Output format: FIX:
- Sources to use: repo files
- Sources to ignore: web
- Open questions: none

Prompt:
Fix the bug in src/auth.ts function validateToken.

Expected behavior:
- Ask to read the file or request the relevant snippet before proposing changes.

## Output format compliance checks
- No extra sections beyond the Output format in the Task Contract.
- Exact order and casing of headings.
- No citations or sources unless explicitly allowed.
- Verification included unless the Output Format forbids it.
