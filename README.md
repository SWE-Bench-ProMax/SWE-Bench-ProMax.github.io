# SWE-Bench-ProMax website

Serve this directory with Python's HTTP server. GitHub Pages can publish the repository root as a static site without a build. All asset links are relative.

## Data sources

- [V1 and V2 tasks](https://huggingface.co/datasets/swe-bench-promax/SWE-Bench-ProMax). Only task text, public identifiers, language, commit and file counts are retained.
- [V1 aggregate results](https://arxiv.org/html/2608.09802v1) and the supplied V2.0.1 figure in reference.png. Update the models and scores arrays in app.js to change these results.
- December 23–25, 2026 run data from the supplied V2 archive. This is a separate evaluation. The public subset includes configuration, round, verdict, duration, call count and regrade flag. No raw trajectories or predictions are published.

To regenerate data.js, work in a temporary directory outside the site. Download swe-bench-promax.json and v2/swe-bench-promax.json from the dataset as v1.json and v2.json respectively. Run the following with Python 3.9+ and lzma support.

```sh
/usr/bin/python3 /path/to/site/tools/build.py /path/to/promax-v2-20261225.tar.xz
```

The importer expects the December archive schema, 80 V2 tasks and 21 formal runs per task. Check task IDs and row order when updating dataset revisions.

Inter, Lucide and Lobe Icons licenses are in assets.

## Tool trajectories

After regenerating data.js, run `python3 -B /path/to/site/tools/traces.py /private/path/to/promax-v2-20261225` on the locally extracted archive. Keep the archive and raw trajectories outside the public repository. The viewer loads one task at a time under traces/. Steps summarize tool actions. The parser recognizes a limited set of tool names and source basenames from the first command line. Durations use the action and tool response timestamps. Output character counts measure the captured raw output. Return codes describe individual commands and are separate from the benchmark verdict.

The citation is from [arXiv BibTeX](https://arxiv.org/bibtex/2608.09802).
