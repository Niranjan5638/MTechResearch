window.QUIZ = window.QUIZ || {};
window.QUIZ["m09"] = [
  {
    q: "Why is a scan chain a side channel rather than a functional bug?",
    choices: [
      "Because it changes the chip's outputs",
      "Because the design still computes correctly, but the test structure makes internal register contents readable from outside",
      "Because it slows the clock",
      "Because it removes the flip-flops"
    ],
    answer: 1,
    why: "That is the definition of a side channel: the intended function is intact, and the leak is through an implementation feature. SRIL, p.1, and the original scan attack (Yang, Wu & Karri 2004)."
  },
  {
    q: "What does the taint analysis in SRIL produce, and where is it used?",
    choices: [
      "A netlist; it is used for layout",
      "The set of variables that may leak sensitive information, explicitly or implicitly; the information is used during allocation and binding to identify sensitive registers",
      "A testbench; it is used for simulation",
      "A clock schedule; it is used for timing closure"
    ],
    answer: 1,
    why: "SRIL, p.1–2. The behavioural-level analysis knows which variables are secret; only the HLS flow knows which registers they end up in."
  },
  {
    q: "Why must an even number of inverters be inserted?",
    choices: [
      "Because odd numbers are illegal in synthesis",
      "Because an even number leaves the function unchanged while still corrupting the values stored in the register",
      "Because the scan chain requires pairs",
      "Because inverters come in pairs physically"
    ],
    answer: 1,
    why: "Two inversions cancel logically, so the circuit still computes the right answer — but the value sitting in the register is the inverted (corrupted) one. SRIL, p.2."
  },
  {
    q: "For 4-bit numbers, the identity ¬(a+b) = ¬a + ¬b + 1 predicts which value for a = 3, b = 5?",
    choices: ["7", "8", "15", "0"],
    answer: 0,
    why: "a+b = 8 = 1000, so ¬(a+b) = 0111 = 7. Check the other side: ¬3 = 12, ¬5 = 10, 12+10+1 = 23 ≡ 7 (mod 16). The +1 is the flipped carry-in."
  },
  {
    q: "A large |t| in a TVLA experiment indicates:",
    choices: [
      "the two trace sets come from the same population, so the design is safe",
      "the two trace sets are statistically distinguishable, which is evidence of leakage",
      "the measurement was noisy",
      "the sample size was too small"
    ],
    answer: 1,
    why: "A large |t| means the means differ by more than sampling noise. SRIL (p.6) states the opposite; the TVLA documentation and ISO/IEC 17825 treat |t| above the threshold as a failure, i.e. leakage."
  },
  {
    q: "If you quadruple the number of traces while the underlying difference and noise stay the same, the t-statistic:",
    choices: ["stays the same", "doubles, because t grows like √n", "quadruples", "halves"],
    answer: 1,
    why: "t = Δ·sqrt(n/(2s²)), so t ∝ √n. That is why 'no leak detected' is always relative to a sample size."
  }
];
