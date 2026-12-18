window.QUIZ = window.QUIZ || {};
window.QUIZ["m04"] = [
  {
    q: "Why does the paper model the datapath-synthesis input and output as two FSMDs rather than two netlists?",
    choices: [
      "Because netlists cannot be simulated",
      "Because the question is behavioural — does every computation of the specification have a matching computation after synthesis — and an FSMD is the model in which 'computation' is defined",
      "Because FSMDs are smaller than netlists",
      "Because the tool only outputs FSMDs"
    ],
    answer: 1,
    why: "The property to prove is about behaviour over time, so the model must have states and updates. Equivalence of the two FSMDs is then defined computation by computation (RSV, p.4)."
  },
  {
    q: "What is a finite path cover used for?",
    choices: [
      "To store the design compactly",
      "To replace the (exponentially many, possibly unbounded) set of computations by a finite set of paths whose concatenations generate all computations",
      "To number the states",
      "To schedule the operations"
    ],
    answer: 1,
    why: "That is Definition 4 in the paper (RSV, p.4). Equivalence of the corresponding paths implies equivalence of all computations, so a finite check suffices."
  },
  {
    q: "Which states are chosen as cut-points?",
    choices: [
      "The reset state, and every state from which the flow diverges",
      "Every state",
      "Only the final state",
      "States with the largest number of variables"
    ],
    answer: 0,
    why: "Those two rules guarantee every loop is cut at least once, because each internal loop has an exit point (RSV, p.5). This is the same decomposition Floyd–Hoare verification uses."
  },
  {
    q: "In value-based register optimisation, what is the relation between specification variables and registers?",
    choices: ["one-to-one", "many-to-one", "many-to-many", "one-to-many but never many-to-many"],
    answer: 2,
    why: "The paper says a variable may assume different values over its lifetime and the same value may be assigned to different variables, so the association is many-to-many (RSV, p.5). Carrier-based sharing, by contrast, is many-to-one."
  },
  {
    q: "What invariant makes the path-end comparison valid in every state?",
    choices: [
      "Every register holds exactly one value, and each value belongs to exactly one corresponding variable in that state",
      "Every variable has its own register",
      "Registers are never reused",
      "All registers hold the same value"
    ],
    answer: 0,
    why: "This is the property the paper states for both optimisation schemes (RSV, p.5). The checker compares each register with the value of its corresponding variable at the path's end state."
  },
  {
    q: "Which assumption does the method rely on, and what could break it?",
    choices: [
      "That the clock frequency is fixed; a clock change would break it",
      "That M₁ and M₂ have the same state structure and the same number of states; a flow that reschedules while binding could change the state structure",
      "That all variables are integers; floating point would break it",
      "That the design has no loops; loops would break it"
    ],
    answer: 1,
    why: "The paper states that this phase does not change the FSMD structure and that both machines have the same number of states (RSV, p.3, p.5). Path-to-path correspondence depends on it."
  }
];
