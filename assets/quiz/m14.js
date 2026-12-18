window.QUIZ = window.QUIZ || {};
window.QUIZ["m14"] = [
  {
    q: "Which question should you ask first about a paper in this field?",
    choices: [
      "How many citations does it have?",
      "What is the artefact — a verification method, a defence, an attack, a detector or a survey?",
      "What language is it written in?",
      "How long is the results section?"
    ],
    answer: 1,
    why: "The artefact determines what evidence to expect. An attack needs a threat model and a success rate; a verification method needs a correctness statement and an assumption list."
  },
  {
    q: "Why is the limitations paragraph the most valuable part of a paper for a new researcher?",
    choices: [
      "It is usually the shortest",
      "Because each stated limitation is an opening: a problem the authors themselves consider unsolved, with their own framing and citation",
      "Because it contains the results",
      "Because it lists the references"
    ],
    answer: 1,
    why: "Every row of Table 14.1 comes from such a sentence. Deriving a question from a stated limitation keeps you from inventing a problem the field has already solved."
  },
  {
    q: "Which source in this syllabus states no limitation at all?",
    choices: ["RTLQ", "CH1 (the introductory chapter)", "GRAPH", "GAUR"],
    answer: 1,
    why: "CH1 is an introductory survey chapter; its closing section summarises significance rather than open problems (CH1, p.20). Saying so is more honest than inventing a limitation for it."
  },
  {
    q: "To distinguish two accuracies near 0.95 with a difference of 0.05 at 80% power and α = 0.05, you need roughly:",
    choices: ["20 test designs", "76 test designs", "304 test designs", "7,600 test designs"],
    answer: 2,
    why: "n ≈ 16·p(1−p)/Δ² = 16 × 0.0475 / 0.0025 = 304. The 0.01 difference in the same table needs about 7,600."
  },
  {
    q: "A paper reports a defence that adds no registers and no functional units, and concludes 'zero design overhead'. What should you check?",
    choices: [
      "Nothing — the claim is specific",
      "Whether other resources changed: multiplexer and demultiplexer counts, wiring, and latency, which are also design overhead",
      "Whether the authors are from a university",
      "Whether the paper was published recently"
    ],
    answer: 1,
    why: "This is the Module 11 case: registers and functional units are unchanged, but interconnect counts change. 'Zero overhead' should be read as 'zero overhead in the resources I measured'."
  },
  {
    q: "Which of these is NOT one of the four things a defensible claim needs?",
    choices: [
      "a question that follows from a stated limitation",
      "a metric that measures exactly that question",
      "a baseline evaluated under identical conditions",
      "a large number of citations to recent papers"
    ],
    answer: 3,
    why: "Question, metric, baseline and error bar. Citations help a reader find context; they do not make a claim defensible."
  }
];
