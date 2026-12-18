"""diagrams.py — the fourteen static SVG diagrams, one per module.

Every diagram is generated as a standalone .svg file with a <title> and a
<desc> (screen-reader text) so the page can carry an <img alt="..."> and the
file itself is self-describing. Plain shapes, no external references, no
scripts: they render identically offline and in print.
"""

INK = "#131a22"
MUTED = "#5c6b7a"
LINE = "#d3dbe3"
ACCENT = "#0b5fa5"
SOFT = "#e6f0f9"
GOOD = "#1c6b3a"
GOODS = "#e6f4ea"
BAD = "#9b2020"
BADS = "#fbe9e9"
WARN = "#8a5300"
WARNS = "#fdf1dc"
PURP = "#6b3fa0"
PURPS = "#f3eefb"

FONT = 'font-family="system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif"'
MONO = 'font-family="ui-monospace, DejaVu Sans Mono, Menlo, monospace"'


def svg(w, h, title, desc, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'width="{w}" height="{h}" role="img" aria-labelledby="t d" '
        f'preserveAspectRatio="xMidYMid meet">\n'
        f'<title id="t">{title}</title>\n<desc id="d">{desc}</desc>\n'
        f'<rect x="0" y="0" width="{w}" height="{h}" fill="#ffffff"/>\n'
        f"{body}\n</svg>\n"
    )


def box(x, y, w, h, lines, fill="#ffffff", stroke=ACCENT, tcol=INK, size=14, rx=8, bold_first=True):
    out = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>']
    n = len(lines)
    lh = size + 4
    y0 = y + h / 2 - (n - 1) * lh / 2 + size / 3
    for i, ln in enumerate(lines):
        weight = "700" if (i == 0 and bold_first) else "400"
        out.append(
            f'<text x="{x + w / 2}" y="{y0 + i * lh:.1f}" text-anchor="middle" {FONT} '
            f'font-size="{size if i == 0 else size - 2}" font-weight="{weight}" fill="{tcol}">{ln}</text>'
        )
    return "\n".join(out)


def label(x, y, txt, size=13, col=MUTED, anchor="middle", weight="400", mono=False):
    fam = MONO if mono else FONT
    return (f'<text x="{x}" y="{y}" text-anchor="{anchor}" {fam} font-size="{size}" '
            f'font-weight="{weight}" fill="{col}">{txt}</text>')


def arrow(x1, y1, x2, y2, col=ACCENT, dash=None, both=False):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    m = ' marker-start="url(#ah)"' if both else ""
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="2"{d} '
            f'marker-end="url(#ah)"{m}/>')


DEFS = (
    '<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
    'orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>\n'
    '<style>line{marker-end:url(#ah)}</style>\n'
)


# ---------------------------------------------------------------- m01: gates
def m01():
    b = [DEFS]
    b.append(label(20, 24, "A combinational netlist: inputs a, b, c → gates → output y", 14, INK, "start", "700"))
    b.append(label(30, 90, "a", 16, INK, "middle", "700", True))
    b.append(label(30, 140, "b", 16, INK, "middle", "700", True))
    b.append(label(30, 240, "c", 16, INK, "middle", "700", True))
    b.append(box(90, 70, 110, 60, ["AND g1"], SOFT))
    b.append(box(90, 210, 110, 60, ["NOT g3"], SOFT))
    b.append(box(280, 130, 110, 70, ["OR g2"], SOFT))
    b.append(box(470, 130, 150, 70, ["register", "y  (clocked)"], GOODS, GOOD))
    b.append(arrow(40, 100, 90, 100))
    b.append(arrow(40, 140, 90, 120))
    b.append(arrow(40, 240, 90, 240))
    b.append(arrow(200, 100, 280, 150))
    b.append(arrow(200, 240, 280, 180))
    b.append(arrow(390, 165, 470, 165))
    b.append(label(560, 90, "combinational", 12, MUTED))
    b.append(label(560, 106, "part: no memory,", 12, MUTED))
    b.append(label(560, 122, "output depends only", 12, MUTED))
    b.append(label(560, 138, "on the inputs", 12, MUTED))
    b.append(label(560, 240, "the flip-flop adds", 12, MUTED))
    b.append(label(560, 256, "memory and a clock", 12, MUTED))
    b.append(label(360, 300, "y = (a AND b) OR (NOT c), sampled once per clock edge", 12, MUTED))
    return svg(720, 320, "Combinational netlist feeding a clocked register",
               "Inputs a, b, c enter an AND gate, a NOT gate and an OR gate. The OR gate drives a "
               "clocked register that holds the output y.", "\n".join(b))


