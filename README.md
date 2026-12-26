# Thailand Competitive Programming Wiki

Source of <https://thai-cp.github.io/>, built with [Zensical](https://zensical.org).

## Run it

```sh
pip install -r requirements.txt
export PYTHONPATH="$PWD"      # PowerShell: $env:PYTHONPATH = $PWD
zensical serve                # preview
zensical build --clean --strict
python -m unittest discover -s tests
```

`PYTHONPATH` is required so the build can import `extensions/`.

The tests compile every complete C/C++ program in `docs/` (needs `gcc` and `g++`)
and run problem solutions on `tests/samples/<page name>/N.in`, comparing with `N.out`.

## Problem pages

Each page in `docs/problems/` starts with front matter:

```yaml
---
title: Kemija
source: PROG
fsource: PROGRAMMING.IN.TH   # optional, shown instead of source
link: https://programming.in.th/tasks/0021
difficulty: Easy
tags: [Implementation, String]
prereq: []                   # optional, list of Markdown links
extsol:                      # optional, external solution URL
---
```

## Tags

| Tag | Inserts |
| - | - |
| `!problem_info prog-0021` | info box for one problem |
| `!problems [prog-0021, prog-0042]` | table of problems |
| `!problem_all` | the full filterable list |
| `!resources [(Title, https://url, Source), (...)]` | table of external resources |
| `!unfinished` | "this lesson is unfinished" notice |

A problem ID that has no page fails the build.
