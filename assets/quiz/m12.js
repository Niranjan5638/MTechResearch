window.QUIZ = window.QUIZ || {};
window.QUIZ["m12"] = [
  {
    q: "What makes GraphSAGE inductive rather than transductive?",
    choices: [
      "It uses fewer parameters",
      "It learns aggregator functions and weights that generate an embedding from a node's features and neighbourhood, so a node never seen in training can be embedded without retraining",
      "It works only on small graphs",
      "It trains a separate vector for every node"
    ],
    answer: 1,
    why: "That is the paper's central claim (GRAPH, p.1). Transductive methods optimise one vector per node, so a new node needs a new training run."
  },
  {
    q: "For node 4 in the module's graph (neighbours 2, 3, 5 with features [0,1], [1,1], [0,2]), the mean-aggregated neighbour vector is:",
    choices: ["[1, 4]", "[1/3, 4/3]", "[0.5, 1.5]", "[2, 0]"],
    answer: 1,
    why: "Sum = [0+1+0, 1+1+2] = [1, 4]; divide by 3 neighbours: [1/3, 4/3] ≈ [0.33, 1.33]. The widget computes the same value."
  },
  {
    q: "Why must the aggregator be permutation-invariant?",
    choices: [
      "Because graphs are always undirected",
      "Because a node's neighbours form a set with no natural order, so an order-dependent aggregator would give different embeddings for the same graph written differently",
      "Because it makes the model faster",
      "Because the loss function requires it"
    ],
    answer: 1,
    why: "GRAPH, p.5. Mean and max are invariant; an LSTM is not, which is why the paper feeds it a random permutation."
  },
  {
    q: "In the loss, the term −log σ(z_uᵀz_v) for a co-occurring node v:",
    choices: [
      "pushes the embeddings of u and v apart",
      "pushes the dot product of the embeddings of u and v up, i.e. makes true neighbours similar",
      "is a regulariser on the weights",
      "only applies to negative samples"
    ],
    answer: 1,
    why: "σ of a large dot product is near 1, so its log is near 0 — the loss is small when true neighbours are similar. The second term does the opposite for random nodes."
  },
  {
    q: "With K = 2, S₁ = 25 and S₂ = 10, how many nodes are touched per node in the batch, roughly?",
    choices: ["35", "2", "1 + 25 + 25×10 = 276", "25 × 10 = 250"],
    answer: 2,
    why: "One node, its 25 sampled neighbours, and up to 10 sampled neighbours each for those 25: 1 + 25 + 250 = 276. That fixed bound is the point of sampling (GRAPH, p.5)."
  },
  {
    q: "Theorem 1 establishes that:",
    choices: [
      "training always finds parameters that compute clustering coefficients",
      "there exists a parameter setting under which four rounds approximate clustering coefficients, given distinct node features — an expressiveness result",
      "GraphSAGE always beats GCN",
      "the loss function is convex"
    ],
    answer: 1,
    why: "It is an identifiability/expressiveness claim (GRAPH, p.9, p.18). The paper says explicitly that efficient learnability of those functions is future work and the required dimension is in principle O(|V|)."
  }
];
