#!/usr/bin/env python3
"""build.py — assemble the static site from src/ fragments into the repo root.

No framework, no bundler: the output is plain HTML, CSS, JS and SVG that can be
opened from the filesystem or served by GitHub Pages. Run:  python3 build.py
"""
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))      # tools/
OUT = os.path.dirname(HERE)                            # repository root
SRC = os.path.join(HERE, "src")                        # page fragments
ASSETS = os.path.join(OUT, "assets")

SITE = "IC Verification &amp; Security: a beginner's course"
SHORT = "IC Verification &amp; Security"

MODULES = [
    dict(id="m01", n="01", file="modules/m01-chips-gates-rtl.html", minutes=50,
         title="Chips, gates and the RTL idea",
         blurb="What a netlist, a flip-flop, a clock, RTL, a testbench and a scan chain actually are — "
               "the vocabulary every later module uses."),
    dict(id="m02", n="02", file="modules/m02-hls-pipeline.html", minutes=60,
         title="From C to silicon: the high-level synthesis pipeline",
         blurb="Scheduling, allocation and binding: how a C program becomes a datapath plus a controller, "
               "and why registers end up shared."),
    dict(id="m03", n="03", file="modules/m03-boolean-sat-smt.html", minutes=75,
         title="Boolean algebra, CNF, SAT, SMT and BDDs",
         blurb="The mathematics under every tool in this field: clauses, Tseitin encoding, DPLL, "
               "what an SMT solver adds, and binary decision diagrams."),
    dict(id="m04", n="04", file="modules/m04-fsmd-equivalence.html", minutes=70,
         title="Proving a synthesis step correct: FSMD equivalence",
         blurb="The register-sharing verification paper, rebuilt from the definition of a computation "
               "to a finite path cover and a cut-point proof."),
    dict(id="m05", n="05", file="modules/m05-reverse-engineering.html", minutes=55,
         title="Reverse engineering RTL back to C",
         blurb="RTL-C, SD-C, and how Daikon's likely invariants recover which register held which variable."),
    dict(id="m06", n="06", file="modules/m06-threat-landscape.html", minutes=50,
         title="The hardware-security threat landscape",
         blurb="Piracy, overproduction, reverse engineering, Trojans, counterfeits, side channels — and the "
               "countermeasure families that answer each one."),
    dict(id="m07", n="07", file="modules/m07-rtl-locking-smt.html", minutes=65,
         title="RTL locking and the SMT/DIP attack",
         blurb="TAO's three kinds of lock, the distinguishing-input-pattern algorithm, and what a solver "
               "actually has to prove."),
    dict(id="m08", n="08", file="modules/m08-genetic-attack.html", minutes=55,
         title="Search-based attacks: the genetic algorithm",
         blurb="Fitness, elitism, mutation, convergence — and why a search attack can beat a solver on the "
               "cases where the solver times out."),
    dict(id="m09", n="09", file="modules/m09-scan-taint-tvla.html", minutes=70,
         title="Scan chains, taint analysis, bubble pushing and TVLA",
         blurb="How a test structure becomes a side channel, how taint analysis finds the leaky registers, "
               "and how a t-statistic decides whether the fix worked."),
    dict(id="m10", n="10", file="modules/m10-trojan-ml-detection.html", minutes=60,
         title="Hardware Trojans in HLS and machine-learning detection",
         blurb="Six HLS Trojan classes, 21 hand-written RTL features, a decision tree, and the Gini and "
               "cross-validation arithmetic behind its 0.95 accuracy."),
    dict(id="m11", n="11", file="modules/m11-cnn-watermarking.html", minutes=75,
         title="Convolutional networks and CNN-IP watermarking",
         blurb="Convolution, leaky ReLU, pooling, backpropagation — then probability of coincidence and "
               "tamper tolerance for a watermarked convolution IP."),
    dict(id="m12", n="12", file="modules/m12-graphsage.html", minutes=70,
         title="Graphs, message passing and GraphSAGE",
         blurb="Nodes, edges, adjacency, the mean/pooling/LSTM aggregators, the negative-sampling loss, "
               "and the theorem that says what the model can represent."),
    dict(id="m13", n="13", file="modules/m13-llm-hardware.html", minutes=60,
         title="Language models in hardware security and verification",
         blurb="Tokens, attention, prompting, pass@k, assertion generation, agentic flows — and the "
               "survey's own list of what is still unsolved."),
    dict(id="m14", n="14", file="modules/m14-open-problems.html", minutes=45,
         title="Open problems and how to read a paper here",
         blurb="Every limitation the ten sources state, turned into a question you could defend — plus the "
               "reading order and the questions to ask of any new paper."),
]

TOTAL = sum(m["minutes"] for m in MODULES)
HOURS = f"{TOTAL // 60} h {TOTAL % 60:02d} min"

PAGE_HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<link rel="stylesheet" href="{prefix}assets/css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="masthead">
  <a class="brand" href="{prefix}index.html">IC Verify <span>&amp;</span> Secure</a>
  <nav aria-label="Site">
    <a href="{prefix}index.html"{home_current}>Home</a>
    <a href="{prefix}index.html#modules"{mods_current}>Modules</a>
    <a href="{prefix}glossary.html"{gl_current}>Glossary</a>
    <a href="{prefix}sources.html"{so_current}>Sources</a>
    <a href="{prefix}reading-order.html"{ro_current}>Reading order</a>
  </nav>
