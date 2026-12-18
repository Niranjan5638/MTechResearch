window.QUIZ = window.QUIZ || {};
window.QUIZ["m01"] = [
  {
    q: "Which statement correctly separates a combinational circuit from a sequential one?",
    choices: [
      "A combinational circuit contains gates; a sequential circuit contains only wires.",
      "A combinational circuit's output depends only on its present inputs; a sequential circuit's output also depends on stored state.",
      "A sequential circuit cannot contain logic gates.",
      "Combinational circuits are faster because they have no inputs."
    ],
    answer: 1,
    why: "That is the definition: memory (flip-flops/registers) is what makes a circuit sequential. Both kinds contain gates; both have inputs."
  },
  {
    q: "What does a register do at a clock edge?",
    choices: [
      "It computes the sum of its inputs continuously.",
      "It clears itself to zero.",
      "It copies its input to its stored value and holds that value until the next active edge.",
      "It changes the clock frequency."
    ],
    answer: 2,
    why: "A flip-flop samples its input on the active clock edge and holds the sampled value. That sampling is what turns continuous gate delays into discrete control steps."
  },
  {
    q: "You are told a design has been taken through logic synthesis. What do you now have that you did not have before?",
    choices: [
      "A netlist of gates and wires, instead of an RTL description.",
      "A C program describing the algorithm.",
      "A testbench with stimulus vectors.",
      "A printed circuit board layout."
    ],
    answer: 0,
    why: "Logic synthesis maps RTL onto gates (standard cells) and the nets between them: the netlist. Going from C to RTL is high-level synthesis, which is Module 02."
  },
  {
    q: "For a combinational function of 4 inputs, how many rows does the full truth table have, and why?",
    choices: ["8, because there are 4 inputs and 2 outputs", "16, because each of the 4 inputs is independently 0 or 1, giving 2⁴ combinations", "4, one per input", "It depends on the number of gates"],
    answer: 1,
    why: "The number of input vectors is 2ⁿ for n inputs. For n = 4 that is 16, independent of how many gates the function is built from."
  },
  {
    q: "Why is a scan chain a security concern?",
    choices: [
      "It makes the chip slower, which leaks timing information.",
      "It chains every flip-flop into a shift register that can be loaded and read out, so register contents — including secrets — can be observed.",
      "It removes the need for a clock.",
      "It converts a sequential circuit into a combinational one."
    ],
    answer: 1,
    why: "Design for test makes the internal state controllable and observable through the test port. That is exactly what makes testing cheap and what makes it a side channel; SRIL (p.1) defends against this."
  },
  {
    q: "An FSMD is best described as:",
    choices: [
      "a spreadsheet of wire delays",
      "a finite state machine plus a datapath: states, a reset state, inputs, variables, outputs, a next-state function and an update function",
      "a programming language for testbenches",
      "a type of logic gate"
    ],
    answer: 1,
    why: "That is the tuple the register-sharing paper uses (RSV, p.2). It is the standard formal model of a sequential circuit and the object that Module 04 proves things about."
  }
];