# ------------------------------------------------------------- m02: HLS flow
def m02():
    b = [DEFS]
    b.append(label(20, 24, "The high-level synthesis flow, and where each paper intervenes", 14, INK, "start", "700"))
    steps = [("C / C++\nspecification", 0), ("Data-flow\ngraph (DFG)", 1), ("Scheduling\n→ control steps", 2),
             ("Allocation +\nbinding", 3), ("Datapath +\ncontroller (RTL)", 4)]
    for name, i in steps:
        lines = name.split("\n")
        b.append(box(20 + i * 138, 90, 118, 64, lines, SOFT if i < 4 else GOODS, ACCENT if i < 4 else GOOD))
        if i < 4:
            b.append(arrow(138 + i * 138, 122, 158 + i * 138, 122))
    notes = [("lock here:\nTAO (m07)", 2), ("verify register\nsharing (m04)", 3),
             ("insert watermark\n(m06, m11)", 3), ("reverse-engineer\nback to C (m05)", 4)]
    for txt, i in notes:
        lines = txt.split("\n")
        y = 190
        b.append(f'<rect x="{24 + i * 138}" y="{y}" width="110" height="46" rx="6" fill="{PURPS}" stroke="{PURP}" stroke-width="1.2"/>')
        b.append(label(79 + i * 138, y + 20, lines[0], 11, PURP))
        b.append(label(79 + i * 138, y + 34, lines[1], 11, PURP))
        b.append(arrow(79 + i * 138, 154, 79 + i * 138, 190, PURP, "4 3"))
    b.append(label(360, 275, "Every later module in this course sits on one of these five boxes.", 12, MUTED))
    b.append(label(360, 295, "That is why the modules are ordered this way.", 12, MUTED))
    return svg(720, 320, "High-level synthesis flow with the five stages",
               "Five boxes left to right: C specification, data-flow graph, scheduling, allocation and binding, "
               "datapath and controller. Dashed callouts show where locking, register-sharing verification, "
               "watermarking and reverse engineering apply.", "\n".join(b))


# -------------------------------------------------------------- m03: Tseitin
def m03():
    b = [DEFS]
    b.append(label(20, 24, "Tseitin encoding of one AND gate: one new variable, three clauses", 14, INK, "start", "700"))
    b.append(box(60, 80, 120, 56, ["AND"], SOFT))
    b.append(label(20, 100, "a", 16, INK, "middle", "700", True))
    b.append(label(20, 130, "b", 16, INK, "middle", "700", True))
    b.append(arrow(32, 96, 60, 100))
    b.append(arrow(32, 126, 60, 116))
    b.append(arrow(180, 108, 230, 108))
    b.append(label(250, 113, "t  (new variable)", 14, INK, "start", "700", True))
    b.append(f'<rect x="230" y="150" width="470" height="120" rx="8" fill="{SOFTS if False else "#fdf9f0"}" stroke="{LINE}"/>')
    b.append(label(250, 176, "t ↔ (a ∧ b)  becomes three clauses over a, b, t:", 13, INK, "start", "700"))
    b.append(label(250, 202, "(¬t ∨ a)      (¬t ∨ b)      (t ∨ ¬a ∨ ¬b)", 14, INK, "start", "400", True))
    b.append(label(250, 232, "Conjunction of the three ⇔  t is true exactly when a and b are both true.", 12, MUTED, "start"))
    b.append(label(250, 252, "Cost: linear in the number of gates — no exponential blow-up.", 12, MUTED, "start"))
    b.append(label(60, 300, "A whole netlist becomes an AND of such clause groups: a CNF formula whose", 12, MUTED, "start"))
    b.append(label(60, 316, "satisfying assignments are exactly the valid input/output combinations.", 12, MUTED, "start"))
    return svg(720, 330, "Tseitin encoding of an AND gate",
               "Inputs a and b feed an AND gate whose output is a new variable t. Below, the three clauses "
               "not-t or a, not-t or b, and t or not-a or not-b encode that t equals a and b.", "\n".join(b))


