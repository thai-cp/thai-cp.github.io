import tempfile
import unittest
from pathlib import Path

from extensions.problem_all import ProblemAllPreprocessor
from extensions.problem_info import ProblemInfoPreprocessor
from extensions.problem_tag import ProblemTagPreprocessor

RATED = """---
title: A "quoted" <title>
source: CF
difficulty: Easy
link: https://example.com/p
tags: [Binary search, Greedy]
---
"""
UNRATED = """---
title: Local
source: TU1
difficulty:
link: /assets/x.pdf
tags:
---
"""


class ProblemTags(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.dir = Path(tmp.name)
        (self.dir / "a.md").write_text(RATED, encoding="utf-8")
        (self.dir / "b.md").write_text(UNRATED, encoding="utf-8")

    def test_table_and_info_use_rewritable_links(self):
        table = ProblemTagPreprocessor(self.dir).run(["!problems [a, b]"])[0]
        self.assertIn("[View](/problems/a.md){target=_blank}", table)
        self.assertIn("[Local](/assets/x.pdf){target=_blank}", table)
        info = ProblemInfoPreprocessor(self.dir).run(["!problem_info b"])[0]
        self.assertIn("](/assets/x.pdf){target=_blank}", info)
        self.assertNotIn('href="/', table + info)

    def test_cards_carry_filter_data(self):
        html = ProblemAllPreprocessor(self.dir).run(["!problem_all"])[0]
        self.assertIn(
            'data-difficulty="Easy" data-source="CF" data-tags="Binary search|Greedy"',
            html,
        )
        self.assertIn('data-difficulty="Not rated" data-source="TU1" data-tags=""', html)
        self.assertIn('href="a/"', html)
        self.assertIn('href="../assets/x.pdf"', html)
        self.assertIn("A &quot;quoted&quot; &lt;title&gt;", html)

    def test_mistyped_problem_id_fails(self):
        with self.assertRaises(FileNotFoundError):
            ProblemTagPreprocessor(self.dir).run(["!problems [a, nope]"])
        with self.assertRaises(FileNotFoundError):
            ProblemInfoPreprocessor(self.dir).run(["!problem_info nope"])


if __name__ == "__main__":
    unittest.main()
