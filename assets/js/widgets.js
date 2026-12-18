/* widgets.js — the small interactive teaching widgets.
   Every widget is declared in the page as
     <div class="widget" data-widget="NAME"> … markup with the controls it needs … </div>
   and is wired up here by name. Vanilla JS, no network, keyboard reachable
   (native inputs and buttons), values announced through aria-live regions. */
(function () {
  "use strict";

  var W = {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function fmt(x, d) { return Number(x).toFixed(d == null ? 3 : d); }

  /* ---------------------------------------------------------------- 1. CNF */
  W.satisfy = function (root) {
    // clauses over variables p,q,r,s. A literal is "p" or "!p".
    var clauses = [
      ["p", "q"], ["!p", "r"], ["!q", "!r"], ["p", "!s"], ["q", "s"]
    ];
    var vars = ["p", "q", "r", "s"];
    var state = { p: false, q: false, r: false, s: false };
    var table = el("div");
    var verdict = el("div", "out");
    verdict.setAttribute("aria-live", "polite");

    function lit(s) {
      var neg = s.charAt(0) === "!";
      var name = neg ? s.slice(1) : s;
      return neg ? !state[name] : state[name];
    }

    function render() {
      table.innerHTML = "";
      var allTrue = true;
      clauses.forEach(function (cl, i) {
        var sat = cl.some(lit);
        if (!sat) allTrue = false;
        var row = el("div", "out");
        row.textContent = "C" + (i + 1) + ": (" + cl.join(" OR ") + ")  →  " +
          (sat ? "satisfied" : "FALSE under this assignment");
        table.appendChild(row);
      });
      verdict.textContent = allTrue
        ? "All five clauses are satisfied, so this assignment is a satisfying assignment: the formula is SAT."
        : "At least one clause is false, so this assignment does not satisfy the formula.";
    }

    var controls = el("div", "row");
    vars.forEach(function (v) {
      var label = el("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = "sat-" + v;
      cb.addEventListener("change", function () { state[v] = cb.checked; render(); });
      label.appendChild(cb);
      label.appendChild(document.createTextNode(" " + v + " = true"));
      controls.appendChild(label);
    });

    var solve = el("button", null, "Brute-force solve");
    solve.type = "button";
    solve.addEventListener("click", function () {
      var found = [];
      for (var m = 0; m < 16; m++) {
        var a = { p: !!(m & 1), q: !!(m & 2), r: !!(m & 4), s: !!(m & 8) };
        var ok = clauses.every(function (cl) {
          return cl.some(function (s) {
            var neg = s.charAt(0) === "!";
            return neg ? !a[s.slice(1)] : a[s.charAt(1)];
          });
        });
        if (ok) found.push(a);
      }
      var txt = found.map(function (a) {
        return vars.map(function (v) { return v + "=" + (a[v] ? "1" : "0"); }).join(",");
      }).join("  |  ");
      verdict.textContent = found.length + " of the 16 possible assignments satisfy the formula: " + txt +
        ". Enumeration over 2^n assignments is the definition of SAT; real solvers (DPLL, CDCL) prune instead of enumerating.";
    });

    root.appendChild(el("p", null, "The formula below is a CNF formula: an AND of five clauses, each an OR of literals. Set the four variables and watch which clauses stay false."));
    root.appendChild(controls);
    root.appendChild(table);
    root.appendChild(verdict);
    root.appendChild(solve);
    render();
  };

  /* ------------------------------------------------- 2. liveness / sharing */
  W.liveness = function (root) {
    // variable -> inclusive live range over control steps 0..4
    var lr = [["a", 0, 2], ["b", 1, 3], ["c", 2, 4], ["d", 0, 1], ["e", 3, 4]];
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    var bar = el("div", "row");

    function render(step) {
      var alive = lr.filter(function (v) { return step >= v[1] && step <= v[2]; });
      out.textContent = "Control step " + step + ": live variables = {" +
        alive.map(function (v) { return v[0]; }).join(", ") + "} → " + alive.length +
        " value(s) must be stored at this moment. Maximum over all steps = 3, so 3 registers suffice for 5 variables.";
      $$("button", bar).forEach(function (b, i) { b.setAttribute("aria-pressed", i === step ? "true" : "false"); });
    }

    for (var s = 0; s < 5; s++) {
      (function (step) {
        var b = el("button", null, "Step " + step);
        b.type = "button";
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () { render(step); });
        bar.appendChild(b);
      })(s);
    }
    root.appendChild(el("p", null, "Five variables a–e with the live ranges a[0–2] b[1–3] c[2–4] d[0–1] e[3–4]. Two variables can share a register exactly when their live ranges do not overlap."));
    root.appendChild(bar);
    root.appendChild(out);
    render(0);
  };

  /* ------------------------------------------------------------ 3. Daikon */
  W.mapvar = function (root) {
    var cands = [
      "res1_load_1  (a variable of the scheduled C code)",
      "add_ln12     (a variable of the scheduled C code)",
      "mul_ln12     (a variable of the scheduled C code)"
    ];
    var correct = 0;
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    var wrap = el("div", "row");
    cands.forEach(function (c, i) {
      var b = el("button", null, c);
      b.type = "button";
      b.addEventListener("click", function () {
        out.textContent = i === correct
          ? "Right. Daikon reports the invariant  ::res1_load_1_reg161 == ::res1_load_1  at this program point, so register res1_load_1_reg161 holds the value of SD-C variable res1_load_1 in this state. (Because SD-C also performs copy propagation, a second equality with add_ln12 also appears; picking either is safe because both hold the same value.)"
          : "Not this one. Read the invariants again: the equality that Daikon proved is between res1_load_1_reg161 and res1_load_1.";
      });
      wrap.appendChild(b);
    });
    root.appendChild(el("p", null, "Daikon ran on the combined program (RTL-C plus SD-C, state by state) and printed these likely invariants for state 1 of the diffeq example:"));
    var inv = el("pre");
    inv.textContent = "::res1_load_1_reg161 == ::res1_load_1\n::res1_load_1_reg161 == ::add_ln12\n::add_ln12 == ::mul_ln12 + ::res1_load_1";
    root.appendChild(inv);
    root.appendChild(el("p", null, "Which SD-C variable does register res1_load_1_reg161 hold?"));
    root.appendChild(wrap);
    root.appendChild(out);
  };

  /* --------------------------------------------------------- 4. DIP attack */
  W.dip = function (root) {
    // A tiny locked design:  out = (x > 2) ? (x + k1) : (x * k2)
    // key space k1 in 0..3, k2 in 1..4  -> 16 candidate keys
    var TRUE_KEY = { k1: 1, k2: 3 };
    function design(x, k) { return x > 2 ? (x + k.k1) : (x * k.k2); }
    var keys = [];
    for (var a = 0; a < 4; a++) for (var b = 1; b <= 4; b++) keys.push({ k1: a, k2: b });

    var remaining, iteration, log;
    var out = el("div");
    var verdict = el("div", "out");
    verdict.setAttribute("aria-live", "polite");

    function reset() {
      remaining = keys.slice();
      iteration = 0;
      out.innerHTML = "";
      verdict.textContent = "Starting point: all 16 keys are still possible. The attacker may query the activated chip (the oracle) with any input x = 0…7 and see the true output.";
    }

    function step() {
      // look for an input on which two surviving keys disagree -> a DIP
      for (var x = 0; x <= 7; x++) {
        var outs = remaining.map(function (k) { return design(x, k); });
        var first = outs[0];
        var differs = outs.some(function (o) { return o !== first; });
        if (differs) {
          var y = design(x, TRUE_KEY);          // ask the oracle
          var before = remaining.length;
          remaining = remaining.filter(function (k) { return design(x, k) === y; });
          iteration++;
          var line = el("div", "out");
          line.textContent = "Iteration " + iteration + ": DIP x = " + x + "  →  oracle answers y = " + y +
            "  →  " + (before - remaining.length) + " candidate key(s) eliminated, " + remaining.length + " left" +
            (remaining.length <= 4 ? "  [" + remaining.map(function (k) { return "(" + k.k1 + "," + k.k2 + ")"; }).join(" ") + "]" : "");
          out.appendChild(line);
          verdict.textContent = remaining.length === 1
            ? "One key left: k1 = " + remaining[0].k1 + ", k2 = " + remaining[0].k2 + " — the key is recovered exactly."
            : "No DIP exists for two of the remaining keys any more, but they still behave identically. Query again.";
          return;
        }
      }
      verdict.textContent = "No input distinguishes the " + remaining.length +
        " remaining key(s): they are all in the same equivalence class, so any of them unlocks the design. The attack has terminated.";
    }

    var row = el("div", "row");
    var b1 = el("button", null, "Next DIP query");
    b1.type = "button";
    b1.addEventListener("click", step);
    var b2 = el("button", null, "Reset the attack");
    b2.type = "button";
    b2.addEventListener("click", reset);
    row.appendChild(b1);
    row.appendChild(b2);

    root.appendChild(el("p", null, "A locked design computes out = (x + k1) when x > 2 and out = (x × k2) otherwise, with k1 ∈ {0,1,2,3} and k2 ∈ {1,2,3,4}: 16 possible keys. You are the attacker; the real key is hidden. Each press performs one iteration of the DIP algorithm."));
    root.appendChild(row);
    root.appendChild(out);
    root.appendChild(verdict);
    reset();
  };

  /* ------------------------------------------------------------------ 5. GA */
  W.ga = function (root) {
    var TARGET = [1, 0, 1, 1];
    var pop = [[0, 0, 1, 1], [1, 1, 1, 0], [0, 1, 0, 0], [1, 0, 0, 1], [1, 1, 0, 1], [0, 0, 0, 1]];
    var gen = 0;
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    var hist = el("div");

    function ham(k) { var d = 0; for (var i = 0; i < 4; i++) if (k[i] !== TARGET[i]) d++; return d; }
    function fit(k) { return 1 / (1 + ham(k)); }
    function show() {
      var rows = pop.map(function (k) {
        return k.join("") + "  fitness " + fmt(fit(k), 3) + "  distance " + ham(k);
      });
      out.textContent = "Generation " + gen + "\n" + rows.join("\n") +
        "\nbest distance to the true key: " + Math.min.apply(null, pop.map(ham));
    }
    function nextGen() {
      var scored = pop.map(function (k) { return { k: k, f: fit(k) }; })
        .sort(function (a, b) { return b.f - a.f; });
      var elites = scored.slice(0, 2).map(function (s) { return s.k.slice(); });   // elitism
      var kids = [];
      while (kids.length < pop.length - elites.length) {
        var parent = scored[Math.floor(Math.random() * scored.length)].k.slice();
        var bit = Math.floor(Math.random() * 4);                                  // 2%-style mutation, one bit here
        parent[bit] = parent[bit] ? 0 : 1;
        kids.push(parent);
      }
      pop = elites.concat(kids);
      gen++;
      var best = Math.min.apply(null, pop.map(ham));
      hist.textContent = "Generations run: " + gen + " · best Hamming distance so far: " + best +
        (best === 0 ? " · key recovered" : "");
      show();
    }
    var row = el("div", "row");
    var b1 = el("button", null, "One generation");
    b1.type = "button"; b1.addEventListener("click", nextGen);
    var b2 = el("button", null, "Ten generations");
    b2.type = "button"; b2.addEventListener("click", function () { for (var i = 0; i < 10; i++) nextGen(); });
    var b3 = el("button", null, "Reset population");
    b3.type = "button"; b3.addEventListener("click", function () {
      pop = [[0, 0, 1, 1], [1, 1, 1, 0], [0, 1, 0, 0], [1, 0, 0, 1], [1, 1, 0, 1], [0, 0, 0, 1]];
      gen = 0; hist.textContent = ""; show();
    });
    row.appendChild(b1); row.appendChild(b2); row.appendChild(b3);
    root.appendChild(el("p", null, "Six 4-bit candidate keys. Fitness = 1 / (1 + Hamming distance to the true key), the same shape as GAUR's inverse-error fitness. Each generation keeps the two fittest keys unchanged (elitism) and refills the population with one-bit mutations of fitter parents."));
    root.appendChild(row);
    root.appendChild(out);
    root.appendChild(hist);
    show();
  };

  /* --------------------------------------------------------------- 6. TVLA */
  W.ttest = function (root) {
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function slider(id, label, min, max, val, step) {
      var row = el("div", "row");
      var l = el("label", null, label + " ");
      l.setAttribute("for", id);
      var inp = document.createElement("input");
      inp.type = "range"; inp.id = id; inp.min = min; inp.max = max; inp.value = val; inp.step = step || 1;
      var val0 = el("span", "small", String(val));
      inp.addEventListener("input", function () { val0.textContent = inp.value; compute(); });
      l.appendChild(inp); l.appendChild(val0);
      row.appendChild(l);
      root.appendChild(row);
      return inp;
    }
    var n = slider("tv-n", "Traces per set n =", 100, 20000, 1000, 100);
    var d = slider("tv-d", "Difference of means Δ =", 0, 2, 0.05, 0.01);
    var s = slider("tv-s", "Standard deviation s =", 0.1, 2, 1, 0.05);
    function compute() {
      var N = +n.value, D = +d.value, S = +s.value;
      var t = D / Math.sqrt(2 * S * S / N);
      var verdict = Math.abs(t) > 4.5
        ? "FAIL: |t| > 4.5, the two sets are distinguishable — this design leaks."
        : "PASS: |t| ≤ 4.5, no significant difference detected at this sample size.";
      out.textContent = "t = " + fmt(D, 2) + " / sqrt(2 × " + fmt(S, 2) + "² / " + N + ") = " + fmt(t, 2) +
        "\n" + verdict;
    }
    [n, d, s].forEach(function (x) { x.addEventListener("input", compute); });
    root.appendChild(el("p", null, "Welch's t-statistic for two sets of n traces: t = (μ_A − μ_B) / sqrt(s_A²/n + s_B²/n). With equal sizes and variances the denominator is sqrt(2s²/n). The TVLA pass/fail threshold used in the literature is |t| = 4.5."));
    root.appendChild(out);
    compute();
  };

  /* ----------------------------------------------------------- 7. decision */
  W.gini = function (root) {
    var data = [
      { f1: 1, f2: 0, y: 1 }, { f1: 1, f2: 1, y: 1 }, { f1: 1, f2: 1, y: 1 }, { f1: 1, f2: 0, y: 1 },
      { f1: 0, f2: 1, y: 0 }, { f1: 0, f2: 0, y: 0 }, { f1: 0, f2: 1, y: 0 }, { f1: 0, f2: 0, y: 0 }
    ];
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function gini(items) {
      if (!items.length) return 0;
      var p = items.filter(function (d) { return d.y === 1; }).length / items.length;
      return 1 - p * p - (1 - p) * (1 - p);
    }
    function split(feature) {
      var left = data.filter(function (d) { return d[feature] === 1; });
      var right = data.filter(function (d) { return d[feature] === 0; });
      var parent = gini(data);
      var w = (left.length * gini(left) + right.length * gini(right)) / data.length;
      out.textContent = "Parent Gini = " + fmt(parent, 3) +
        "\nSplit on " + feature + " = 1: " + left.length + " designs, Gini = " + fmt(gini(left), 3) +
        "\nSplit on " + feature + " = 0: " + right.length + " designs, Gini = " + fmt(gini(right), 3) +
        "\nWeighted child Gini = " + fmt(w, 3) + "   →   information gain = " + fmt(parent - w, 3);
    }
    var row = el("div", "row");
    ["f1", "f2"].forEach(function (f) {
      var b = el("button", null, "Split on " + f);
      b.type = "button";
      b.addEventListener("click", function () { split(f); });
      row.appendChild(b);
    });
    root.appendChild(el("p", null, "Eight RTL designs, each described by two binary features — f1 = “a comparator exists”, f2 = “a multiplexer feeds another multiplexer” — and labelled Trojan (1) or no Trojan (0). A decision tree picks the split with the largest information gain."));
    root.appendChild(row);
    root.appendChild(out);
    split("f1");
  };

  /* ---------------------------------------------------------------- 8. CNN */
  W.conv = function (root) {
    var X = [
      [1, 2, 0, 1, 3],
      [0, 3, 1, 2, 0],
      [2, 1, 4, 0, 1],
      [1, 0, 2, 3, 1],
      [0, 2, 1, 1, 2]
    ];
    var K = [[1, 0, -1], [1, 0, -1], [1, 0, -1]];
    var pos = 0, grid, outmap = [], out = el("div", "out");
    out.setAttribute("aria-live", "polite");

    function render() {
      var r = Math.floor(pos / 3), c = pos % 3, sum = 0;
      grid.innerHTML = "";
      for (var i = 0; i < 5; i++) {
        for (var j = 0; j < 5; j++) {
          var cell = el("div", null, String(X[i][j]));
          var inside = i >= r && i < r + 3 && j >= c && j < c + 3;
          cell.style.cssText = "padding:.35rem .1rem;text-align:center;border:1px solid #d3dbe3;font-family:var(--mono);" +
            (inside ? "background:#e6f0f9;font-weight:700;" : "background:#fff;color:#5c6b7a;");
          grid.appendChild(cell);
        }
      }
      for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) sum += X[r + a][c + b] * K[a][b];
      outmap[pos] = sum;
      var terms = [];
      for (var m = 0; m < 3; m++) for (var n = 0; n < 3; n++) terms.push(X[r + m][c + n] + "×" + K[m][n]);
      out.textContent = "Filter placed at output position (" + r + "," + c + ")\n" +
        "dot product = " + terms.join(" + ") + "\n            = " + sum +
        "\nfeature map so far: " + outmap.map(function (v, i) { return v == null ? "·" : v; }).join("  ");
    }

    grid = el("div");
    grid.style.cssText = "display:grid;grid-template-columns:repeat(5,1fr);gap:2px;max-width:22rem;margin:.4rem 0;";
    var row = el("div", "row");
    var rng = document.createElement("input");
    rng.type = "range"; rng.min = 0; rng.max = 8; rng.value = 0;
    rng.setAttribute("aria-label", "Filter position on the 3 by 3 grid of output positions");
    rng.addEventListener("input", function () { pos = +rng.value; render(); });
    var prev = el("button", null, "← Move filter");
    prev.type = "button";
    prev.addEventListener("click", function () { pos = (pos + 8) % 9; rng.value = pos; render(); });
    var nxt = el("button", null, "Move filter →");
    nxt.type = "button";
    nxt.addEventListener("click", function () { pos = (pos + 1) % 9; rng.value = pos; render(); });
    row.appendChild(prev); row.appendChild(nxt);

    root.appendChild(el("p", null, "A 5×5 image and the 3×3 vertical-edge kernel [[1,0,−1],[1,0,−1],[1,0,−1]]. Slide the filter over the nine valid positions; the highlighted 3×3 patch is the receptive field."));
    root.appendChild(row);
    root.appendChild(rng);
    root.appendChild(grid);
    root.appendChild(out);
    render();
  };

  /* ------------------------------------------------------ 9. Pc and TT */
  W.pc = function (root) {
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function mk(id, label, min, max, val) {
      var row = el("div", "row");
      var l = el("label", null, label + " ");
      l.setAttribute("for", id);
      var inp = document.createElement("input");
      inp.type = "range"; inp.id = id; inp.min = min; inp.max = max; inp.value = val;
      var v = el("span", "small", String(val));
      inp.addEventListener("input", function () { v.textContent = inp.value; compute(); });
      l.appendChild(inp); l.appendChild(v);
      row.appendChild(l); root.appendChild(row);
      return inp;
    }
    var psi = mk("pc-psi", "Ψ, colours (registers) in the CIG =", 10, 200, 108);
    var om = mk("pc-om", "Ω, embedded constraint edges =", 10, 120, 84);
    function compute() {
      var P = +psi.value, O = +om.value;
      var pc = Math.pow(1 - 1 / P, O);
      var tt = Math.pow(2, O);
      out.textContent = "Pc = (1 − 1/" + P + ")^" + O + " = " + pc.toFixed(4) +
        "\nTT = 2^" + O + " = " + (tt >= 1e6 ? tt.toExponential(2) : tt.toFixed(0)) +
        "\n(reproduction check: Ψ = 108, Ω = 84 gives Pc = 0.4577 and TT = 1.93e+25, the values in Table VI and the abstract of the CNN paper)";
    }
    [psi, om].forEach(function (x) { x.addEventListener("input", compute); });
    root.appendChild(el("p", null, "Two numbers from the CNN-IP watermarking paper: probability of coincidence Pc and tamper tolerance TT. Slide either parameter and watch both move."));
    root.appendChild(out);
    compute();
  };

  /* ------------------------------------------------------- 10. message pass */
  W.msgpass = function (root) {
    var nodes = { 1: [1, 0], 2: [0, 1], 3: [1, 1], 4: [2, 0], 5: [0, 2] };
    var adj = { 1: [2, 3], 2: [1, 4], 3: [1, 4], 4: [2, 3, 5], 5: [4] };
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function round() {
      var lines = [];
      Object.keys(nodes).forEach(function (v) {
        var ns = adj[v];
        var agg = [0, 0];
        ns.forEach(function (u) { agg[0] += nodes[u][0]; agg[1] += nodes[u][1]; });
        agg = [agg[0] / ns.length, agg[1] / ns.length];
        var concat = [nodes[v][0], nodes[v][1], agg[0], agg[1]];
        lines.push("node " + v + ": neighbours {" + ns.join(",") + "} → mean = [" +
          agg.map(function (x) { return fmt(x, 2); }).join(", ") + "]  → concat(h_v, mean) = [" +
          concat.map(function (x) { return fmt(x, 2); }).join(", ") + "]");
      });
      out.textContent = lines.join("\n");
    }
    var row = el("div", "row");
    var b = el("button", null, "Aggregate one round");
    b.type = "button"; b.addEventListener("click", round);
    row.appendChild(b);
    root.appendChild(el("p", null, "Five nodes with 2-dimensional features h⁰: 1=[1,0], 2=[0,1], 3=[1,1], 4=[2,0], 5=[0,2]. Edges 1–2, 1–3, 2–4, 3–4, 4–5. One GraphSAGE round = mean of the neighbours' vectors, concatenated with the node's own vector."));
    root.appendChild(row);
    root.appendChild(out);
    round();
  };

  /* --------------------------------------------------------------- 11. pass@k */
  W.passk = function (root) {
    function choose(n, k) {
      if (k < 0 || k > n) return 0;
      var r = 1;
      for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
      return r;
    }
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function field(id, label, val) {
      var row = el("div", "row");
      var l = el("label", null, label + " ");
      l.setAttribute("for", id);
      var inp = document.createElement("input");
      inp.type = "number"; inp.id = id; inp.value = val; inp.min = 1; inp.max = 200;
      inp.style.maxWidth = "6rem";
      inp.addEventListener("input", compute);
      l.appendChild(inp);
      row.appendChild(l);
      root.appendChild(row);
      return inp;
    }
    var n = field("pk-n", "n, samples generated per problem", 20);
    var c = field("pk-c", "c, of those, how many pass the tests", 4);
    var k = field("pk-k", "k, the k in pass@k", 5);
    function compute() {
      var N = Math.max(1, +n.value), C = Math.max(0, +c.value), K = Math.max(1, +k.value);
      if (C > N) { out.textContent = "c cannot exceed n."; return; }
      var val = N - C < K ? 1 : 1 - choose(N - C, K) / choose(N, K);
      out.textContent = "pass@" + K + " = 1 − C(" + (N - C) + "," + K + ")/C(" + N + "," + K + ") = " + val.toFixed(4) +
        "\nInterpretation: with " + C + " correct out of " + N + " samples, the chance that at least one of " + K +
        " samples is correct is about " + (val * 100).toFixed(1) + "%.";
    }
    root.appendChild(el("p", null, "The pass@k estimator used for code-generating models, including Verilog generation."));
    root.appendChild(out);
    compute();
  };

  /* --------------------------------------------------- 12. research questions */
  W.researchq = function (root) {
    var items = [
      { lim: "The SMT attack does not yet handle arrays in Block RAM, and C functions are inlined before RTL generation (Is RTL Locking Secure?, p.6).", q: "Can the RTL→FSMD abstraction be extended to memory arrays so that the attack, and therefore the security claim, covers designs with Block RAM?" },
      { lim: "The ML Trojan detector's authors state they intend to handle potential bias in a future work (HLS Trojan Detection, p.4).", q: "Where does the bias come from — the benchmark family, the feature set, or the small number of Trojan classes — and does a bias-corrected model still reach 0.95 accuracy?" },
      { lim: "GAUR does not converge on 2 of 14 test cases and the paper reports no principled parameter choice for mutation (GAUR, p.3–4).", q: "Can the mutation rate be chosen from the structure of the locked design instead of empirically?" },
      { lim: "SRIL validates power-side-channel resistance with TVLA only, and the authors name another metric (MTD) as future work (SRIL, p.7).", q: "Does the bubble-pushing defence hold under mutual-information or MTD analysis, and against electromagnetic rather than power leakage?" },
      { lim: "The register-to-variable mapper combines SD-C and RTL-C manually (Reverse Engineering Register to Variable Mapping, p.5).", q: "Can the combination be automated, and does Daikon still recover the mapping when the HLS tool applies aggressive scheduling?" },
      { lim: "The CNN-IP paper measures security with Pc and TT only, and reports no attack that tries to forge a watermark (CNN paper, p.14).", q: "What is the best known forgery attack on constraint-based biometric watermarking, and what Pc would defeat it?" },
      { lim: "The HLS Trojan detector uses a single classifier family (decision tree) on 21 hand-written features (HLS Trojan Detection, p.3–4).", q: "Do graph-based features learned from the CDFG (rather than hand-written RTL features) detect Trojans that the 21 features miss?" },
      { lim: "The LLM survey reports that accuracy, contextual understanding and domain nuance remain open (LLM survey, p.13–14).", q: "What is the smallest hardware-specific model that beats a general LLM on assertion generation, measured by pass@k on a public benchmark?" }
    ];
    var list = el("div", "row");
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    items.forEach(function (it) {
      var b = el("button", null, "Limitation " + (items.indexOf(it) + 1));
      b.type = "button";
      b.addEventListener("click", function () {
        out.textContent = "STATED LIMITATION: " + it.lim + "\n\nRESEARCH QUESTION YOU COULD DEFEND: " + it.q;
      });
      list.appendChild(b);
    });
    root.appendChild(el("p", null, "Every entry below is a limitation the authors themselves state. Press one to see a research question that follows from it — nothing here is invented by this site."));
    root.appendChild(list);
    root.appendChild(out);
  };

  /* ------------------------------------------------------------- 13. threats */
  W.threats = function (root) {
    var rows = [
      { t: "IP piracy — copying and reselling a design", c: "watermarking, fingerprinting, biometric signature, logic locking", ref: "Ch.1 §1.2–1.3, p.4–15" },
      { t: "Overproduction — the foundry makes extra chips", c: "logic locking with a secret key, chip activation", ref: "Ch.1 p.5–10; logic-locking survey (Kamali et al.)" },
      { t: "Reverse engineering — recovering the netlist or the algorithm", c: "structural obfuscation, functional obfuscation, tamper-resistant packaging", ref: "Ch.1 p.15" },
      { t: "Hardware Trojan — a malicious circuit inserted during design or fabrication", c: "detection by side-channel analysis, activation-based test, ML classifiers on RTL features", ref: "Ch.1 p.6–8; Trojan survey (Tehranipoor & Koushanfar); HLS Trojan paper" },
      { t: "Counterfeit IP — a fake core sold as genuine", c: "biometric watermark in the datapath (CNN-IP paper), Pc and TT metrics", ref: "CNN paper p.1–2, p.14" },
      { t: "Scan-based side channel — the test chain leaks register contents", c: "taint analysis plus RTL bubble pushing (SRIL), scan-chain locking", ref: "SRIL p.1–2, p.6" },
      { t: "Key recovery from a locked RTL — SAT/SMT and search attacks", c: "SMT-hard locking, non-linear equations, larger keys (stated as future work)", ref: "Is RTL Locking Secure? p.5–6; GAUR p.3–4" }
    ];
    var sel = document.createElement("select");
    sel.id = "threat-sel";
    rows.forEach(function (r, i) {
      var o = document.createElement("option");
      o.value = String(i); o.textContent = r.t;
      sel.appendChild(o);
    });
    var out = el("div", "out");
    out.setAttribute("aria-live", "polite");
    function render() {
      var r = rows[+sel.value];
      out.textContent = "THREAT: " + r.t + "\nCOUNTERMEASURES TAUGHT IN THIS COURSE: " + r.c + "\nWHERE: " + r.ref;
    }
    sel.addEventListener("change", render);
    var row = el("div", "row");
    var l = el("label", null, "Pick a threat: ");
    l.setAttribute("for", "threat-sel");
    row.appendChild(l); row.appendChild(sel);
    root.appendChild(row);
    root.appendChild(out);
    render();
  };

  /* ------------------------------------------------------------- bootstrap */
  function init() {
    $$(".widget[data-widget]").forEach(function (root) {
      var name = root.getAttribute("data-widget");
      if (root.getAttribute("data-built")) return;
      root.setAttribute("data-built", "1");
      if (typeof W[name] === "function") {
        try { W[name](root); }
        catch (e) { root.appendChild(el("p", "note", "This widget could not start: " + e.message)); }
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.SiteWidgets = { init: init, registry: W };
})();
