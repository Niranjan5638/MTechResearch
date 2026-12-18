window.QUIZ = window.QUIZ || {};
window.QUIZ["m07"] = [
  {
    q: "In TAO's datapath locking, what does a key bit control?",
    choices: [
      "The clock frequency",
      "A decoy multiplexer inserted on the data path, so only the correct key routes the right value in each control state",
      "The number of pipeline stages",
      "The scan chain order"
    ],
    answer: 1,
    why: "That is datapath locking (RTLQ, p.2). Constant locking changes constants and branch locking changes a condition bit; the MUX version changes routing."
  },
  {
    q: "Which resource makes the DIP attack possible at all?",
    choices: [
      "The synthesised netlist",
      "An activated chip that can be queried with arbitrary inputs and whose outputs can be observed",
      "The RTL simulator of the locked design",
      "The key stored in tamper-proof memory"
    ],
    answer: 1,
    why: "The attack is oracle-guided: each DIP is only useful because the real output tells you which candidate keys are wrong. The paper's blue team supplies exactly this oracle (RTLQ, p.5)."
  },
  {
    q: "The formula F ∧ P(I,O₁,K₁) ∧ P(I,O₂,K₂) ∧ (O₁ ≠ O₂) being satisfiable means:",
    choices: [
      "the design is broken",
      "there exists an input on which two candidate keys produce different outputs — a distinguishing input pattern",
      "the key has been found",
      "the solver has timed out"
    ],
    answer: 1,
    why: "That is the DIP query (RTLQ, p.4). The key is only recovered at the end, when the formula becomes UNSAT and any remaining model is in the correct equivalence class."
  },
  {
    q: "Why does the loop terminate in about |K| iterations for linear arithmetic?",
    choices: [
      "Because each query halves the key space exactly",
      "Because each query adds one independent equation, and |K| independent equations determine |K| unknowns",
      "Because Z3 has a built-in limit of |K| iterations",
      "Because the key is at most 155 bits"
    ],
    answer: 1,
    why: "Each observation is an equation linking the unknown key variables; n independent equations in n unknowns have a unique solution. In practice far fewer iterations are needed because a DIP can eliminate a whole equivalence class."
  },
  {
    q: "How many of the nine reported test cases timed out at the 10-hour limit?",
    choices: ["none", "one", "three", "all of them"],
    answer: 2,
    why: "Three (RTLQ, p.5). The authors argue that a timeout probably means no further DIP exists and show that negating the formula yields the correct key in all five timeout instances across their tables (p.6) — an interpretation, not a proof."
  },
  {
    q: "The paper's conclusion mentions 195 key bits while Table I tops out at 155. What is the reasonable reading?",
    choices: [
      "The table is wrong; 195 is right",
      "155 is right, because the methodology and the table both say 155; the 195 in the conclusion is a reporting slip",
      "Both are right for different benchmarks",
      "The key size is irrelevant"
    ],
    answer: 1,
    why: "Two independent statements (methodology text and the table maximum) against one in the conclusion. This is a reporting inconsistency worth flagging before quoting the paper."
  }
];
