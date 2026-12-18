window.QUIZ = window.QUIZ || {};
window.QUIZ["m02"] = [
  {
    q: "In a data-flow graph, what does an edge represent?",
    choices: ["A wire that already exists in the netlist", "A value produced by one operation and consumed by another, i.e. an ordering constraint", "The clock signal", "A multiplexer control input"],
    answer: 1,
    why: "Nodes are operations, edges are data dependencies. The edge says the producer must run before the consumer — nothing more. Independent nodes have no edge and may run in the same cycle."
  },
  {
    q: "With unlimited resources, the length of an ASAP schedule equals:",
    choices: ["the number of operations in the graph", "the number of functional units allocated", "the number of nodes on the longest dependency chain (the critical path)", "the number of registers"],
    answer: 2,
    why: "No schedule can be shorter than its longest dependency chain, and ASAP achieves it when resources are unlimited. In the module's graph that is 4 steps (o1→o3→o4→o5)."
  },
  {
    q: "Why is the mapping from variables to registers not one-to-one?",
    choices: [
      "Because registers are cheaper than variables",
      "Because HLS tools share a register among variables whose live ranges do not overlap, to reduce register count",
      "Because each variable needs two registers",
      "Because the mapping is randomised by the tool"
    ],
    answer: 1,
    why: "Register optimisation is the point of allocation and binding: two variables that are never live at the same time can share one register. RSV (p.1) states the mapping is therefore not bijective, and both carrier-based and value-based optimisation produce this."
  },
  {
    q: "A design has variables with live ranges x[0,3], y[2,5], z[4,6]. What is the minimum number of registers?",
    choices: ["1", "2", "3", "6"],
    answer: 1,
    why: "At step 4 both y and z are alive (2 registers needed); x and z never overlap (x ends at 3, z starts at 4), so x and z share, and y needs its own. Max simultaneous liveness is 2, so 2 registers."
  },
  {
    q: "Which task decides that a particular addition will be executed by the second adder instance?",
    choices: ["scheduling", "binding", "design space exploration", "logic synthesis"],
    answer: 1,
    why: "Scheduling puts the operation in a cycle; binding assigns it to a specific functional unit. The two are coupled but distinct."
  },
  {
    q: "In the CNN paper, K = 3 kernels each with unrolling factor UF = 2 gives:",
    choices: ["3 datapaths", "6 datapaths, computing two output pixels in parallel per kernel", "2 datapaths", "84 datapaths"],
    answer: 1,
    why: "Unrolling replicates the datapath; three kernels times an unrolling factor of two gives six datapaths and two parallel output pixels per kernel (CNN, p.8, p.11)."
  }
];
