# IC Verify & Secure — a beginner's course in IC verification and hardware security

A self-contained static website that teaches every topic in ten source documents, in one ordered curriculum, to someone with **no electronics background**. It assumes school mathematics, Python and basic machine learning, and nothing else.

**Published site:** https://niranjan5638.github.io/MTechResearch/

---

## What this is

Ten papers from the advisor's syllabus — register-sharing verification, RTL locking and two attacks on it, scan-chain leakage, ML-based Trojan detection, reverse engineering of HLS output, an LLM survey, a CNN-IP watermarking paper, and GraphSAGE — turned into **fourteen modules** ordered by concept and prerequisite, not by paper. Every module has:

- learning objectives, and its own study time stated at the top;
- a beginner-level explanation that defines each term before using it;
- at least one diagram, and at least one interactive element (a step-through diagram or a working widget);
- the mathematics derived from scratch, with at least one hand-worked numerical example;
- an instant-feedback quiz of 5–7 questions, with an explanation for **every** answer;
- a citation list with a page number for every claim, and a URL for every external source.

Where a source is wrong, outdated or misleading, the module keeps the paper's claim visible, marks it, and gives the corrected statement with an external citation. All nine such items are listed in `SOURCES.md` §3 and on the site's [sources page](sources.html).

## The fourteen modules

| # | Module | Study time | File |
| --- | --- | --- | --- |
| 01 | Chips, gates and the RTL idea | 50 min | `modules/m01-chips-gates-rtl.html` |
| 02 | From C to silicon: the HLS pipeline | 60 min | `modules/m02-hls-pipeline.html` |
| 03 | Boolean algebra, CNF, SAT, SMT and BDDs | 75 min | `modules/m03-boolean-sat-smt.html` |
| 04 | Proving a synthesis step correct: FSMD equivalence | 70 min | `modules/m04-fsmd-equivalence.html` |
| 05 | Reverse engineering RTL back to C | 55 min | `modules/m05-reverse-engineering.html` |
| 06 | The hardware-security threat landscape | 50 min | `modules/m06-threat-landscape.html` |
| 07 | RTL locking and the SMT/DIP attack | 65 min | `modules/m07-rtl-locking-smt.html` |
| 08 | Search-based attacks: the genetic algorithm | 55 min | `modules/m08-genetic-attack.html` |
| 09 | Scan chains, taint analysis, bubble pushing and TVLA | 70 min | `modules/m09-scan-taint-tvla.html` |
| 10 | Hardware Trojans in HLS and machine-learning detection | 60 min | `modules/m10-trojan-ml-detection.html` |
| 11 | Convolutional networks and CNN-IP watermarking | 75 min | `modules/m11-cnn-watermarking.html` |
| 12 | Graphs, message passing and GraphSAGE | 70 min | `modules/m12-graphsage.html` |
| 13 | Language models in hardware security and verification | 60 min | `modules/m13-llm-hardware.html` |
| 14 | Open problems and how to read a paper here | 45 min | `modules/m14-open-problems.html` |

**Total study time: 14 h 20 min (860 minutes).** Each module is designed to be completed in one sitting; the times range from 45 to 75 minutes.

## Page structure

```
index.html              landing page: curriculum map, module list with study times, how to use the site
modules/m01..m14.html   one page per module, with its own table of contents and prev/next navigation
glossary.html           every technical term, with the module that introduces it
sources.html            the ten attached documents with page ranges, every external source with a URL,
                        and the full list of contested/incorrect/unverified claims
reading-order.html      the order to read the ten original files in, one paragraph per file
assets/css/style.css    the single stylesheet
assets/js/stepper.js    step-through diagram engine (buttons, arrow keys, touch)
assets/js/widgets.js    twelve interactive teaching widgets
assets/js/quiz.js       quiz engine: instant feedback, explanation for every answer
assets/quiz/m01..m14.js the question data, one file per module
assets/img/*.svg        fourteen static diagrams, each with a <title> and <desc>
TOPIC_MAP.md            the topic inventory: 135 rows, each with source file, page, claim and covering module
SOURCES.md              every source used, with page ranges and URLs, plus the contested-claims register
tools/                  the generator and the test scripts (not needed to read the site)
```

## How to view it locally

No build step, no server, no dependencies. Two options:

**1. Just open it.** Double-click `index.html`, or:

```bash
xdg-open index.html      # Linux
open index.html          # macOS
start index.html         # Windows
```

Everything works from `file://`, including the quizzes and widgets, because the question data is loaded as a script rather than fetched.

**2. Serve it** (closer to how GitHub Pages serves it):

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## How to regenerate or re-check it

Only needed if you edit the sources of the pages in `tools/src/`.

```bash
python3 tools/build.py            # rebuild all 18 pages from tools/src/*.html
python3 tools/make_topic_map.py   # regenerate TOPIC_MAP.md
node tools/check.mjs              # console errors, missing files, horizontal overflow at 360/1440 px
node tools/interact.mjs           # build every widget and stepper, click through, answer a quiz question
```

`check.mjs` and `interact.mjs` need `puppeteer-core` and a Chromium binary (`CHROME=/path/to/chromium node tools/check.mjs`). The site itself needs neither.

## Design and engineering constraints, and how they are met

| Constraint | How |
| --- | --- |
| Static files only, no server-side code, no build step to view | Plain HTML/CSS/JS; `index.html` opens from the filesystem |
| No tracking or analytics | No third-party requests of any kind after load |
| Responsive down to 360 px | Fluid layout, `max-width` containers, tables in scrollable wrappers; verified at 360 px and 1440 px with no page-level horizontal scroll |
| Readable without relying on colour alone | Verdicts are words ("Correct." / "Not quite — the correct answer is B."), not just green/red; diagrams label every element in text |
| Alt text on every diagram | `<img alt="…">` on all fourteen static SVGs, plus `<title>`/`<desc>` inside each SVG; inline interactive SVGs carry `role="img"` and `aria-label` |
| Table of contents and prev/next on every module | Sidebar "On this page" built from the module's `h2` ids, plus a pager at the foot |
| Keyboard and touch | Every control is a native button, radio, checkbox, slider or select; steppers respond to ← → Home End; visible focus rings |
| English only | — |

## Accessibility notes

- Skip link to `#main`; a single `h1` per page; heading levels in order.
- Quiz feedback is announced through `role="status"`; the score line is `aria-live="polite"`.
- Steppers are `role="group"` with `tabindex="0"` and arrow-key support; the step counter is `aria-live="polite"`.
- `prefers-reduced-motion` disables all transitions.
- Print stylesheet hides navigation, sidebars and controls.

## What is original and what is quoted

All prose, diagrams, worked examples and quiz questions are original to this site. Quotations from the sources are at most a sentence and are cited to page. Long passages are paraphrased. Every derivation is worked from definitions stated in the text, and `SOURCES.md` §5 lists every piece of arithmetic that is this site's own rather than a source's result.

## Licence and reuse

Course text and diagrams: original, free to reuse for study with attribution. The ten source documents remain the property of their authors and publishers; nothing here substitutes for reading them — see `reading-order.html` for the order to read them in.
