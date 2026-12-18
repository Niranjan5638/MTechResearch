window.QUIZ = window.QUIZ || {};
window.QUIZ["m11"] = [
  {
    q: "A 32×32 image is convolved with a 3×3 kernel, stride 1, padding 1 on each side. The output is:",
    choices: ["30×30", "32×32", "34×34", "16×16"],
    answer: 1,
    why: "(32 + 2·1 − 3)/1 + 1 = 32. Padding p = (K−1)/2 keeps the size unchanged, which is the paper's rule D = (S−1)/2."
  },
  {
    q: "For the 5×5 image and vertical-edge kernel in this module, the output at position (0,0) is:",
    choices: ["−2", "0", "6", "−4"],
    answer: 0,
    why: "1·1 + 2·0 + 0·(−1) + 0·1 + 3·0 + 1·(−1) + 2·1 + 1·0 + 4·(−1) = 1 − 1 + 2 − 4 = −2. The code in the module reproduces it."
  },
  {
    q: "Leaky ReLU is used in this paper because:",
    choices: [
      "it is cheaper in hardware than ReLU",
      "plain ReLU has zero gradient for all negative inputs, so a unit stuck in the negative region stops learning; leaky ReLU keeps a small gradient (0.01·y)",
      "it makes the convolution linear",
      "it removes the need for pooling"
    ],
    answer: 1,
    why: "That is the dying-ReLU argument the paper gives (CNN, p.4). Whether leaky ReLU actually performs *better* than ReLU is a separate empirical question, and the paper that introduced it found them similar."
  },
  {
    q: "In the backpropagation example, y = −0.4 so the leaky branch applies. Compared with the y > 0 case, the gradient reaching the weight is:",
    choices: ["the same", "100× smaller, because the slope is 0.01 instead of 1", "100× larger", "zero"],
    answer: 1,
    why: "The derivative of leaky ReLU is 1 for y > 0 and 0.01 for y ≤ 0, so the gradient is scaled by 0.01 — a factor of 100."
  },
  {
    q: "In the CNN-IP paper, the facial signature is embedded into the design as:",
    choices: [
      "extra bits appended to the image data",
      "constraints on the register allocation table, so certain storage variables must go into distinct registers",
      "a comment in the Verilog source",
      "a checksum in the testbench"
    ],
    answer: 1,
    why: "The 84-bit signature is split across datapaths and encoded as edges between pairs of storage variables in the CIG, then embedded during register allocation (CNN, p.8–9). That is why it survives synthesis."
  },
  {
    q: "With ∇ = 2 and Ω = 84, TT = ∇^Ω equals:",
    choices: ["168", "84²", "1.93 × 10^25", "0.4577"],
    answer: 2,
    why: "2^84 ≈ 1.93 × 10^25, which matches the abstract's 1.93E+25. It is the size of the signature space, not a probability."
  },
  {
    q: "The printed Pc = (1 − 1/Ψ)^Ω differs from the standard probability-of-coincidence definition because:",
    choices: [
      "it uses the wrong base",
      "it computes the probability that a random design fails every constraint, whereas Pc is the probability that a random design passes as watermarked",
      "it should be linear in Ω",
      "there is no difference"
    ],
    answer: 1,
    why: "Under the standard binomial definition (Kahng et al. 2001), Pc ≈ p^Ω for independent constraints, i.e. the chance of a coincidental match. The printed expression is its complement in a strong sense, and the numerical difference at Ψ=108, Ω=84 is enormous."
  }
];