# ---------------------------------------------------------------- m04: FSMD
def m04():
    b = [DEFS]
    b.append(label(20, 24, "Two FSMDs of the diffeq example: same behaviour, different registers", 14, INK, "start", "700"))
    b.append(label(180, 60, "M1 — before allocation and binding", 13, INK, "middle", "700"))
    b.append(label(540, 60, "M2 — after allocation and binding", 13, INK, "middle", "700"))
    for i, (s, lab) in enumerate([("q0", "x1:=In; y:=0"), ("q1", "y1:=y+x1"), ("q2", "x:=y1/2"), ("q3", "y:=y1+x")]):
        y = 90 + i * 58
        b.append(box(100, y, 160, 44, [s + ":  " + lab], SOFT, ACCENT, INK, 12))
    for i in range(3):
        b.append(arrow(180, 134 + i * 58, 180, 148 + i * 58))
    b.append(arrow(180, 308, 180, 92, ACCENT, "5 4"))
    for i, (s, lab) in enumerate([("q0", "R1:=In; R2:=0"), ("q1", "R3:=R2+R1"), ("q2", "R1:=R3/2"), ("q3", "R2:=R3+R1")]):
        y = 90 + i * 58
        b.append(box(460, y, 170, 44, [s + ":  " + lab], GOODS, GOOD, INK, 12))
    for i in range(3):
        b.append(arrow(545, 134 + i * 58, 545, 148 + i * 58))
    b.append(arrow(545, 308, 545, 92, GOOD, "5 4"))
    b.append(label(380, 200, "f_rb", 13, PURP, "middle", "700"))
    b.append(label(380, 218, "x1→R1, y→R2,", 11, PURP))
    b.append(label(380, 232, "y1→R3, x→R1", 11, PURP))
    b.append(arrow(280, 200, 440, 200, PURP, "4 3", both=True))
    b.append(label(360, 300, "Equivalence to be proved: every computation of M1 has a matching computation of M2,", 12, MUTED))
    b.append(label(360, 316, "where register contents correspond through f_rb at every step.", 12, MUTED))
    return svg(720, 330, "Two finite state machines with datapaths for the diffeq example",
               "Left: machine M1 whose states assign to variables x1, y, y1, x. Right: machine M2 whose "
               "states assign to registers R1, R2, R3. A double arrow labelled f-rb maps variables to registers.",
               "\n".join(b))


# ------------------------------------------------------------- m05: RTL-C/SD-C
def m05():
    b = [DEFS]
    b.append(label(20, 24, "Reverse engineering the register-to-variable mapping", 14, INK, "start", "700"))
    b.append(box(30, 70, 180, 90, ["Verilog RTL", "from Vivado HLS"], SOFT))
    b.append(arrow(210, 100, 260, 100))
    b.append(box(260, 70, 180, 90, ["RTL-C", "behaviour in terms", "of registers"], "#ffffff"))
    b.append(box(30, 200, 180, 90, ["Scheduled C", "(SD-C)", "in terms of", "variables"], "#ffffff"))
    b.append(box(480, 130, 200, 110, ["Daikon", "combined program", "→ likely invariants", "reg == var"], PURPS, PURP))
    b.append(arrow(440, 115, 480, 165, PURP, "4 3"))
    b.append(arrow(210, 235, 480, 205, PURP, "4 3"))
    b.append(arrow(580, 240, 580, 285))
    b.append(box(470, 285, 220, 60, ["C code equivalent", "to the RTL"], GOODS, GOOD))
    b.append(label(360, 110, "abstract", 11, MUTED))
    b.append(label(360, 240, "decode schedule", 11, MUTED))
    b.append(label(150, 300, "The hard part: one register can hold many variables over time,", 12, MUTED, "start"))
    b.append(label(150, 316, "and one variable can move between registers.", 12, MUTED, "start"))
    return svg(720, 340, "Reverse engineering flow from RTL back to C",
               "Verilog RTL is abstracted into RTL-C in terms of registers, and the scheduled C code SD-C is "
               "decoded from the schedule. Both are combined state by state and given to Daikon, which reports "
               "invariants equating registers with variables; the RTL-C is then rewritten as C.", "\n".join(b))


