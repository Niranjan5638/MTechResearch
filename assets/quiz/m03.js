window.QUIZ = window.QUIZ || {};
window.QUIZ["m03"] = [
  {
    q: "Which of these is a clause?",
    choices: ["(x ∧ y) ∨ z", "(x ∨ ¬y ∨ z)", "x ∧ y ∧ z", "¬(x ∨ y)"],
    answer: 1,
    why: "A clause is an OR of literals. An AND of literals is not a clause; a formula in CNF is an AND of clauses, so option 2 is a single clause and also a (one-clause) CNF formula."
  },
  {
    q: "Why does the Tseitin encoding introduce a fresh variable for each gate?",
    choices: [
      "To make the formula shorter than the circuit",
      "So that each gate contributes a constant number of clauses, keeping the formula linear in the circuit size instead of distributing AND over OR",
      "Because SAT solvers cannot handle more than three variables",
      "To remove the need for a truth table"
    ],
    answer: 1,
    why: "Naming the output of every gate turns an exponential distribution step into a linear set of small equivalences. The formula is equisatisfiable: it has a model exactly when the circuit has a valid input/output behaviour."
  },
  {
    q: "The clause (¬t ∨ a) forbids which combination?",
    choices: ["t = 0, a = 0", "t = 1, a = 0", "t = 0, a = 1", "t = 1, a = 1"],
    answer: 1,
    why: "A clause is false only when all its literals are false: ¬t false means t = 1, and a false means a = 0. That single forbidden row is exactly why a clause can be read as a forbidden pattern."
  },
  {
    q: "What does an SMT solver have that a plain SAT solver does not?",
    choices: [
      "A faster clock",
      "Decision procedures for theories such as integer arithmetic, bit-vectors and arrays, so 32-bit comparisons need not be expanded bit by bit",
      "The ability to solve NP-complete problems in polynomial time",
      "A guaranteed answer in bounded time for every formula"
    ],
    answer: 1,
    why: "SMT = SAT plus theory reasoning. It does not beat NP-hardness, and the locking-attack paper reports solver timeouts, which is why those cases matter."
  },
  {
    q: "In the locking attack, what is a distinguishing input pattern (DIP)?",
    choices: [
      "An input that makes the locked design produce its correct output",
      "An input on which two different candidate keys produce different outputs, so the real chip's answer rules one of them out",
      "A pattern of key bits that unlocks the design",
      "An input that crashes the solver"
    ],
    answer: 1,
    why: "That is the definition used in the attack (RTLQ, p.4) and in the original SAT attack. Each DIP eliminates an equivalence class of keys; the loop stops when no DIP exists."
  },
  {
    q: "A reduced ordered BDD is useful for equivalence checking mainly because:",
    choices: [
      "it is always small",
      "it is canonical: two functions are equal exactly when their ROBDDs are identical, so comparison is structural rather than a search",
      "it needs no variable ordering",
      "it represents only linear functions"
    ],
    answer: 1,
    why: "Canonicity is the property that matters. Size is not guaranteed — worst case it is exponential, and the size depends on the variable order."
  }
];
