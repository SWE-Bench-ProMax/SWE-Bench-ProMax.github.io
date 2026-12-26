# SWE-Bench-ProMax website

GitHub Pages serves the repository root. For a local preview use `python3 -m http.server 8841 --bind 127.0.0.1` in this directory.

## Data sources

- [V1 and V2 task files](https://huggingface.co/datasets/swe-bench-promax/SWE-Bench-ProMax) supply task text, public identifiers, language, commit and source file counts.
- [V1 results](https://arxiv.org/html/2608.09802v1) come from the main results table. The citation comes from [arXiv BibTeX](https://arxiv.org/bibtex/2608.09802).
- The v2.0.1 release includes 9 configurations, 3 rounds each, 80 tasks per round and 2,160 reference passes. The website uses leaderboard.json for the mean, SD, pass@3, consistency and standard API costs under ideal cache usage. The supplied promax_v2_pareto_cost.png is served as reference.png.
- Each round's pass_rate.json supplies the verdicts, including the corrected babarot__afx-69 evaluation. Model patches come from preds.json. The viewer excludes Git binary payloads. Files under patches/ contain gzip-compressed UTF-8 diffs for individual runs, fetched when a patch is opened.
- The viewer summarizes recorded tool actions. It recognizes selected tool names and source basenames on the first command line. A model call may produce multiple actions. Observed duration spans the first and last logged timestamps. Token totals use Responses usage for GPT-6 Luna and Chat Completions usage for other configurations. The conversation viewer loads gzipped public messages, commands and outputs from logs/, with oversized entries split under chunks/. It excludes provider envelopes and internal reasoning. Reference diffs come from the V2 dataset patch field under reference/.

## Regenerate

Extract the v2.0.1 release archive outside the repository. Use a temporary working directory containing the dataset's swe-bench-promax.json and v2/swe-bench-promax.json as v1.json and v2.json respectively. Preserve row order for existing share links. Run with Python 3.10 or newer.

```sh
python3 -B /path/to/site/tools/build.py /path/to/swe-bench-promax-v2.0.1
```

The builder checks task IDs, golden passes, per-language round totals, pass@3, pass-all and the union of solved tasks. Update asset query versions when releasing changed data. The order in tools/build.py preserves the original six configuration IDs and adds three. Previous fourth rounds are absent in this release.
