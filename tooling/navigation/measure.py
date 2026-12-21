"""Optional release measurement. Requires local tiktoken and o200k_base data."""
import argparse
import json
import subprocess
from collections import defaultdict
from pathlib import Path
from statistics import median

import tiktoken

root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser()
parser.add_argument("--devforge", type=Path, help="Local DevForge checkout for policy overhead")
args = parser.parse_args()
encoding = tiktoken.get_encoding("o200k_base")


def tokens(path, intro=False):
    text = (root / path).read_text(encoding="utf8")
    if intro and str(path) == "README.md":
        text = text.split("## Try the gallery")[0]
    return len(encoding.encode_ordinary(text))


print("Encoding", encoding.name)
print("README introduction", tokens("README.md", True), "full", tokens("README.md"))
print("ROUTING.md", tokens("ROUTING.md"))
for folder in sorted((root / "navigation").iterdir()):
    sizes = [tokens(p) for p in folder.rglob("*.md")]
    print(folder.name, "files", len(sizes), "largest", max(sizes))

rows = json.loads(subprocess.check_output(
    ["node", "tooling/navigation/journeys.mjs"], cwd=root, encoding="utf8"
))
groups = defaultdict(list)
for row in rows:
    files = row["files"]
    groups[row["kind"]].append((
        len(files),
        sum(tokens(f, True) for f in files),
        sum(tokens(f) for f in files),
        sum(tokens(f) for f in row["licenses"]),
    ))
print("Journeys", len(rows))
print("kind, count, max reads, intro median/max, full median/max, separate notice median/max")
for kind, group in groups.items():
    reads, *costs = zip(*group)
    print(kind, len(group), max(reads), *(f"{median(x):g}/{max(x)}" for x in costs))
if args.devforge:
    dev = args.devforge.resolve()
    auto = dev / ".agent/skills/AutoForge"
    for path in (dev / "README.md", auto / "SKILL.md", auto / "ROUTING.md",
                 auto / "references/componentforge.md"):
        print("DevForge", path.relative_to(dev), tokens(path))
