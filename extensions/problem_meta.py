from pathlib import Path

import yaml


def load_meta(path: Path) -> dict:
    """Front matter of a problem page; a mistyped ID or bad YAML fails the build."""
    if not path.is_file():
        raise FileNotFoundError(f"No problem page: {path}")
    lines = path.read_text(encoding="utf-8").splitlines(keepends=True)
    meta = {}
    if lines and lines[0].strip() == "---":
        end = next((i for i, l in enumerate(lines[1:], 1) if l.strip() == "---"), len(lines))
        meta = yaml.safe_load("".join(lines[1:end])) or {}
    meta["title"] = meta.get("title") or path.stem
    meta["difficulty"] = meta.get("difficulty") or "Not rated"
    return meta
