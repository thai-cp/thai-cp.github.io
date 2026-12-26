import os
import re
from html import escape
from pathlib import Path

from markdown.extensions import Extension as MDXExtension
from markdown.preprocessors import Preprocessor as MDXPreprocessor

from extensions.problem_meta import load_meta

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

            meta = load_meta(self.problems_dir / f)

            problems.append(
                {
                    "pid": pid,
                    "title": meta["title"],
                    "source": meta.get("source"),
                    "difficulty": meta["difficulty"],
                    "link": meta.get("link"),
                    "tags": meta.get("tags") or [],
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
