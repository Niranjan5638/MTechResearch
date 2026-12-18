window.QUIZ = window.QUIZ || {};
window.QUIZ["m13"] = [
  {
    q: "Which of these is NOT one of the six aspects the survey covers?",
    choices: [
      "HDL code generation",
      "COTS hardware verification",
      "power side-channel analysis",
      "physical layout and DRC closure"
    ],
    answer: 3,
    why: "The six are HDL code generation, HDL verification, COTS verification, automated bug fixing, Trojan detection and power side-channel analysis (LLM, p.1). Layout/DRC is not among them."
  },
  {
    q: "Why is the dot-product score in attention divided by √d?",
    choices: [
      "To make the computation faster",
      "Because the dot product of two random d-dimensional vectors has variance d, so dividing by √d keeps the score at a constant scale and stops softmax from saturating",
      "Because d is always a perfect square",
      "To make the weights sum to d"
    ],
    answer: 1,
    why: "Variances of independent terms add, giving variance d; the standard deviation is √d. Without the scaling, softmax saturates and gradients vanish."
  },
  {
    q: "With n = 20 samples per problem and c = 4 correct, pass@5 is about:",
    choices: ["0.20", "0.28", "0.72", "0.96"],
    answer: 2,
    why: "1 − C(16,5)/C(20,5) = 1 − 4368/15504 = 0.7183. Note that pass@1 for the same data is only 0.20."
  },
  {
    q: "A model reports pass@1 = 0.20 and pass@10 = 0.96. The correct reading is:",
    choices: [
      "the model is 96% correct",
      "one attempt usually fails; with ten attempts at least one usually passes, so the model is useful with a checker but not unsupervised",
      "the model is unreliable and the numbers are inconsistent",
      "pass@10 cannot exceed pass@1"
    ],
    answer: 1,
    why: "pass@k is the chance that at least one of k samples passes. It rises steeply with k even for weak models, which is why k must always be reported."
  },
  {
    q: "In the survey's 3-tuple security policy, the three parts are:",
    choices: [
      "predicate, timing, action",
      "input, output, key",
      "clock, reset, enable",
      "property, proof, patch"
    ],
    answer: 0,
    why: "Listing 2 in the survey gives predicate, timing and action — a form a tool can consume, in contrast with a free-form assertion (LLM, p.6)."
  },
  {
    q: "The survey says LLMs 'excel' at RTL generation. What do the cited benchmark numbers show?",
    choices: [
      "that the claim is fully supported",
      "that the best general-purpose model reaches about 44% pass@1 on human-written Verilog problems, which supports 'useful' rather than 'excelling'",
      "that LLMs cannot generate Verilog at all",
      "that benchmarks do not measure generation"
    ],
    answer: 1,
    why: "VerilogEval reports GPT-4 at 43.5% pass@1 and 58.9% pass@10 on the human-written set. Strong for a hard task, but not reliability — which is why the survey's own future work is about feedback loops and verification."
  }
];