# --------------------------------------------------------------- m06: threat matrix
def m06():
    b = [DEFS]
    b.append(label(20, 24, "Threats on the left, countermeasures on the right", 14, INK, "start", "700"))
    th = ["IP piracy", "Overproduction", "Reverse engineering", "Hardware Trojan", "Counterfeit IP", "Scan side channel"]
    cm = ["Watermark / fingerprint", "Logic locking (key)", "Obfuscation (structural,\nfunctional)", "Trojan detection (ML,\nside channel)", "Biometric signature", "Taint analysis +\nbubble pushing"]
    for i, t in enumerate(th):
        y = 60 + i * 42
        b.append(box(30, y, 220, 34, [t], BADS, BAD, INK, 12))
        b.append(arrow(250, y + 17, 320, y + 17, MUTED))
        lines = cm[i].split("\n")
        b.append(box(320, y, 300, 34, lines, GOODS, GOOD, INK, 11))
    b.append(label(620, 120, "m01–m03 build", 11, MUTED, "middle"))
    b.append(label(620, 136, "the background;", 11, MUTED, "middle"))
    b.append(label(620, 152, "m06–m13 are", 11, MUTED, "middle"))
    b.append(label(620, 168, "one box each", 11, MUTED, "middle"))
    b.append(label(360, 330, "An arrow means “this countermeasure is aimed at this threat” — not that it defeats it completely.", 12, MUTED))
    return svg(720, 345, "Threat to countermeasure matrix",
               "Six red boxes on the left list threats: IP piracy, overproduction, reverse engineering, hardware "
               "Trojan, counterfeit IP, scan side channel. Six green boxes on the right list countermeasures: "
               "watermark, logic locking, obfuscation, Trojan detection, biometric signature, bubble pushing.",
               "\n".join(b))


# ------------------------------------------------------------------ m07: TAO
def m07():
    b = [DEFS]
    b.append(label(20, 24, "Three things TAO locks, and the DIP loop that unlocks them", 14, INK, "start", "700"))
    b.append(box(30, 60, 200, 80, ["constant locking", "c → c ⊕ k_i"], SOFT))
    b.append(box(30, 160, 200, 80, ["branch locking", "(c_p ⊕ k_j) == 1"], SOFT))
    b.append(box(30, 260, 200, 60, ["datapath locking", "decoy MUX per key bit"], SOFT))
    b.append(arrow(230, 100, 300, 150))
    b.append(arrow(230, 200, 300, 190))
    b.append(arrow(230, 290, 300, 230))
    b.append(box(300, 140, 150, 100, ["locked", "RTL", "+ key K"], GOODS, GOOD))
    b.append(arrow(450, 190, 510, 190))
    b.append(box(510, 120, 180, 140, ["SMT formula", "P(I, O, K₁) ∧", "P(I, O, K₂) ∧", "Y₁ ≠ Y₂", "→ a DIP"], PURPS, PURP, INK, 12))
    b.append(arrow(600, 260, 600, 300, PURP))
    b.append(box(500, 300, 200, 50, ["query the real chip", "eliminate keys"], WARNS, WARN, INK, 12))
    b.append(arrow(500, 320, 460, 260, WARN, "4 3"))
    b.append(label(380, 60, "key K is what the attacker wants", 12, MUTED))
    return svg(720, 365, "TAO locking and the DIP attack loop",
               "Three locked elements on the left (constants, branches, datapath multiplexers) produce a locked "
               "RTL with key K. An SMT formula over two key copies and a difference constraint yields a "
               "distinguishing input pattern, whose real output eliminates candidate keys, looping back.", "\n".join(b))


