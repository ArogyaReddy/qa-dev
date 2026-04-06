# Skill Creator Documentation

A practical guide for creating, evaluating, and improving skills in a repeatable way.

## What This Is

Skill Creator is a workflow + tooling bundle that helps you:

- Create a new skill from scratch
- Improve an existing skill with measurable iterations
- Compare skill vs baseline behavior
- Review qualitative outputs and quantitative benchmark results
- Optimize skill descriptions for better triggering behavior

## When To Use It

Use Skill Creator when you want confidence that a skill is actually better, not just "looks better" in one manual test.

Good fit:

- Structured tasks with verifiable outcomes
- Skills where consistency matters
- Teams that want repeatable benchmark evidence

Lower fit:

- Purely subjective creative style tasks with no clear pass/fail criteria

## Core Workflow

1. Capture intent
2. Draft or update the skill
3. Define realistic eval prompts
4. Run with-skill and baseline in parallel
5. Draft/grade assertions
6. Aggregate benchmark results
7. Review outputs in the viewer
8. Iterate and repeat

## Directory Structure

```text
skill-creator/
├── SKILL.md
├── skill-creator.skill
├── agents/
│   ├── analyzer.md
│   ├── creator.md
│   └── grader.md
├── eval-viewer/
│   ├── generate_review.py
│   └── viewer.html
├── references/
│   └── schemas.md
├── scripts/
│   ├── aggregate_benchmark.py
│   ├── generate_report.py
│   ├── improve_description.py
│   ├── package_skill.py
│   ├── quick_validate.py
│   ├── run_eval.py
│   ├── run_loop.py
│   ├── sync_skill_copy.py
│   └── utils.py
└── tests/
    └── test_regressions.py
```

## Quick Start

Run from the skill-creator directory.

For a one-command launcher workflow, see GO.md and use:

```bash
chmod +x ./go
./go bootstrap
./go doctor
```

### 1) Validate skill format

```bash
python scripts/quick_validate.py .
```

### 2) Keep canonical files synced

SKILL.md is the source of truth. Sync the packaged copy:

```bash
python scripts/sync_skill_copy.py .
```

Check drift without writing:

```bash
python scripts/sync_skill_copy.py . --check
```

### 3) Run description trigger eval

```bash
python scripts/run_eval.py \
  --eval-set /path/to/eval_set.json \
  --skill-path . \
  --runs-per-query 3 \
  --trigger-threshold 0.5 \
  --verbose
```

### 4) Run optimization loop

```bash
python scripts/run_loop.py \
  --eval-set /path/to/eval_set.json \
  --skill-path . \
  --model <model-name> \
  --max-iterations 5 \
  --runs-per-query 3 \
  --holdout 0.4 \
  --verbose
```

### 5) Aggregate benchmark results

```bash
python -m scripts.aggregate_benchmark /path/to/iteration-dir --skill-name my-skill
```

### 6) Launch review viewer

```bash
python eval-viewer/generate_review.py /path/to/iteration-dir --skill-name my-skill
```

Headless/static output:

```bash
python eval-viewer/generate_review.py /path/to/iteration-dir --skill-name my-skill --static /tmp/review.html
```

## Inputs and Schemas

- Evals and benchmark JSON formats are defined in references/schemas.md
- Use strict field names expected by the viewer, especially for:
  - configuration values
  - run.result metrics
  - expectations fields

## Quality Checklist

Before calling a skill "good":

- At least 2-3 realistic eval prompts
- Baseline and with-skill both executed
- Assertions are discriminating (not superficial)
- Benchmark includes pass rate, time, tokens
- Viewer review completed with feedback
- At least one full iteration after feedback

## Common Pitfalls

- Overfitting description to exact eval wording
- Assertions that only check existence, not correctness
- Evaluating only with-skill and skipping baseline
- Assuming timing/token data can be reconstructed later
- Letting SKILL.md and skill-creator.skill drift

## Recommended Team Conventions

- Keep eval prompts close to real user language
- Prefer small, frequent iterations over large rewrites
- Treat benchmark variance as signal, not noise
- Save iteration artifacts for comparison and auditability

## Testing and Safety Nets

Run regressions after script changes:

```bash
python -m unittest discover -s tests -p "test_*.py" -v
```

Current regression coverage includes:

- Small eval-set split stability
- Duplicate query handling in trigger eval
- Config ordering and run-count inference in aggregation
- Canonical file sync behavior

## Versioning Notes

- Keep SKILL.md as canonical source
- Regenerate skill-creator.skill from SKILL.md before packaging/release
- Include benchmark snapshots when sharing improvements

## One-Line Summary

Skill Creator turns skill writing into an evidence-driven loop: design, test, measure, review, improve.
