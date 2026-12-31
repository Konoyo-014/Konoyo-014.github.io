#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
REMOTE_URL="$(git -C "$REPO_ROOT" remote get-url origin)"
export GOOGLE_SCHOLAR_ID="${GOOGLE_SCHOLAR_ID:-32hFINYAAAAJ}"

cd "$SCRIPT_DIR"
python3 main.py

python3 -c '
import json
with open("results/gs_data.json", encoding="utf-8") as f:
    d = json.load(f)
citedby = d["citedby"]
papers = len(d["publications"])
assert citedby > 0, "Invalid citedby: %s" % citedby
assert papers > 0, "Empty publications"
print("Verified gs_data.json: citedby=%s, papers=%s" % (citedby, papers))
'

cd "$SCRIPT_DIR/results"
rm -rf .git
git init -b google-scholar-stats
git config --local user.name "Konoyo-014"
git config --local user.email "2000017809@stu.pku.edu.cn"
git add gs_data.json gs_data_shieldsio.json
git commit -m "Update Google Scholar citation stats"
git push "$REMOTE_URL" HEAD:refs/heads/google-scholar-stats --force
rm -rf .git