# ------------------------------------------------------------------- m08: GA
def m08():
    b = [DEFS]
    b.append(label(20, 24, "One generation of the genetic-algorithm attack", 14, INK, "start", "700"))
    boxes = [("population of\ncandidate keys", 40, 90, SOFT),
             ("fitness = 1 / error\n(RMSE vs real outputs)", 220, 90, SOFT),
             ("elitism: keep the\nfittest individuals", 400, 90, SOFT),
             ("mutation: flip bits\non fitter parents", 40, 230, SOFT),
             ("new population\n(next generation)", 400, 230, GOODS)]
    for txt, x, y, fill in boxes:
        lines = txt.split("\n")
        stroke = GOOD if fill == GOODS else ACCENT
        b.append(box(x, y, 190, 60, lines, fill, stroke, INK, 12))
    b.append(arrow(230, 120, 220, 120))
    b.append(arrow(410, 120, 400, 120))
    b.append(arrow(495, 150, 495, 230))
    b.append(arrow(400, 260, 230, 260))
    b.append(arrow(40, 230, 40, 150))
    b.append(label(135, 215, "loop until error = 0", 12, PURP, "middle", "700"))
    b.append(arrow(40, 205, 230, 150, PURP, "5 4"))
    b.append(label(360, 320, "GAUR runs this loop on a population of 500 keys and unlocks most TAO test cases in seconds.", 12, MUTED))
    return svg(720, 335, "One generation of a genetic algorithm",
               "A population of candidate keys is scored by an inverse-error fitness, the fittest survive "
               "unchanged, mutated copies of fitter parents form the next population, and the loop repeats "
               "until the error is zero.", "\n".join(b))


# ----------------------------------------------------------------- m09: scan
def m09():
    b = [DEFS]
    b.append(label(20, 24, "A scan chain reads registers out; bubble pushing corrupts what it reads", 14, INK, "start", "700"))
    b.append(box(40, 90, 90, 60, ["FF1"], SOFT))
    b.append(box(170, 90, 90, 60, ["FF2"], SOFT))
    b.append(box(300, 90, 90, 60, ["FF3"], SOFT))
    b.append(arrow(130, 120, 170, 120))
    b.append(arrow(260, 120, 300, 120))
    b.append(label(20, 80, "scan-in", 11, MUTED, "start"))
    b.append(label(410, 120, "scan-out", 11, MUTED, "start"))
    b.append(arrow(390, 120, 420, 120, BAD))
    b.append(label(560, 90, "test mode: any", 11, MUTED))
    b.append(label(560, 106, "secret inside a", 11, MUTED))
    b.append(label(560, 122, "flip-flop is", 11, MUTED))
    b.append(label(560, 138, "shifted out", 11, MUTED))
    b.append(box(40, 210, 350, 70, ["sensitive register  +  even number of inverters", "pushed through adders, muxes, multipliers"], GOODS, GOOD, INK, 12))
    b.append(arrow(215, 150, 215, 210, GOOD))
    b.append(box(430, 205, 260, 80, ["stored value is corrupted", "output unchanged", "TVLA |t| ≤ 4.5"], PURPS, PURP, INK, 12))
    b.append(arrow(390, 245, 430, 245, PURP))
    b.append(label(360, 320, "An even number of NOT gates is invisible to logic — but it changes the bits the scan chain shifts out.", 12, MUTED))
    return svg(720, 335, "Scan chain and bubble pushing",
               "Three flip-flops in a chain from scan-in to scan-out. The third register also feeds a "
               "combinational block with an even number of inverters, so the stored value is corrupted while "
               "the output is unchanged.", "\n".join(b))


