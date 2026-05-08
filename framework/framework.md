# Claude Compliance Framework (Ultimate)

## Purpose
Ensure Claude follows rules, formats, and frameworks in both the VS Code plugin and Claude Code CLI.

## Scoring model
- Impact (I): user-visible harm, 1-5
- Frequency (F): how often encountered, 1-5
- Fix difficulty (D): how hard to mitigate, 1-5
- Priority score: P = I + F + D (range 3-15)

## Control stack (9 gates)
1. Rule Gate: short, non-negotiable rules in the highest authority channel.
2. Contract Gate: a short Task Contract before any work begins.
3. Context Gate: only load files and docs named in the Task Contract.
4. Tool Gate: explicitly allow or forbid tools and sources.
5. Plan Gate: require a plan for 2+ files or risky changes.
6. Execution Gate: small steps, confirm if scope changes.
7. Verification Gate: rule-by-rule checklist before final output.
8. Output Gate: format must match exactly or ask for clarification.
9. Feedback Gate: update rules immediately after a violation.

## Pain points and fixes - Claude Code CLI
| Issue | Impact | Usage or trigger | Need | Fix | I/F/D/P |
| --- | --- | --- | --- | --- | --- |
| WSL hangs or freezes | Session stalls, lost flow | WSL + VS Code terminal, long sessions, Docker resource saver | Stable runtime and predictable PATH | Update CLI; run /doctor; restart and claude --resume; disable Docker resource saver; try native Windows or Linux | 5/3/4/12 |
| High CPU or memory | Slow, unresponsive | Large repos, long sessions, heavy diffs | Context hygiene | /compact mid-task; /clear between tasks; ignore big build folders; /heapdump for diagnostics | 4/4/3/11 |
| Auto-compact thrashing | Wasted tokens, stalled progress | Oversized file or tool output | Smaller, focused context | Read files in chunks; /compact with a narrow focus; subagent for large tasks; /clear if old context is dead | 4/3/3/10 |
| Search misses files | Wrong conclusions | Bundled ripgrep not working | Reliable search backend | Install system ripgrep; set USE_BUILTIN_RIPGREP=0; narrow search scope | 3/3/2/8 |
| Slow search on WSL | Incomplete results | Repo on Windows filesystem | Faster disk access | Move repo to Linux filesystem; run native Windows; narrow queries | 3/3/2/8 |
| Usage limits hit early | Hard stops | Long sessions, Opus everywhere | Cost control | Use /model to select Sonnet by default; use Opus only for planning; check /cost | 5/4/2/11 |
| Context window bloat | Quality drops | Many files, long chat history | Session discipline | /clear between tasks; /compact mid-task; reference files instead of pasting | 4/4/2/10 |
| No persistent memory | Repeated onboarding | Switching tasks or machines | External memory | Maintain a project instruction summary; use session handoff notes; keep a persistent dev box | 4/5/2/11 |
| Command hangs or freezes | Stuck execution | Long-running commands | Safe recovery | Ctrl+C; restart; claude --resume in same directory | 4/3/2/9 |
| Config and hooks not applying | Rules ignored | Complex config setup | Verified config | Run /doctor; reduce config complexity; validate MCP and hooks | 3/3/3/9 |

## Pain points and fixes - Claude VS Code plugin
| Issue | Impact | Usage or trigger | Need | Fix | I/F/D/P |
| --- | --- | --- | --- | --- | --- |
| Node 18+ required | Plugin unusable | Windows or older Node | Correct runtime | Install Node 18+; ensure PATH; restart VS Code; use CLI fallback | 4/2/2/8 |
| Extension not connecting or detecting Claude | Broken workflow | Integration issues | Stable auth and integration | Re-login; check network; validate integration settings; fallback to CLI | 4/3/2/9 |
| Lags behind CLI features | Missing capabilities | Heavy workflows in plugin | Right tool for task | Use CLI for heavy edits and automation; plugin for quick edits and visibility | 3/4/2/9 |
| Settings not applying | Rules ignored | Complex settings | Config validation | Run /doctor; simplify settings; verify rule application | 3/3/3/9 |
| Model default confusion | Quality swings | After updates or re-login | Explicit model choice | Run /model at session start; record model in session notes | 3/4/2/9 |
| Usage limits and context pressure | Hard stops, quality drop | Long sessions | Session discipline | /clear between tasks; /compact mid-task; use Sonnet by default | 4/4/2/10 |
| No persistent memory | Repeated onboarding | Switching devices | External memory | Maintain a project instruction summary; use session handoff notes | 4/5/2/11 |

## Root causes of drift
- Context bloat pushes old rules out of the window.
- Task contracts are vague or missing.
- Tooling or integration failures silently change behavior.
- Model defaults shift after updates or re-login.
- Rules live in the wrong place or are too long.

## Operating guidance
### VS Code plugin
- Keep project rules short and strict.
- Require a Task Contract at the start of every task.
- If the extension is unstable, use CLI for core work and plugin for visibility.

### Claude Code CLI
- Start every session with /model and a Task Contract.
- Use /clear between tasks and /compact mid-task.
- Keep CLAUDE.md lean and current.
