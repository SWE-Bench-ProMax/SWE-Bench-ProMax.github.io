"""Generate public tool timelines from the private, extracted V2 archive."""
import json
import re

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
        if m.get("role") == "assistant" or isinstance(m.get("output"), list):
            for a in extra.get("actions") or []:
                label, files = action(a.get("command", ""))
                step = [label, files, None, None, None]
                steps.append(step)
                calls[a.get("tool_call_id")] = (step, ts)
        key = m.get("tool_call_id") or m.get("call_id")
        if (m.get("role") == "tool" or m.get("type") == "function_call_output") and key in calls:
            step, start = calls.pop(key)
            rc = extra.get("returncode")
            step[2] = rc if isinstance(rc, int) else None
            if ts and start:
                step[3] = max(0, round((ts-start)*1000))
            step[4] = len(extra.get("raw_output") or "")
    return steps


def transcript(doc):
    """Public conversation and execution log, without API envelopes or reasoning."""
    events = []
    calls, results = [], []
    for m in doc["messages"]:
        role = m.get("role")
        extra = m.get("extra") or {}
        if role in ("system", "user", "assistant") and m.get("content"):
            events.append([role, m["content"]])
        if isinstance(m.get("output"), list):
            for item in m["output"]:
                if item.get("type") == "message":
                    for part in item.get("content", []):
                        if part.get("text"):
                            events.append(["assistant", part["text"]])
        for action in extra.get("actions") or []:
            calls.append(action.get("tool_call_id"))
            events.append(["command", action.get("command", "")])
        if role == "tool" or m.get("type") == "function_call_output":
            results.append(m.get("tool_call_id") or m.get("call_id"))
            events.append(["output", extra.get("raw_output") or m.get("content") or m.get("output") or "", extra.get("returncode")])
    if calls != results or not all(calls):
        raise ValueError("Timeline requires one matching result per command in call order")
    return redact(events)


# Even test fixtures in public repositories can contain key-shaped strings.
CREDENTIAL = re.compile(
    r"gh[pousr]_[a-zA-Z0-9]{35,}|sk-[a-zA-Z0-9_-]{35,}|AKIA[A-Z0-9]{16}"
    r"|-----BEGIN [A-Z ]*PRIVATE KEY-----.*?(?:-----END [A-Z ]*PRIVATE KEY-----|\Z)"
    r"|Authorization: Bearer [\w.-]{30,}", re.S
)


def redact(events):
    for event in events:
        event[1] = CREDENTIAL.sub("[redacted]", event[1])
    return events
