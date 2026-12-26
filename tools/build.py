"""Rebuild the site from the v2.0.1 release directory and the two HF task files."""
import gzip
import json
import re
import shutil
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parents[1]
# Keep existing public links stable for the six original model/effort combinations.
ORDER = ["claude-opus-5.5_medium", "claude-opus-5.5_xhigh", "claude-opus-5.6_medium",
         "claude-opus-5.6_xhigh", "gpt-6.3-astra_medium", "gpt-6.3-astra_xhigh",
         "gpt-6-luna_medium", "deepseek-v4.1-flash_high", "gemini-4-neon_high"]

def compact(value):
    return json.dumps(value, separators=(",", ":"))

def read(path):
    return json.loads(path.read_bytes())

def task_rows(path):
    languages = {"c++": "C++", "typescript": "TypeScript"}
    return [dict(id=t["instance_id"], repo=t["repo"],
                 lang=languages.get(t["language"], t["language"].capitalize()),
                 text=t["problem_statement"], files=t["patch"].count("diff --git "),
                 commit=t["base_commit"], runs=[], row=i) for i,t in enumerate(read(path))]

def duration(doc):
    times = [(msg.get("extra") or {}).get("timestamp") for msg in doc["messages"]]
    times = [ts for ts in times if ts]
    return round(max(times)-min(times), 1) if times else None

def text_patch(patch):
    # The viewer shows file headers but never serves embedded executables.
    return re.sub(r"^GIT binary patch\n.*?(?=^diff --git |\Z)",
                  "[Binary data omitted]\n", patch, flags=re.M | re.S)


def write_patch(folder, i, key, body):
    target = OUT / folder / str(i)
    target.mkdir(parents=True, exist_ok=True)
    (target / (key + ".bin")).write_bytes(gzip.compress(body.encode(), compresslevel=6, mtime=0))

def build(root):
    data = {v: task_rows(Path(v+".json")) for v in ("v1","v2")}
    for i,t in enumerate(read(Path("v2.json"))):
        write_patch("reference", i, "patch", text_patch(t["patch"]))
    board = read(root/"leaderboard.json")
    assert board["dataset_version"] == "v2.0.1"
    configs = sorted(board["leaderboard"], key=lambda r: ORDER.index(r["slug"]))
    assert [c["slug"] for c in configs] == ORDER
    tasks = data["v2"]
    assert len(data["v1"]) == 170 and len(tasks) == 80
    solved = set()
    for k,c in enumerate(configs):
        passed_by_id = {t["id"]:0 for t in tasks}
        for n in range(1,4):
            folder = root/"runs"/c["slug"]/f"round{n}"
            scores = read(folder/"pass_rate.json")
            preds = read(folder/"preds.json")
            details = scores["details"]
            assert scores["dataset_version"] == board["dataset_version"]
            assert set(details) == set(preds) == set(passed_by_id)
            assert sum(r["passed"] for r in details.values()) == c["runs"][n-1]
            assert all(r["golden_passed"] for r in details.values())
            for language,stats in c["per_language"].items():
                ids = [t["id"] for t in tasks if t["lang"].lower()==language]
                assert len(ids)==stats["total"] and sum(details[i]["passed"] for i in ids)==stats["runs"][n-1]
            for i,t in enumerate(tasks):
                uid = t["id"]
                passed = int(details[uid]["passed"])
                passed_by_id[uid] += passed
                if passed:
                    solved.add(uid)
                doc = read(folder/"trajectories"/(uid+".traj.json"))
                info = doc["info"]
                seconds = duration(doc)
                patch = preds[uid]["model_patch"] or ""
                write_patch("patches", i, f"{k}-{n}", text_patch(patch))
                t["runs"].append([k,n,passed,seconds,info["model_stats"]["api_calls"],bool(patch)])
        assert sum(v>0 for v in passed_by_id.values()) == c["pass_at_3"]
        assert sum(v==3 for v in passed_by_id.values()) == c["pass_all_3"]
        print(c["slug"], "OK", flush=True)
    assert len(solved)==board["union_solved_all_configs"]
    assert all(len(task["runs"]) == len(configs)*3 for task in tasks)
    (OUT/"data.js").write_text("const tasks="+compact(data)+";\nconst configs="+compact(configs)+";")
    shutil.copyfile(root/"promax_v2_pareto_cost.png",OUT/"reference.png")

if __name__=="__main__":
    build(Path(sys.argv[1]))
