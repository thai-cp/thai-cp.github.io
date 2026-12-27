import re
from pathlib import Path

from markdown.extensions import Extension as MDXExtension
from markdown.preprocessors import Preprocessor as MDXPreprocessor

from extensions.problem_meta import load_meta


class ProblemTagExtension(MDXExtension):
    def __init__(self, problems_dir="docs/problems", **kwargs):
        self.problems_dir = Path(problems_dir)
        super().__init__(**kwargs)

    def extendMarkdown(self, md):
        md.registerExtension(self)
        md.preprocessors.register(
            ProblemTagPreprocessor(self.problems_dir), "problem_table", 175
        )


class ProblemTagPreprocessor(MDXPreprocessor):
    tag = re.compile(r"!problems\s*\[([^\]]+)\]")

    def __init__(self, problems_dir: Path):
        super().__init__()
        self.problems_dir = problems_dir

    def run(self, lines):
        new_lines = []
        for line in lines:
            match = self.tag.search(line)
            if match:
                problem_ids = [p.strip() for p in match.group(1).split(",")]
                html = self.build_table(problem_ids)
                if html is not None:
                    new_lines.append(html)
            else:
                new_lines.append(line)
        return new_lines

    def build_table(self, problem_ids):
        rows = []
        for pid in problem_ids:
            meta = load_meta(self.problems_dir / f"{pid}.md")
            title, link = meta["title"], meta.get("link")
            source, difficulty = meta.get("source"), meta["difficulty"]

            problem_cell = f"[{title}]({link}){{target=_blank}}" if link else title
            solution_cell = f"[View](/problems/{pid}.md){{target=_blank}}"

            rows.append(
                f"| {problem_cell} | {source} | {difficulty} | {solution_cell} |"
            )

        table = "| Problem | Source | Difficulty | Solution |\n|-|-|-|-|\n"
        table += "\n".join(rows)
        return table


def makeExtension(**kwargs):
    return ProblemTagExtension(**kwargs)
