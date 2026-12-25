"""Generate public tool timelines from the private, extracted V2 archive."""
import csv
import json
import re
import sys
from pathlib import Path
from build import MODELS, OUTPUT

# Emit only known executable names, source filenames, and numerical metadata.
TOOLS = set("""rg grep git sed head tail cat awk wc find tree ls pwd nl sort uniq
python python3 perl ruby go java javac gradle mvn cargo rustc node npm pnpm yarn
pytest unittest make ninja cmake gcc g++ clang clang++ bazel patch apply_patch
echo printf cp mv rm mkdir touch chmod jq xargs bash sh cd which command test
tsc deno bun vitest jest uv pip docker timeout sleep date diff cut tr du df
rustfmt gofmt black ruff eslint prettier curl wget tar zip tee env source""".split())
SUB = {
    "git": "diff status add restore reset checkout show log grep ls-files apply branch rev-parse blame",
    "go": "test build run vet fmt list mod",
    "cargo": "test check fmt build clippy run",
    "npm": "test install run ci",
    "pnpm": "test install run",
}
FILE = re.compile(r'(?<![\w.-])[\w-][\w.-]{0,64}\.(?:rs|ts|tsx|go|cpp|cc|c|h|hpp|py|java|js|jsx|kt|toml|md|yaml|yml|json|sql|proto|mod|gradle|xml|sh)\b')
PARTS = re.compile(r'(?:^|&&|[;|])\s*([\w+.-]+)(?:[ \t]+([\w-]+))?')
def action(command):
    if "COMPLETE_TASK_AND_SUBMIT_FINAL_OUTPUT" in command:
        return "Submit", []
    line = command.split("\n", 1)[0][:1500]
    names = []
    for key, sub in PARTS.findall(line):
        if key not in TOOLS:
            continue
        if sub in SUB.get(key, "").split():
            key += " " + sub
        if key not in names:
            names.append(key)
    if len(names) > 1 and names[0] == "cd":
        names.pop(0)
    files = list(dict.fromkeys(FILE.findall(line)))[:6]
    return " · ".join(names[:6]) or "Shell", files

def timeline(doc):
    steps, calls = [], {}
    for m in doc["messages"]:
        extra = m.get("extra") or {}
        ts = extra.get("timestamp")
        if m["role"] == "assistant":
            for a in extra.get("actions") or []:
                label, files = action(a.get("command", ""))
                step = [label, files, None, None, None]
                steps.append(step)
                calls[a.get("tool_call_id")] = (step, ts)
        if m["role"] == "tool" and m.get("tool_call_id") in calls:
            step, start = calls.pop(m.get("tool_call_id"))
            rc = extra.get("returncode")
            step[2] = rc if isinstance(rc, int) else None
            if ts and start:
                step[3] = max(0, round((ts-start)*1000))
            step[4] = len(extra.get("raw_output") or "")
    return steps

def build_traces(root):
    dest = OUTPUT.parent / "traces"
    dest.mkdir(exist_ok=True)
    tasks = json.loads(OUTPUT.read_text().split("=", 1)[1][:-1])["v2"]
    ids = {t["id"]:t["row"] for t in tasks}
    records = [{} for t in tasks]
    with (root / "instances.csv").open(encoding="utf-8-sig") as handle:
        for row in csv.DictReader(handle):
            idx = ids[row["instance_id"]]
            k = 2*MODELS.index(row["model"]) + int(row["effort"] == "xhigh")
            n = int(row["round"][-1])
            path = root / row["effort"] / row["model"] / row["round"] / (row["instance_id"] + ".traj.json")
            doc = json.loads(path.read_bytes())
            status = row["exit_status"]
            assert status.isalpha()
            records[idx][f"{k}-{n}"] = [status,timeline(doc)]
    for t, record in zip(tasks,records):
        assert set(record) == {f"{k}-{n}" for k,n,*_ in t["runs"]}
        (dest / f'{t["row"]}.json').write_text(json.dumps(record,separators=(",",":")))
    print(len(records),sum(len(steps) for r in records for status,steps in r.values()))

if __name__ == "__main__":
    build_traces(Path(sys.argv[1]))
