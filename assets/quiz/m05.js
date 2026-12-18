window.QUIZ = window.QUIZ || {};
window.QUIZ["m05"] = [
  {
    q: "Why does the framework need both RTL-C and SD-C?",
    choices: [
      "RTL-C is a backup in case SD-C fails to compile",
      "RTL-C names the physical registers, SD-C names the original variables; combined state by state, they let an invariant detector relate the two names",
      "RTL-C is faster to simulate",
      "SD-C contains the testbench"
    ],
    answer: 1,
    why: "Each view alone lacks one of the two names. The invariant that matters is an equality between a register in RTL-C and a variable in SD-C, at a specific state."
  },
  {
    q: "Daikon's output is called a set of *likely* invariants because:",
    choices: [
      "Daikon cannot parse Verilog",
      "the properties are inferred from observed executions, so a property can hold on every test case and still fail on an untested input",
      "the invariants are chosen randomly",
      "they are always true by construction"
    ],
    answer: 1,
    why: "Dynamic invariant detection is only as good as the trace. Daikon filters likely coincidences with a null-hypothesis test, but that does not turn observation into proof (Ernst et al. 2007)."
  },
  {
    q: "With 100 test cases and unrelated 32-bit values, the chance that an equality r == v holds by coincidence is about:",
    choices: ["1 in 100", "2^-32", "2^-3200", "certain, because 100 cases is enough to prove it"],
    answer: 2,
    why: "One case matches with probability 2^-32; independent cases multiply, giving (2^-32)^100 = 2^-3200. The remaining risk is coverage, not coincidence — which is why KLEE-generated path-covering tests matter."
  },
  {
    q: "Daikon reports that register r equals SD-C variable a, and separately that a always equals b (copy propagation). What does the paper do?",
    choices: [
      "Rejects both mappings as ambiguous",
      "Accepts either, because both variables hold the same value, so the mapping is correct whichever name is used",
      "Runs the whole flow again with different test cases",
      "Assumes r maps to the alphabetically first variable"
    ],
    answer: 1,
    why: "That is Example 3 in the paper (REV, p.5): with copy propagation both variables hold the same value, so either choice is correct."
  },
  {
    q: "Why does the framework need separate handling for Mealy and Moore controllers?",
    choices: [
      "Because Moore machines have no registers",
      "Because in a Moore machine operations belong to states while in a Mealy machine they belong to transitions, so invariants must be read at different program points",
      "Because Mealy machines cannot be synthesised",
      "Because Daikon only supports Moore machines"
    ],
    answer: 1,
    why: "The paper models states as functions for Moore and transitions as functions for Mealy, so that Daikon's invariants are read where the operation actually happens (REV, p.5)."
  },
  {
    q: "Which statement about the paper's correctness evidence is accurate?",
    choices: [
      "The authors prove the recovered C equivalent to the RTL formally",
      "The authors rewrite RTL-C with the mapping, simulate, compare with the original C, and note that this is not a formal proof",
      "No correctness check is performed",
      "They rely only on the runtime numbers"
    ],
    answer: 1,
    why: "That is stated explicitly at REV, p.6. Simulation-based checking is common in this field, but it is weaker than the path-based proof in Module 04 — worth noticing when you judge a paper."
  }
];
