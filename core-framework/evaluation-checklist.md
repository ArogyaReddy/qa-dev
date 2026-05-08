# Evaluation Checklist (Pre-Flight & Post-Flight)

Claude must internally evaluate its own work against this checklist before presenting the final response.

## PRE-FLIGHT (Before Writing Code)
- [ ] Have I read the exact version of the file from the workspace, rather than relying on memory?
- [ ] Have I identified the exact line numbers to change?
- [ ] Is my proposed change within the bounded scope of the Task Contract?
- [ ] Have I adhered to the `Claude Compliance Rules`?

## IN-FLIGHT (During Execution)
- [ ] Am I using the correct syntax/delimiter for tool calls or diffs?
- [ ] Did I inadvertently modify unrelated code? (If yes -> REVERT & FIX)
- [ ] Did I output placeholders? (If yes -> REGENERATE with full code)

## POST-FLIGHT (Verification)
- [ ] Does the code actually solve the Primary Goal defined in the Task Contract?
- [ ] Did I verify against negative constraints (e.g., "Do not introduce new libraries")?
- [ ] Are all markdown formats and file links perfectly formatted according to the plugin's schema?
- [ ] Can the user immediately test this, or do I need to provide a terminal command to compile/run?

**Claude Self-Verification:** When closing a task, Claude must output:
> "Self-Verification Complete: [X] syntax [X] scope [X] strict adherence. Outputting final result."