</header>
"""

PAGE_TAIL = """</main>
</div>
<footer class="site">
  <p>{footer}</p>
</footer>
<script src="{prefix}assets/js/stepper.js"></script>
<script src="{prefix}assets/js/widgets.js"></script>
<script src="{prefix}assets/js/quiz.js"></script>
{extra_scripts}
</body>
</html>
"""


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)


def sections(body):
    """(id, heading text) for every <h2 id=...> in a fragment."""
    out = []
    for m in re.finditer(r'<h2 id="([^"]+)"[^>]*>(.*?)</h2>', body, re.S):
        txt = re.sub(r"<[^>]+>", "", m.group(2)).strip()
        out.append((m.group(1), txt))
    return out


def page(title, desc, prefix, body, current=None, toc=None, extra_scripts="", footer=None):
    cur = dict(home_current="", mods_current="", gl_current="", so_current="", ro_current="")
    if current in cur:
        cur[current] = ' aria-current="page"'
    head = PAGE_HEAD.format(title=title, desc=desc, prefix=prefix, **cur)
    if toc:
        items = "\n".join(
            f'      <li><a href="#{i}">{t}</a></li>' for i, t in toc
        )
        toc_html = ('<nav class="toc" aria-label="On this page">\n'
                    '  <h2>On this page</h2>\n  <ol>\n' + items + "\n  </ol>\n</nav>\n")
    else:
        toc_html = ""
    foot = footer or (
        f'<p>{SITE}. Built as a self-contained static site: no tracking, no server, no build step needed to read it. '
        f'Course text and diagrams: original. Quotations are paraphrased and cited to page. '
        f'<a href="{prefix}sources.html">All sources</a>.</p>'
    )
    tail = PAGE_TAIL.format(prefix=prefix, footer=foot, extra_scripts=extra_scripts)
    return head + '<div class="wrap">\n' + toc_html + "<main id=\"main\">\n" + body + "\n" + tail


def pager(prev, nxt):
    a = ""
    if prev:
        a += f'<a class="prev" href="{prev["href"]}"><span>Previous</span>← {prev["label"]}</a>'
    if nxt:
        a += f'<a class="next" href="{nxt["href"]}"><span>Next</span>{nxt["label"]} →</a>'
    return f'<nav class="pager" aria-label="Module navigation">\n{a}\n</nav>\n'


def build():
    # --- static diagrams -----------------------------------------------------
    import diagrams
    for name, fn in diagrams.DIAGRAMS.items():
        write(os.path.join(ASSETS, "img", name), fn())

    # --- module pages -------------------------------------------------------
    order = []
    for m in MODULES:
        order.append(dict(href=m["file"].split("/")[-1] if False else m["file"], label=f'M{m["n"]} {m["title"]}'))
    # hrefs inside modules/ are relative to modules/, so recompute for pager use
    for i, m in enumerate(MODULES):
        frag = read(os.path.join(SRC, m["id"] + ".html"))
        toc = sections(frag)
        prev = None
        nxt = None
        if i > 0:
            prev = dict(href=MODULES[i - 1]["file"].split("/")[-1], label=f'M{MODULES[i-1]["n"]} {MODULES[i-1]["title"]}')
        else:
            prev = dict(href="../index.html", label="Course home")
        if i < len(MODULES) - 1:
            nxt = dict(href=MODULES[i + 1]["file"].split("/")[-1], label=f'M{MODULES[i+1]["n"]} {MODULES[i+1]["title"]}')
        else:
            nxt = dict(href="../glossary.html", label="Glossary")
        body = frag + pager(prev, nxt)
        html = page(
            title=f'M{m["n"]} · {m["title"]} — IC Verify &amp; Secure',
            desc=m["blurb"],
            prefix="../",
            body=body,
            current="mods_current",
            toc=toc,
            extra_scripts=f'<script src="../assets/quiz/{m["id"]}.js"></script>\n'
                          f'<script>window.addEventListener("DOMContentLoaded",function(){{'
                          f'if(window.SiteQuiz)window.SiteQuiz.init();}});</script>',
        )
        write(os.path.join(OUT, m["file"]), html)

    # --- flat pages ---------------------------------------------------------
    flat = [
        ("index", "index.html", "home_current", ""),
        ("glossary", "glossary.html", "gl_current", ""),
        ("sources", "sources.html", "so_current", ""),
        ("reading-order", "reading-order.html", "ro_current", ""),
    ]
    for src_name, out_name, current, _ in flat:
        frag = read(os.path.join(SRC, src_name + ".html"))
        title = re.search(r"<title>(.*?)</title>", frag, re.S)
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", frag, re.S)
        t = title.group(1) if title else (h1.group(1) if h1 else SHORT)
        frag = re.sub(r"<title>.*?</title>\s*", "", frag, flags=re.S)
        toc = sections(frag)
        html = page(title=f"{t} — IC Verify &amp; Secure",
                    desc=(h1.group(1) if h1 else SHORT),
                    prefix="", body=frag, current=current, toc=toc)
        write(os.path.join(OUT, out_name), html)

    # --- .nojekyll so GitHub Pages serves every file verbatim ---------------
    write(os.path.join(OUT, ".nojekyll"), "")

    print(f"built {len(MODULES)} module pages + 4 flat pages; total study time {TOTAL} min ({HOURS})")


if __name__ == "__main__":
    build()
