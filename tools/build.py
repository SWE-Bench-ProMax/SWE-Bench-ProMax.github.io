"""Build a compact static dataset from the two public releases and a run archive."""
import csv
import io
import json
import sys
import tarfile
from pathlib import Path

OUTPUT = Path(__file__).resolve().parents[1] / "data.js"
MODELS = ["claude-opus-5.5", "claude-opus-5.6", "gpt-6.3-astra"]
LANGUAGES = {"c++": "C++", "typescript": "TypeScript"}


def index_rows(path):
    with tarfile.open(path, "r|xz") as archive:
        for member in archive:
            if member.name.endswith("/instances.csv"):
                content = archive.extractfile(member).read().decode("utf-8-sig")
                return csv.DictReader(io.StringIO(content))
    raise ValueError("Missing instances.csv")


def build(path):
    runs = {}
    for row in index_rows(path):
        effort = ["medium", "xhigh"].index(row["effort"])
        runs.setdefault(row["instance_id"], []).append([
            MODELS.index(row["model"]) * 2 + effort,
            int(row["round"].removeprefix("round")),
            int(row["passed"] == "True"),
            float(row["seconds"]),
            int(row["n_calls"]),
            int(row["regraded"] == "True"),
        ])
    data = {}
    for version, size in [("v1", 170), ("v2", 80)]:
        tasks = []
        for i, task in enumerate(json.loads(Path(version + ".json").read_text())):
            language = task["language"]
            key = task["instance_id"]
            trials = runs[key] if version == "v2" else []
            if version == "v2" and len({(r[0], r[1]) for r in trials}) != 21:
                raise ValueError("Unexpected run count for " + key)
            tasks.append(dict(
                id=key, repo=task["repo"],
                lang=LANGUAGES.get(language, language.capitalize()),
                text=task["problem_statement"], files=task["patch"].count("diff --git "),
                commit=task["base_commit"], runs=trials, row=i,
            ))
        if len(tasks) != size:
            raise ValueError("Unexpected dataset size for " + version)
        data[version] = tasks
    OUTPUT.write_text("const tasks=" + json.dumps(data, separators=(",", ":")) + ";")


if __name__ == "__main__":
    build(sys.argv[1])
