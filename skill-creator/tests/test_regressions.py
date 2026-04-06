import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts.aggregate_benchmark import generate_benchmark, infer_runs_per_configuration, ordered_configs
from scripts.run_eval import run_eval
from scripts.run_loop import split_eval_set
from scripts.sync_skill_copy import check_skill_copy, sync_skill_copy


class FakeFuture:
    def __init__(self, value):
        self._value = value

    def result(self):
        return self._value


class FakeExecutor:
    def __init__(self, max_workers, side_effects):
        self._side_effects = iter(side_effects)

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        return False

    def submit(self, fn, *args, **kwargs):
        # We return deterministic values in submission order to avoid
        # launching real subprocess work in unit tests.
        return FakeFuture(next(self._side_effects))


class SkillCreatorRegressionTests(unittest.TestCase):
    def test_split_eval_set_small_groups_keeps_train_non_empty(self):
        eval_set = [
            {"query": "q1", "should_trigger": True},
            {"query": "q2", "should_trigger": False},
        ]
        train, test = split_eval_set(eval_set, holdout=0.4, seed=1)
        self.assertEqual(len(train), 2)
        self.assertEqual(len(test), 0)

    def test_ordered_configs_prefers_with_without(self):
        configs = {"old_skill": [], "with_skill": [], "without_skill": [], "z_custom": []}
        self.assertEqual(
            ordered_configs(configs),
            ["with_skill", "without_skill", "old_skill", "z_custom"],
        )

    def test_infer_runs_per_configuration(self):
        results = {
            "with_skill": [
                {"eval_id": 1}, {"eval_id": 1}, {"eval_id": 2}, {"eval_id": 2},
            ],
            "without_skill": [
                {"eval_id": 1}, {"eval_id": 1}, {"eval_id": 2}, {"eval_id": 2},
            ],
        }
        self.assertEqual(infer_runs_per_configuration(results), 2)

    def test_generate_benchmark_uses_discovered_run_count(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            for eval_id in [0, 1]:
                eval_dir = root / f"eval-{eval_id}"
                for config in ["with_skill", "without_skill"]:
                    for run_num in [1, 2]:
                        run_dir = eval_dir / config / f"run-{run_num}"
                        run_dir.mkdir(parents=True, exist_ok=True)
                        grading = {
                            "summary": {"pass_rate": 1.0, "passed": 1, "failed": 0, "total": 1},
                            "expectations": [{"text": "ok", "passed": True, "evidence": "e"}],
                            "execution_metrics": {"total_tool_calls": 1, "output_chars": 10, "errors_encountered": 0},
                            "timing": {"total_duration_seconds": 1.5},
                        }
                        (run_dir / "grading.json").write_text(json.dumps(grading))

            benchmark = generate_benchmark(root, "skill", "/tmp/skill")
            self.assertEqual(benchmark["metadata"]["runs_per_configuration"], 2)
            self.assertEqual(benchmark["runs"][0]["configuration"], "with_skill")

    def test_run_eval_keeps_duplicate_queries_as_distinct_items(self):
        eval_set = [
            {"id": 1, "query": "same query", "should_trigger": True},
            {"id": 2, "query": "same query", "should_trigger": False},
        ]

        side_effects = [True, True, False, False]

        def fake_executor_ctor(max_workers):
            return FakeExecutor(max_workers, side_effects)

        with patch("scripts.run_eval.ProcessPoolExecutor", side_effect=fake_executor_ctor), patch(
            "scripts.run_eval.as_completed", side_effect=lambda futures: list(futures)
        ):
            output = run_eval(
                eval_set=eval_set,
                skill_name="skill",
                description="desc",
                num_workers=2,
                timeout=5,
                project_root=Path("."),
                runs_per_query=2,
                trigger_threshold=0.5,
                model=None,
            )

        self.assertEqual(len(output["results"]), 2)
        by_id = {r["eval_id"]: r for r in output["results"]}
        self.assertIn(1, by_id)
        self.assertIn(2, by_id)
        self.assertTrue(by_id[1]["pass"])
        self.assertTrue(by_id[2]["pass"])

    def test_sync_script_detects_and_fixes_drift(self):
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            source = root / "SKILL.md"
            target = root / "skill-creator.skill"
            source.write_text("alpha\n")
            target.write_text("beta\n")

            synced_before, _ = check_skill_copy(root)
            self.assertFalse(synced_before)

            changed = sync_skill_copy(root)
            self.assertTrue(changed)
            self.assertEqual(target.read_text(), "alpha\n")

            synced_after, diff = check_skill_copy(root)
            self.assertTrue(synced_after)
            self.assertEqual(diff, "")


if __name__ == "__main__":
    unittest.main()