# ------------------------------------------------------------------- m10: tree
def m10():
    b = [DEFS]
    b.append(label(20, 24, "The detector as a tree: 21 RTL features → one label", 14, INK, "start", "700"))
    b.append(box(250, 60, 200, 50, ["21 features from RTL"], SOFT))
    b.append(arrow(350, 110, 350, 140))
    b.append(box(270, 140, 160, 46, ["comparator exists?"], "#ffffff", ACCENT, INK, 12))
    b.append(arrow(300, 186, 200, 220))
    b.append(arrow(400, 186, 500, 220))
    b.append(label(200, 210, "yes", 12, MUTED))
    b.append(label(500, 210, "no", 12, MUTED))
    b.append(box(90, 220, 220, 50, ["mux output feeds", "another mux?"], "#ffffff", ACCENT, INK, 11))
    b.append(box(400, 220, 200, 50, ["up-counter present?"], "#ffffff", ACCENT, INK, 11))
    b.append(arrow(150, 270, 120, 300))
    b.append(arrow(250, 270, 280, 300))
    b.append(arrow(450, 270, 420, 300))
    b.append(arrow(550, 270, 580, 300))
    b.append(box(60, 300, 120, 44, ["Trojan"], BADS, BAD, INK, 12))
    b.append(box(220, 300, 120, 44, ["no Trojan"], GOODS, GOOD, INK, 12))
    b.append(box(360, 300, 120, 44, ["Trojan"], BADS, BAD, INK, 12))
    b.append(box(520, 300, 120, 44, ["no Trojan"], GOODS, GOOD, INK, 12))
    b.append(label(620, 70, "each internal node", 11, MUTED))
    b.append(label(620, 86, "asks one yes/no", 11, MUTED))
    b.append(label(620, 102, "question about a", 11, MUTED))
    b.append(label(620, 118, "feature", 11, MUTED))
    return svg(720, 360, "A decision tree over RTL features",
               "A root box holding 21 features leads to a question about a comparator, then to questions about "
               "multiplexer chains and up-counters, ending in four leaves labelled Trojan or no Trojan.",
               "\n".join(b))


# ------------------------------------------------------------------- m11: CNN
def m11():
    b = [DEFS]
    b.append(label(20, 24, "The convolutional layer, and the same layer as a secured IP core", 14, INK, "start", "700"))
    stages = [("input\nimage", 30), ("convolution\n3 kernels", 160), ("leaky\nReLU", 300), ("max\npool 2×2", 430), ("fully\nconnected", 560)]
    for txt, x in stages:
        lines = txt.split("\n")
        b.append(box(x, 60, 120, 60, lines, SOFT, ACCENT, INK, 12))
    for i in range(4):
        b.append(arrow(150 + i * 130, 90, 160 + i * 130, 90))
    b.append(f'<rect x="30" y="150" width="650" height="110" rx="8" fill="{PURPS}" stroke="{PURP}"/>')
    b.append(label(48, 176, "Inside the convolution box: out(i,j) = ΣΣ in(i+u, j+v) · K(u,v)", 13, PURP, "start", "700"))
    b.append(label(48, 202, "5×5 image, 3×3 kernel → 3×3 feature map. Nine positions, nine dot products.", 12, PURP, "start"))
    b.append(label(48, 228, "Watermark step: the vendor's facial signature is encoded as extra register-sharing constraints,", 12, PURP, "start"))
    b.append(label(48, 246, "so the datapath itself carries evidence of ownership (Pc, TT).", 12, PURP, "start"))
    b.append(label(360, 295, "Two ideas in one paper: how a convolution works, and how to watermark the hardware that runs it.", 12, MUTED))
    return svg(720, 315, "CNN layer pipeline and the watermarking step",
               "Five boxes: input image, convolution with three kernels, leaky ReLU, max pooling, fully connected. "
               "A panel below gives the convolution formula and explains that a facial signature is encoded as "
               "register-sharing constraints inside the datapath.", "\n".join(b))


