window.QUIZ = window.QUIZ || {};
window.QUIZ["m10"] = [
  {
    q: "Which stage of the HLS flow is NOT one the paper names as a place where Trojans are inserted?",
    choices: ["scheduling", "allocation", "mux-interconnect design", "scan-chain insertion after fabrication"],
    answer: 3,
    why: "The paper names scheduling, allocation and the mux-interconnect design stage (HTD, p.1). Scan-chain insertion happens later in the physical/test flow and is the subject of Module 09, not this paper."
  },
  {
    q: "A hand-written RTL feature in this paper is:",
    choices: [
      "a learned embedding of the netlist",
      "a structural property counted or flagged from the RTL, such as 'a comparator exists' or 'a multiplexer output feeds another multiplexer'",
      "a power trace",
      "a row of the truth table"
    ],
    answer: 1,
    why: "The 21 features are counts and flags extracted by a parser (HTD, p.3). The classifier is learned; the features are designed by hand — which is exactly what a GNN approach would try to replace."
  },
  {
    q: "A node has 4 Trojan and 4 clean samples. Its Gini impurity is:",
    choices: ["0", "0.25", "0.5", "1"],
    answer: 2,
    why: "G = 1 − (0.5² + 0.5²) = 1 − 0.5 = 0.5. A pure node would be 0; the maximum for two classes is 0.5."
  },
  {
    q: "Splitting on a feature produces children with Gini 0 and 0, of sizes 4 and 4, from a parent with Gini 0.5. The gain is:",
    choices: ["0", "0.25", "0.5", "1.0"],
    answer: 2,
    why: "Weighted child impurity = (4/8)·0 + (4/8)·0 = 0, so the gain is 0.5 − 0 = 0.5. That is the f1 split in the module's example."
  },
  {
    q: "Of 20 designs, 4 are Trojan. The detector flags 5, of which 3 are Trojan. Precision and recall are:",
    choices: ["precision 0.85, recall 0.85", "precision 0.60, recall 0.75", "precision 0.75, recall 0.60", "precision 1.0, recall 0.75"],
    answer: 1,
    why: "Precision = TP/(TP+FP) = 3/5 = 0.60; recall = TP/(TP+FN) = 3/4 = 0.75. Accuracy would be 17/20 = 0.85, which is why quoting accuracy alone hides the false positives."
  },
  {
    q: "The abstract claims 'zero false positives' while the results report average accuracy 0.95–0.96. The honest reading is:",
    choices: [
      "the results contradict the abstract, so the paper is wrong",
      "both can be true if every error is a false negative, but the paper's reported aggregate metrics do not demonstrate the zero-false-positive claim",
      "accuracy and false positives are the same quantity",
      "the tables must be misprinted"
    ],
    answer: 1,
    why: "Accuracy below 1 means some misclassification; whether those are false positives or false negatives is not settled by an aggregate accuracy. The claim is unverified rather than false."
  }
];
