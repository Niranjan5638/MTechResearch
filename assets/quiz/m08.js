window.QUIZ = window.QUIZ || {};
window.QUIZ["m08"] = [
  {
    q: "In GAUR, the fitness of a candidate key is:",
    choices: [
      "the number of correct output bits",
      "the inverse of the total error, where the error is the RMSE between the candidate's outputs and the real chip's outputs, averaged over the test inputs",
      "the size of the key",
      "the number of generations it survived"
    ],
    answer: 1,
    why: "GAUR, p.3. Inverting turns “minimise error” into “maximise fitness”, and the run stops as soon as the total error is zero."
  },
  {
    q: "Why is the error computed from squared differences rather than signed ones?",
    choices: [
      "Because squares are cheaper to compute",
      "Because signed errors cancel: a key that is too large on half the inputs and too small on the other half would score as perfect",
      "Because outputs are always positive",
      "Because the RMSE requires it to be positive for the fitness to be defined"
    ],
    answer: 1,
    why: "Cancellation is the trap: errors of −2 and +2 average to 0. Squaring makes both count as 4."
  },
  {
    q: "What does elitism guarantee?",
    choices: [
      "That the population never changes",
      "That the best error in the population is non-increasing from one generation to the next",
      "That the algorithm reaches the global optimum",
      "That mutation is never needed"
    ],
    answer: 1,
    why: "Because the parents are available for selection alongside the children, the previous best can never be lost. It guarantees monotone improvement, not optimality — and it is also why the search can stall, which is why GAUR adds the 50% mutation restart."
  },
  {
    q: "GAUR applies mutation separately along three dimensions. Why?",
    choices: [
      "To make the code shorter",
      "Because constant, branch and operation locking are different schemes with different key widths (32-bit constants, 1-bit branch and operation keys)",
      "Because mutation must be applied three times per generation",
      "Because the three dimensions are independent in the fitness function"
    ],
    answer: 1,
    why: "GAUR, p.3: the three locking schemes are structurally different, so mutation is applied per dimension with its own rate, and bit position within a constant key controls exploration versus exploitation."
  },
  {
    q: "On which test case was the SMT attack faster than the GA attack?",
    choices: ["ARF6", "Motion2", "Waka1 (5.16 s versus 34.48 s)", "None — the GA was faster everywhere"],
    answer: 2,
    why: "Waka1 is the single counterexample in Table 1. The paper's abstract claim of being simply “faster” is over-general; the results text (“faster in most of the time”) is accurate."
  },
  {
    q: "With a 32-bit key and one-bit mutation, the model in this module predicts the number of generations grows roughly like:",
    choices: ["2^32", "n log n, about 32 × ln 32 ≈ 111 generations", "n², about 1,024", "a constant, independent of n"],
    answer: 1,
    why: "The harmonic sum Σ n/d from d = 1 to D gives n·H_D ≈ n ln D. That is why a search attack is plausible at all, even though the key space is 2^n."
  }
];
