import re
from pathlib import Path

from markdown.extensions import Extension as MDXExtension
from markdown.preprocessors import Preprocessor as MDXPreprocessor

from extensions.problem_meta import load_meta


class ProblemInfoExtension(MDXExtension):
    def __init__(self, problems_dir="docs/problems", **kwargs):
        self.problems_dir = Path(problems_dir)
        super().__init__(**kwargs)

    def extendMarkdown(self, md):
        md.registerExtension(self)
        md.preprocessors.register(
            ProblemInfoPreprocessor(self.problems_dir), "problem_info", 175
        )


class ProblemInfoPreprocessor(MDXPreprocessor):
    tag = re.compile(r"!problem_info\s+(\S+)")

    def __init__(self, problems_dir: Path):
        super().__init__()
        self.problems_dir = problems_dir

    def run(self, lines):
        new_lines = []
        for line in lines:
            match = self.tag.search(line)
            if match:
                problem_id = match.group(1).strip()
                html = self.build_info(problem_id)
                new_lines.append(html)
            else:
                new_lines.append(line)
        return new_lines

    def build_info(self, pid: str) -> str:
        rows = []
        meta = load_meta(self.problems_dir / f"{pid}.md")

        source = meta.get("source")
        difficulty = meta["difficulty"]
        link = meta.get("link")
        extsol = meta.get("extsol")
        fsource = meta.get("fsource")
        source_display = fsource if fsource else source
        tags = meta.get("tags")
        prereq = meta.get("prereq")

        rows.append('!!! note ""')
        if link:
            rows.append(
                f"    [**View Problem Statement** :material-open-in-new:]({link}){{target=_blank}}\n"
            )
        if source_display:
            rows.append(f"    **Source**: {source_display}\n")
        rows.append(f"    **Difficulty**: {difficulty}\n")
        if tags:
            rows.append(f"    **Tags**: {', '.join(tags)}\n")
        if prereq:
            rows.append(
                "    **Prerequisites**:\n\n" + "".join(f"    - {p}\n" for p in prereq)
            )
        if extsol:
            rows.append(
                f'    <a href="{extsol}" target="_blank" rel="noopener noreferrer">**View External Solution** :material-open-in-new:</a>\n'
            )

        return "\n".join(rows)


def makeExtension(**kwargs):
    return ProblemInfoExtension(**kwargs)
