import re
import yaml
from html import escape
import os
from pathlib import Path
from markdown.extensions import Extension as MDXExtension
from markdown.preprocessors import Preprocessor as MDXPreprocessor

_NAT_SPLIT_RE = re.compile(r"(\d+)")


def natural_sort_key(s: str):
    return [
        int(chunk) if chunk.isdigit() else chunk.lower()
        for chunk in _NAT_SPLIT_RE.split(s)
    ]


class ProblemAllExtension(MDXExtension):
    def __init__(self, problems_dir="docs/problems", **kwargs):
        self.problems_dir = Path(problems_dir)
        super().__init__(**kwargs)

    def extendMarkdown(self, md):
        md.registerExtension(self)
        md.preprocessors.register(
            ProblemAllPreprocessor(self.problems_dir), "problem_all", 175
        )


class ProblemAllPreprocessor(MDXPreprocessor):
    tag = re.compile(r"!problem_all")

    def __init__(self, problems_dir):
        super().__init__()
        self.problems_dir = problems_dir

    def run(self, lines):
        new_lines = []
        for line in lines:
            match = self.tag.search(line)
            if match:
                html = self.build_card()
                new_lines.append(html)
            else:
                new_lines.append(line)
        return new_lines

    def build_card(self):
        rows = []

        problems = []
        for f in os.listdir(self.problems_dir):
            if not f.endswith(".md"):
                continue
            pid, _ = os.path.splitext(f)
            if pid == "index":
                continue

            file_path = self.problems_dir / f"{pid}.md"
            title, source, difficulty, link = pid, None, "Not rated", None
            tags = []

            if file_path.exists():
                try:
                    with open(file_path, encoding="utf-8") as fobj:
                        lines = fobj.readlines()
                except OSError:
                    lines = []

                if lines and lines[0].strip() == "---":
                    meta_lines = []
                    for line in lines[1:]:
                        if line.strip() == "---":
                            break
                        meta_lines.append(line)
                    try:
                        meta = yaml.safe_load("".join(meta_lines)) or {}
                    except yaml.YAMLError:
                        meta = {}

                    title = meta.get("title", pid) or pid
                    source = meta.get("source")
                    difficulty = meta.get("difficulty") or "Not rated"
                    link = meta.get("link")
                    tags = meta.get("tags") or []

            problems.append(
                {
                    "pid": pid,
                    "title": title,
                    "source": source,
                    "difficulty": difficulty,
                    "link": link,
                    "tags": tags,
                }
            )

        problems.sort(key=lambda x: natural_sort_key(x["pid"]))

        for p in problems:
            source = str(p["source"] or "Other")
            data = {
                "difficulty": str(p["difficulty"]),
                "source": source,
                "tags": "|".join(str(t) for t in p["tags"]),
            }
            attrs = " ".join(f'data-{k}="{escape(v)}"' for k, v in data.items())
            title = f"<strong>{escape(str(p['title']))}</strong>"
            link = p["link"]
            if link:
                # this list only appears on problems/, one folder below the root
                href = f"..{link}" if link.startswith("/") else link
                title = f'<a href="{escape(href)}" target="_blank" rel="noopener noreferrer">{title}</a>'
            rows.append(
                f"<li {attrs}><p>{title}</p><hr>"
                f"<p><strong>Source</strong>: {escape(source)}<br>"
                f"<strong>Difficulty</strong>: {escape(data['difficulty'])}<br>"
                f'<a href="{escape(p["pid"])}/" target="_blank" rel="noopener noreferrer"><strong>View Solution</strong></a></p></li>'
            )

        return (
            '<div class="grid cards" id="problem-list">\n<ul>\n'
            + "\n".join(rows)
            + "\n</ul>\n</div>"
        )


def makeExtension(**kwargs):
    return ProblemAllExtension(**kwargs)
