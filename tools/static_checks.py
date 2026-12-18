#!/usr/bin/env python3
"""static_checks.py — checks 1 and 3 of the delivery checklist, done on the files.

1. Every topic row in TOPIC_MAP.md maps to an existing module page.
3. No citation lacks a page number for an attached source; no external citation
   lacks a URL.
Run from anywhere: python3 tools/static_checks.py
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEYS = ["RSV", "SRIL", "HTD", "REV", "GAUR", "RTLQ", "CH1", "LLM", "CNN", "GRAPH"]
fails = []


def read(p):
    with open(os.path.join(ROOT, p), encoding="utf-8") as f:
        return f.read()


# ---------------------------------------------------------------- check 1
tm = read("TOPIC_MAP.md")
mod_rows = [ln for ln in tm.splitlines() if re.match(r"^\| \d+ \|", ln)]
codes = set()
for ln in mod_rows:
    cells = [c.strip() for c in ln.strip().strip("|").split("|")]
    modcell = cells[-1]
    m = re.match(r"^(M\d\d) · ", modcell)
    if not m:
        fails.append(f"row without a module code: {ln[:80]}")
        continue
    codes.add(m.group(1))

# module table in the map, and the actual files
declared = dict(re.findall(r"^\| (M\d\d) \| .*? \| `(modules/[^`]+)` \|", tm, re.M))
for code, path in declared.items():
    if not os.path.exists(os.path.join(ROOT, path)):
        fails.append(f"TOPIC_MAP declares {code} -> {path}, which does not exist")

# every module code used in a row must be declared and exist
for c in sorted(codes):
    if c not in declared:
        fails.append(f"row uses undeclared module code {c}")

# and the reverse: every module page must be reachable from at least one row
for code, path in declared.items():
    if code not in codes:
        fails.append(f"module {code} ({path}) is not named by any topic row")

print(f"check 1: {len(mod_rows)} topic rows, {len(codes)} distinct module codes, "
      f"{len(declared)} module pages on disk -> "
      + ("PASS" if not fails else "FAIL"))

# ---------------------------------------------------------------- check 3
page_re = re.compile(r"\bp\.\d")
url_re = re.compile(r"https?://")
mod_files = sorted(f for f in os.listdir(os.path.join(ROOT, "modules")) if f.endswith(".html"))
cite_items = 0
for f in mod_files:
    s = read(os.path.join("modules", f))
    block = re.search(r'<div class="cites">(.*?)</div>', s, re.S)
    if not block:
        fails.append(f"{f}: no citation block")
        continue
    for li in re.findall(r"<li>(.*?)</li>", block.group(1), re.S):
        cite_items += 1
        text = re.sub(r"<[^>]+>", "", li)
        has_key = any(f"<b>{k}</b>" in li or text.strip().startswith(k) for k in KEYS)
        is_external = "External" in text[:20]
        if has_key and not page_re.search(text):
            fails.append(f"{f}: attached-source citation without a page number -> {text[:90]}")
        if is_external and not url_re.search(li):
            fails.append(f"{f}: external citation without a URL -> {text[:90]}")
        if not has_key and not is_external:
            # a prose note inside the citation list; it must still cite something
            if not (page_re.search(text) or url_re.search(li) or "Derivation" in text):
                fails.append(f"{f}: citation item with neither page nor URL -> {text[:90]}")

print(f"check 3: {cite_items} citation items across {len(mod_files)} modules -> "
      + ("PASS" if not fails else "FAIL"))

# ---------------------------------------------------------------- report
if fails:
    print("\nPROBLEMS:")
    for x in fails[:40]:
        print("  -", x)
    sys.exit(1)
print("\nSTATIC CHECKS PASS")