# ------------------------------------------------------------------- m12: GNN
def m12():
    b = [DEFS]
    b.append(label(20, 24, "GraphSAGE: sample two hops, aggregate, repeat", 14, INK, "start", "700"))
    pts = {"v": (360, 150), "a": (250, 90), "b": (470, 90), "c": (200, 210), "d": (520, 210)}
    edges = [("v", "a"), ("v", "b"), ("a", "c"), ("b", "d")]
    for u, w in edges:
        b.append(arrow(pts[u][0], pts[u][1], pts[w][0], pts[w][1], LINE, None, True))
    for name, (x, y) in pts.items():
        r = 26 if name == "v" else 20
        fill = SOFT if name == "v" else "#ffffff"
        stroke = ACCENT if name == "v" else MUTED
        b.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
        b.append(label(x, y + 5, name, 14, INK, "middle", "700"))
    b.append(label(600, 80, "h⁰ = input features", 12, MUTED, "start"))
    b.append(label(600, 100, "h¹_v = σ(W·[h⁰_v , mean(h⁰_neighbours)])", 11, PURP, "start"))
    b.append(label(600, 120, "h²_v sees two hops", 12, MUTED, "start"))
    b.append(f'<rect x="30" y="255" width="660" height="60" rx="8" fill="{GOODS}" stroke="{GOOD}"/>')
    b.append(label(48, 280, "Why “inductive”: the aggregator is a learned function, not a per-node vector, so a brand-new node can be", 12, INK, "start"))
    b.append(label(48, 300, "embedded at inference time with no retraining — exactly what an evolving netlist or a new graph needs.", 12, INK, "start"))
    return svg(720, 330, "GraphSAGE neighbourhood aggregation",
               "A central node v with neighbours a and b, which have neighbours c and d respectively. Two "
               "aggregation rounds let v see two hops away, using a learned mean aggregator.", "\n".join(b))


# ------------------------------------------------------------------- m13: LLM
def m13():
    b = [DEFS]
    b.append(label(20, 24, "Where a language model sits in the hardware flow", 14, INK, "start", "700"))
    stages = [("spec /\npolicy", 20), ("prompt\n(+ context)", 140), ("LLM\n(transformer)", 260), ("Verilog /\nSVA", 380), ("simulate or\nformally prove", 500)]
    for txt, x in stages:
        lines = txt.split("\n")
        b.append(box(x, 70, 110, 62, lines, SOFT, ACCENT, INK, 12))
    for i in range(4):
        b.append(arrow(130 + i * 120, 100, 140 + i * 120, 100))
    b.append(arrow(555, 132, 555, 200, GOOD, "5 4"))
    b.append(box(430, 200, 250, 60, ["pass@k measures the loop", "n samples, k tried, c pass"], GOODS, GOOD, INK, 12))
    b.append(arrow(430, 230, 300, 230, BAD, "5 4"))
    b.append(box(30, 200, 250, 60, ["bugs: wrong syntax,", "wrong semantics, new CWE"], BADS, BAD, INK, 12))
    b.append(label(360, 300, "The survey's own conclusion: LLMs help most where a checker can say yes or no —", 12, MUTED))
    b.append(label(360, 318, "simulation, linting, formal properties — not where a human must read the code.", 12, MUTED))
    return svg(720, 335, "Language model in the hardware design loop",
               "Five stages: specification, prompt, LLM, generated Verilog or assertions, and simulation or "
               "formal proof. A dashed feedback arrow returns from checking to the prompt, and a red box notes "
               "typical failures.", "\n".join(b))


