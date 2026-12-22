"""Compile every complete C/C++ program in the docs; run solutions on tests/samples/<page>/N.in."""

import re
import shutil
import subprocess
import tempfile
import textwrap
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FENCE = re.compile(r"^([ \t]*)```[ \t]*(c\+\+|cpp|c)(?![\w+])[^\n]*\n(.*?)^\1```", re.MULTILINE | re.DOTALL)
COMPILERS = {"c": ["gcc", "-std=gnu17"], "cpp": ["g++", "-std=gnu++17"]}


def programs():
    for page in sorted((ROOT / "docs").rglob("*.md")):
        text = page.read_text(encoding="utf-8")
        for match in FENCE.finditer(text):
            code = textwrap.dedent(match[3])
            # blocks without #include are fragments; "compile error" marks deliberate ones
            if "#include" in code and re.search(r"\bmain\s*\(", code) and "compile error" not in code:
                lang = "c" if match[2] == "c" else "cpp"
                yield page, text.count("\n", 0, match.start()) + 1, lang, code


def check(program, tmp):
    page, line, lang, code = program
    name = f"{page.relative_to(ROOT).as_posix()}:{line}"
    source = tmp / f"{page.stem}-{line}.{lang}"
    exe = source.with_name(source.name + ".exe")
    source.write_text(code, encoding="utf-8")
    built = subprocess.run(
        [*COMPILERS[lang], str(source), "-o", str(exe), "-lm"],
        capture_output=True, text=True, errors="replace", check=False,
    )
    if built.returncode:
        return [f"{name} does not compile:\n{built.stderr[:600]}"]

    failures = []
    for case in sorted((ROOT / "tests" / "samples" / page.stem).glob("*.in")):
        expected = case.with_suffix(".out").read_text(encoding="utf-8").split()
        # also feed the input without its final newline: judges may omit it
        for data in (case.read_bytes(), case.read_bytes().rstrip(b"\r\n")):
            out = tmp / f"{source.name}.out"
            with out.open("wb") as sink:
                # a file, not a pipe, so a runaway loop cannot eat all the memory
                process = subprocess.Popen([str(exe)], stdin=subprocess.PIPE, stdout=sink)
                try:
                    process.communicate(data, timeout=5)
                except subprocess.TimeoutExpired:
                    process.kill()
                    process.communicate()
                    failures.append(f"{name} timed out on {case.name}")
                    break
            actual = out.read_bytes()[:100_000].decode("utf-8", "replace").split()
            if process.returncode or actual != expected:
                failures.append(f"{name} wrong on {case.name}: {actual[:8]} != {expected[:8]}")
                break
    return failures


@unittest.skipUnless(shutil.which("gcc") and shutil.which("g++"), "needs gcc and g++")
class PublishedPrograms(unittest.TestCase):
    def test_programs_compile_and_pass_samples(self):
        with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor() as pool:
            results = pool.map(lambda p: check(p, Path(tmp)), list(programs()))
            failures = [f for result in results for f in result]
        self.assertFalse(failures, "\n\n" + "\n".join(failures))


if __name__ == "__main__":
    unittest.main()
