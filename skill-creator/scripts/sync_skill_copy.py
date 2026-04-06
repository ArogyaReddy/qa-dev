#!/usr/bin/env python3
"""Keep skill-creator.skill synced from SKILL.md.

This makes SKILL.md the canonical source and prevents drift between the two files.
"""

from __future__ import annotations

import argparse
import difflib
from pathlib import Path


def sync_skill_copy(skill_dir: Path, source_name: str = "SKILL.md", target_name: str = "skill-creator.skill") -> bool:
    """Copy source file content into target file.

    Returns True if a write was performed, otherwise False.
    """
    source = skill_dir / source_name
    target = skill_dir / target_name

    if not source.exists():
        raise FileNotFoundError(f"Source file not found: {source}")

    source_text = source.read_text()
    target_text = target.read_text() if target.exists() else None

    if source_text == target_text:
        return False

    target.write_text(source_text)
    return True


def check_skill_copy(skill_dir: Path, source_name: str = "SKILL.md", target_name: str = "skill-creator.skill") -> tuple[bool, str]:
    """Check whether target is in sync with source.

    Returns (is_synced, diff_text).
    """
    source = skill_dir / source_name
    target = skill_dir / target_name

    if not source.exists():
        raise FileNotFoundError(f"Source file not found: {source}")
    if not target.exists():
        return False, f"Target file missing: {target}"

    source_lines = source.read_text().splitlines(keepends=True)
    target_lines = target.read_text().splitlines(keepends=True)

    if source_lines == target_lines:
        return True, ""

    diff = "".join(
        difflib.unified_diff(
            target_lines,
            source_lines,
            fromfile=str(target),
            tofile=str(source),
        )
    )
    return False, diff


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync skill-creator.skill from SKILL.md")
    parser.add_argument(
        "skill_dir",
        nargs="?",
        default=".",
        help="Path to skill-creator directory (default: current directory)",
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Check only; exit non-zero if files are out of sync",
    )
    args = parser.parse_args()

    skill_dir = Path(args.skill_dir).resolve()

    if args.check:
        is_synced, diff_text = check_skill_copy(skill_dir)
        if is_synced:
            print("skill-creator.skill is in sync with SKILL.md")
            raise SystemExit(0)
        print("skill-creator.skill is out of sync with SKILL.md")
        if diff_text:
            print(diff_text)
        raise SystemExit(1)

    changed = sync_skill_copy(skill_dir)
    if changed:
        print("Synced skill-creator.skill from SKILL.md")
    else:
        print("No changes needed; files are already in sync")


if __name__ == "__main__":
    main()