# ------------------------------------------------------------------- m14: research
def m14():
    b = [DEFS]
    b.append(label(20, 24, "From a stated limitation to a defensible research question", 14, INK, "start", "700"))
    b.append(box(30, 70, 200, 70, ["paper states a", "limitation"], SOFT))
    b.append(arrow(230, 105, 280, 105))
    b.append(box(280, 70, 180, 70, ["what would have", "to be true"], "#ffffff"))
    b.append(arrow(460, 105, 510, 105))
    b.append(box(510, 70, 180, 70, ["measurable", "question"], PURPS, PURP))
    b.append(arrow(600, 140, 600, 190, PURP))
    b.append(box(470, 190, 220, 70, ["experiment +", "metric + baseline"], GOODS, GOOD))
    b.append(arrow(470, 225, 330, 225, GOOD, "5 4"))
    b.append(box(120, 190, 210, 70, ["claim you can", "defend in a viva"], GOODS, GOOD))
    b.append(label(360, 300, "This is the loop the last module asks you to run on your own, once per paper.", 12, MUTED))
    return svg(720, 320, "From limitation to research question",
               "A limitation stated in a paper leads to what would have to be true, then to a measurable "
               "question, then to an experiment with a metric and a baseline, then to a claim you can defend.",
               "\n".join(b))


DIAGRAMS = {
    "m01-gates.svg": m01,
    "m02-hls-flow.svg": m02,
    "m03-tseitin.svg": m03,
    "m04-fsmd.svg": m04,
    "m05-reverse.svg": m05,
    "m06-threats.svg": m06,
    "m07-tao.svg": m07,
    "m08-ga.svg": m08,
    "m09-scan.svg": m09,
    "m10-tree.svg": m10,
    "m11-cnn.svg": m11,
    "m12-gnn.svg": m12,
    "m13-llm.svg": m13,
    "m14-research.svg": m14,
}

# alt text for each <img> (the SVG carries its own <title>/<desc> as well)
ALT = {
    "m01-gates.svg": "A netlist: inputs a, b, c feed an AND gate and a NOT gate, both feeding an OR gate, which drives a clocked register holding y.",
    "m02-hls-flow.svg": "Five-stage high-level synthesis flow from C specification to RTL, with callouts marking where locking, register-sharing verification, watermarking and reverse engineering apply.",
    "m03-tseitin.svg": "An AND gate with inputs a and b and a new output variable t, plus the three clauses that make t equal a AND b.",
    "m04-fsmd.svg": "Two four-state machines for the diffeq example, one over variables and one over registers, linked by a mapping f-rb.",
    "m05-reverse.svg": "Verilog RTL is abstracted to RTL-C, the schedule is decoded to SD-C, both are combined and given to Daikon, which yields a register-to-variable mapping used to rewrite C.",
    "m06-threats.svg": "Six hardware threats on the left, each arrowed to a countermeasure on the right: watermarking, logic locking, obfuscation, Trojan detection, biometric signature, bubble pushing.",
    "m07-tao.svg": "TAO locks constants, branches and datapath multiplexers to produce locked RTL with key K; an SMT formula yields a distinguishing input pattern whose real output eliminates keys, looping.",
    "m08-ga.svg": "One genetic-algorithm generation: population, fitness by inverse error, elitism, mutation of fitter parents, new population, looping until error is zero.",
    "m09-scan.svg": "Three flip-flops in a scan chain; a sensitive register followed by an even number of inverters stores a corrupted value while the circuit output is unchanged.",
    "m10-tree.svg": "A decision tree asking whether a comparator exists, then whether a multiplexer feeds another multiplexer or an up-counter exists, ending in Trojan or no-Trojan leaves.",
    "m11-cnn.svg": "A CNN pipeline of input image, convolution, leaky ReLU, max pooling and fully connected layers, with the convolution formula and the watermarking step described below.",
    "m12-gnn.svg": "A central node v with two neighbours and their neighbours, showing two rounds of neighbourhood aggregation with a mean aggregator.",
    "m13-llm.svg": "A language model in the design loop: specification, prompt, LLM, generated Verilog or assertions, then simulation or formal proof feeding back, with a note on typical failures.",
    "m14-research.svg": "A limitation stated in a paper leads to what would have to be true, then a measurable question, then an experiment, then a claim you can defend.",
}
