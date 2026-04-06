# GO Mode for Skill Creator

Use this folder as a portable GO toolkit.

## 1) First Run

From inside this folder:

```bash
chmod +x ./go
./go bootstrap
./go doctor
./go validate
./go sync
./go test
```

## 2) Quick Real-World Flows

### Flow A: Improve trigger quality for this skill

```bash
./go eval-trigger
./go optimize-desc starter/eval_set.trigger.sample.json claude-sonnet-4-20250514
./go sync
./go test
```

What this does:
- Measures current trigger behavior
- Iteratively improves description trigger quality
- Re-syncs canonical files
- Re-runs regressions

### Flow B: Compare with-skill vs baseline outputs

After you produce iteration results in a workspace:

```bash
./go aggregate /path/to/my-skill-workspace/iteration-1 my-skill
./go review /path/to/my-skill-workspace/iteration-1 my-skill
```

Headless/static review page:

```bash
./go static-review /path/to/my-skill-workspace/iteration-1 /tmp/review.html my-skill
```

## 3) Included Starter Files

- starter/eval_set.trigger.sample.json
  - Positive and negative trigger queries for description optimization

- starter/evals.full.sample.json
  - Full eval schema example for with-skill vs baseline workflows

- starter/assertion-patterns.md
  - High-signal assertion templates and anti-patterns

## 4) Copy Anywhere Checklist

You can copy this folder anywhere and use it if:

- python3 is available
- claude CLI is installed for trigger/optimization commands
- pyyaml is installed for validator (or run ./go bootstrap)

## 5) Recommended Daily Sequence

```bash
./go validate
./go check-sync
./go test
```

Before sharing a version:

```bash
./go sync
./go test
```
