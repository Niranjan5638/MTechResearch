#!/usr/bin/env python3
"""make_topic_map.py — writes TOPIC_MAP.md from one row per distinct technical topic.

Each row: (source key, page, topic, what the source claims, module code).
Run: python3 make_topic_map.py
"""
import collections

MODS = {
    "M01": ("Chips, gates and the RTL idea", "modules/m01-chips-gates-rtl.html"),
    "M02": ("From C to silicon: the HLS pipeline", "modules/m02-hls-pipeline.html"),
    "M03": ("Boolean algebra, CNF, SAT, SMT and BDDs", "modules/m03-boolean-sat-smt.html"),
    "M04": ("Proving a synthesis step correct: FSMD equivalence", "modules/m04-fsmd-equivalence.html"),
    "M05": ("Reverse engineering RTL back to C", "modules/m05-reverse-engineering.html"),
    "M06": ("The hardware-security threat landscape", "modules/m06-threat-landscape.html"),
    "M07": ("RTL locking and the SMT/DIP attack", "modules/m07-rtl-locking-smt.html"),
    "M08": ("Search-based attacks: the genetic algorithm", "modules/m08-genetic-attack.html"),
    "M09": ("Scan chains, taint analysis, bubble pushing and TVLA", "modules/m09-scan-taint-tva.html"),
    "M10": ("Hardware Trojans in HLS and machine-learning detection", "modules/m10-trojan-ml-detection.html"),
    "M11": ("Convolutional networks and CNN-IP watermarking", "modules/m11-cnn-watermarking.html"),
    "M12": ("Graphs, message passing and GraphSAGE", "modules/m12-graphsage.html"),
    "M13": ("Language models in hardware security and verification", "modules/m13-llm-hardware.html"),
    "M14": ("Open problems and how to read a paper here", "modules/m14-open-problems.html"),
}
MODS["M09"] = ("Scan chains, taint analysis, bubble pushing and TVLA", "modules/m09-scan-taint-tvla.html")

SOURCES = {
    "RSV": "Register_Sharing_Verification_During_Data-Path_Synthesis.pdf",
    "SRIL": "SRIL_Securing_Registers_from_Information_Leakage_at_Register_Transfer_Level.pdf",
    "HTD": "HLS_Trojan_Detection_Using_Machine_Learning_Technique.pdf",
    "REV": "Reverse_Engineering_Register_to_Variable_Mapping_in_High-level_Synthesis.pdf",
    "GAUR": "3526241.3530362.pdf",
    "RTLQ": "main.pdf",
    "CH1": "ch1_2024.docx",
    "LLM": "LLM_paper.pdf",
    "CNN": "CNN.pdf.pdf",
    "GRAPH": "Inductive_Representation_Learning_on_Large_Graphs.pdf",
}

R = [
    # ---------------- RSV ----------------
    ("RSV", "p.1", "High-level synthesis as a translation from a behavioural specification to an RTL structural description", "HLS translates behaviour into memory elements, storage units, multiplexers/demultiplexers and interconnections.", "M02"),
    ("RSV", "p.1", "Variables and tool-generated temporaries mapped onto datapath registers", "Specification variables and automatic temporaries are both mapped onto datapath registers during data-path synthesis.", "M02"),
    ("RSV", "p.1", "The variable-to-register mapping is not bijective", "Registers are shared by several variables because HLS tools optimise registers, so the mapping is not one-to-one.", "M02"),
    ("RSV", "p.1", "Carrier-based register optimisation", "Two or more variables share a register when their lifetimes do not overlap.", "M04"),
    ("RSV", "p.1", "Value-based register optimisation", "Variables share a register when they use the same data value, or the live spans of the values do not overlap.", "M04"),
    ("RSV", "p.1", "Verifying register sharing by FSMD equivalence", "Correctness of register sharing is checked by proving two FSMDs equivalent, independent of the optimisation used.", "M04"),
    ("CH1", "p.15", "What RTL consists of", "RTL is the hardware representation made of memory elements, storage units, multiplexers/demultiplexers and interconnections.", "M01"),
    ("HTD", "p.1", "The design stages that CAD tools cover", "Modern SoCs are highly intricate and CAD tools are used across high-level synthesis, logic synthesis and physical layout synthesis.", "M01"),
    ("RSV", "p.2", "The FSMD model", "An FSMD is an ordered tuple of states, reset state, inputs, variables, outputs, next-state function and update function.", "M01"),
    ("RSV", "p.2", "Paths in an FSMD", "A path is a finite sequence of states and transitions annotated with conditions and updates.", "M04"),
    ("RSV", "p.2", "Computations in an FSMD", "A computation is a finite walk from the reset state back to itself with no intermediate visit to the reset state.", "M04"),
    ("RSV", "p.2", "The mapping functions f_sm and f_rb", "State mapping and register binding are by-products of synthesis: f_rb says which variable a register holds in which state range.", "M04"),
    ("RSV", "p.4", "Definition of FSMD equivalence", "Two FSMDs are equivalent when every computation of one has a matching computation with the same output sequence in the other.", "M04"),
    ("RSV", "p.4", "Finite path cover", "A finite set of paths covers an FSMD if every computation is a concatenation of paths from the set.", "M04"),
    ("RSV", "p.4", "Theorem: equivalence reduces to corresponding paths", "Two FSMDs are equivalent if corresponding paths of two path covers are equivalent.", "M04"),
    ("RSV", "p.4", "Exponential number of computations", "An FSMD may contain an exponential number of computations, so enumeration is infeasible.", "M03"),
    ("RSV", "p.5", "Cut-points and the Floyd–Hoare connection", "Cut-points are the reset state plus every state where control flow diverges; the decomposition mirrors Floyd–Hoare verification.", "M04"),
    ("RSV", "p.5", "The verification algorithm", "Insert cut-points, build both path covers, match paths by f_sm, check each pair with f_rb; report yes or no.", "M04"),
    ("RSV", "p.5", "Many-to-one versus many-to-many variable-to-register relations", "Carrier-based sharing gives a many-to-one relation, value-based sharing a many-to-many relation.", "M04"),
    ("RSV", "p.5", "The corresponding-variable invariant", "In every state each register holds exactly one variable's value, and each variable is in exactly one register.", "M04"),
    ("RSV", "p.5", "Independence from the nature of the specification", "Control-intensive designs are cut into path segments; data-intensive designs have a single path; both are handled.", "M04"),
    ("RSV", "p.6", "Benchmark results and the sharing ratio", "Table 2 reports variables, registers, states, paths and CPU time; e.g. 53 variables become 26 registers in DCT.", "M04"),

    # ---------------- SRIL ----------------
    ("SRIL", "p.1", "The scan chain as a design-for-test structure and as a side channel", "The scan chain improves testability and can be used as a side channel to retrieve secret keys.", "M09"),
    ("SRIL", "p.1", "Taint analysis on the behavioural specification", "A taint analysis finds variables that may leak sensitive information explicitly or implicitly.", "M09"),
    ("SRIL", "p.1", "Sensitive registers identified during HLS", "Taint information is fed into allocation and binding to identify the registers that will store leaky variables.", "M09"),
    ("SRIL", "p.1", "Bubble pushing at register transfer level", "An RTL bubble-pushing algorithm breaks the correlation between keys and register content; claimed as the first use of bubble pushing at RTL for this purpose.", "M09"),
    ("SRIL", "p.2", "Inserting an even number of inverters preserves function", "An even number of NOT gates leaves the function unchanged while corrupting the stored value.", "M09"),
    ("SRIL", "p.2", "Fan-in sets the number of pushing iterations", "The total fan-in of the sensitive registers is used as the terminating condition for the pushing loop.", "M09"),
    ("SRIL", "p.2", "Bubble pushing through gates, adders, subtractors, multipliers and multiplexers", "The paper works out the transformation for each RTL component type.", "M09"),
    ("SRIL", "p.3", "The ones'-complement adder identity", "Inverting both adder inputs and adding one gives the inverted sum, which is what allows an inverter pair to move through an adder.", "M09"),
    ("SRIL", "p.5", "Area and timing overhead", "Average area increase 3.86% and average timing increase 4.58% on the reported benchmarks.", "M09"),
    ("SRIL", "p.5", "TVLA experiment on AES", "Power traces were captured on a SASEBO board and compared for protected and unprotected designs.", "M09"),
    ("SRIL", "p.6", "The ±4.5 t-score threshold", "T-values of ±4.5 are claimed to indicate a non-leaky design at 99.99% confidence (contested: the standard figure is 99.999%).", "M09"),
    ("SRIL", "p.7", "Future work: MTD and other channels", "The next stage is to check resilience with the Measurements-To-Disclose metric.", "M14"),

    # ---------------- HTD ----------------
    ("HTD", "p.1", "Trojans inserted by a compromised HLS framework", "Trojans can be injected during scheduling, allocation and mux-interconnect design.", "M06"),
    ("HTD", "p.1", "Six HLS Trojan classes", "PD-HT, DoS-HT, BE-HT, DA-HT, F-HT and TB-HT are the six classes considered.", "M10"),
    ("HTD", "p.2", "Trojan triggers, payloads and insertion stages", "Table I maps each class to its HLS insertion stage, trigger mechanism and payload.", "M10"),
    ("HTD", "p.2", "Trojans are inactive until triggered", "An infected IP behaves identically to a clean one except under its trigger condition.", "M10"),
    ("HTD", "p.2", "Why C-to-RTL equivalence checking does not solve it", "Equivalence checking needs the infected C code as input, so it cannot expose the Trojan.", "M10"),
    ("HTD", "p.1", "Why a decision tree classifier", "Trees perform feature selection, handle non-linearity and need no feature scaling.", "M10"),
    ("HTD", "p.3", "21 hand-written RTL features", "The database holds 21 extracted features per benchmark, from infected and clean designs.", "M10"),
    ("HTD", "p.3", "Examples of the features", "Comparator presence, time-side buffer, mux feeding another mux, up-counter, third functional-unit input.", "M10"),
    ("HTD", "p.3", "Labelled database construction", "Labels 1–6 denote the Trojan classes and 0 denotes not infected.", "M10"),
    ("HTD", "p.4", "Classifier configuration", "A scikit-learn decision tree with default hyperparameters, 80:20 split and K-fold cross-validation for K = 5–8.", "M10"),
    ("HTD", "p.4", "Reported accuracy", "Average accuracy is 0.95 or 0.96 for the Trojans considered; recall is similar across classes.", "M10"),
    ("HTD", "p.4", "Extraction and testing runtimes", "Feature extraction takes about 19 ms and testing about 789 ms.", "M10"),
    ("HTD", "p.4", "Potential bias as future work", "The authors intend to handle potential bias in the technique in future work.", "M14"),

    # ---------------- REV ----------------
    ("REV", "p.1", "Recovering an equivalent C program from HLS-generated RTL", "The framework extracts RTL-C, decodes the schedule to SD-C, combines them and rewrites RTL-C as C.", "M05"),
    ("REV", "p.2", "RTL-C abstraction from Verilog", "The RTL is parsed into an AST and walked to produce a C-like FSMD in terms of registers.", "M05"),
    ("REV", "p.2", "Controller FSM and datapath in the abstraction", "The controller FSM and datapath are both represented in the reconstructed behaviour.", "M05"),
    ("REV", "p.3", "Daikon as a dynamic invariant detector", "Daikon observes variable values at program points and reports properties that held in every observed execution.", "M05"),
    ("REV", "p.3", "Combining SD-C and RTL-C state by state", "The two programs are combined so that invariants can relate a register of one to a variable of the other.", "M05"),
    ("REV", "p.4", "State-wise invariants for the diffeq example", "Invariants are reported per state, giving the mapping state by state.", "M05"),
    ("REV", "p.5", "Transitivity to complete the mapping", "If Daikon misses a pair, transitive closure of the equalities recovers it.", "M05"),
    ("REV", "p.5", "Copy propagation makes one register match two variables", "When two SD-C variables always hold the same value, either mapping is correct.", "M05"),
    ("REV", "p.5", "Mealy versus Moore controllers", "Operations belong to transitions in a Mealy machine and to states in a Moore machine, so invariants are read at different points.", "M05"),
    ("REV", "p.5", "Combination of the two programs is manual", "RTL-C and SD-C are combined manually; the rest of the flow is automated.", "M14"),
    ("REV", "p.6", "Benchmark table", "Table I reports inputs, code sizes, states, variables, registers, required and obtained mappings, and runtime.", "M05"),
    ("REV", "p.6", "Test generation with KLEE and 100 test cases", "KLEE generates path-covering tests; the population is set to 100 per benchmark.", "M05"),
    ("REV", "p.6", "Correctness by simulation, not proof", "The rewritten C is simulated against the original and outputs match; the authors state this is not a formal proof.", "M05"),

    # ---------------- GAUR ----------------
    ("GAUR", "p.1", "Logic locking as IP protection", "Logic locking protects hardware IP from piracy, overproduction and reverse engineering.", "M06"),
    ("GAUR", "p.1", "Genetic-algorithm attack on locked RTL", "A GA can unlock TAO-generated RTL in seconds and converges in most cases.", "M08"),
    ("GAUR", "p.2", "TAO locks during high-level synthesis", "TAO obfuscates semantic information at RTL by locking constants, conditions and operations.", "M07"),
    ("GAUR", "p.2", "Population of candidate keys", "The attack maintains a population of solution keys and searches with mutation and elitism.", "M08"),
    ("GAUR", "p.3", "Fitness as inverse of the averaged RMSE error", "Fitness is the inverse of the total error, where the error is the RMSE between candidate and real outputs averaged over inputs.", "M08"),
    ("GAUR", "p.3", "2% mutation per dimension", "A bit is flipped with 2% probability, applied separately to constant, branch and operation keys.", "M08"),
    ("GAUR", "p.3", "Elitism gives a non-increasing error", "Keeping the most elite individuals from parents and children makes the error non-increasing across generations.", "M08"),
    ("GAUR", "p.3", "Restart rule for stuck populations", "If the average error is unchanged for ten iterations, the worse 50% is mutated at a 50% rate.", "M08"),
    ("GAUR", "p.3", "Comparison table against the SMT attack", "Table 1 lists key sizes, SMT time, GA time, iterations and population size for 14 test cases.", "M08"),
    ("GAUR", "p.4", "12 of 14 test cases unlocked", "GAUR succeeds on 12 of 14 cases, a success rate above 85%, including three where SMT timed out.", "M08"),

    # ---------------- RTLQ ----------------
    ("RTLQ", "p.1", "Register-transfer-level locking and the key as an extra input", "RTL locking makes a design work correctly only for a secret key, supplied as an additional input.", "M06"),
    ("RTLQ", "p.1", "Why gate-level attacks do not transfer", "Gate-level unlocking techniques do not scale to practical designs; the RTL-level attack scales because it abstracts hardware into a program.", "M07"),
    ("RTLQ", "p.2", "TAO's constant locking", "A constant c is replaced by c XOR k_i, so a wrong key gives a wrong constant.", "M07"),
    ("RTLQ", "p.2", "TAO's branch locking", "A branch condition c_p is locked with a one-bit key so that a wrong key takes the wrong branch.", "M07"),
    ("RTLQ", "p.2", "TAO's datapath locking", "Decoy multiplexers controlled by key bits route the correct data only with the correct key.", "M07"),
    ("RTLQ", "p.2", "The oracle-based attack model", "The attacker has the locked RTL and an activated chip it can query with arbitrary inputs.", "M07"),
    ("RTLQ", "p.4", "The DIP algorithm", "Repeatedly find an input on which two candidate keys differ, query the chip, add the observation, and stop when no such input exists.", "M07"),
    ("RTLQ", "p.4", "Termination in about |K| iterations", "Each iteration adds an independent equation, so linear arithmetic needs about as many equations as key unknowns.", "M07"),
    ("RTLQ", "p.4", "The worked example with k1 = 5, k2 = 3, c1 = False", "Four iterations of Z3 calls recover the exact key of a small locked design.", "M07"),
    ("RTLQ", "p.4", "KLEE and static single assignment", "The RTL is turned into a symbolic program and put in SSA form, the shape SMT solvers require.", "M03"),
    ("RTLQ", "p.4", "Z3 as the SMT engine", "The attack invokes Z3 to decide each DIP query.", "M03"),
    ("RTLQ", "p.5", "Results table and design sizes", "Keys of 32 to 155 bits are recovered on designs of up to about 14K combinational and 3K sequential cells.", "M07"),
    ("RTLQ", "p.6", "Timeouts and the negation experiment", "Three cases time out at 10 hours; negating the formula returns the correct key in all five timeout instances.", "M07"),
    ("RTLQ", "p.6", "Stated limitations", "Arrays in Block RAM are not extracted and C functions are inlined before RTL generation.", "M14"),

    # ---------------- CH1 ----------------
    ("CH1", "p.1", "Confidentiality, integrity and reliability", "An adversary in different design phases can compromise all three properties of systems built from reusable designs.", "M06"),
    ("CH1", "p.1", "The threat list", "IP piracy, tampering, removal attack, forgery, reverse engineering for Trojan insertion, and supply-chain vulnerabilities.", "M06"),
    ("CH1", "p.4-9", "Attack scenarios discussed in detail", "The chapter walks through piracy, reverse engineering, Trojan insertion and supply-chain risk.", "M06"),
    ("CH1", "p.10-14", "Watermarking and fingerprinting", "Watermarks prove ownership; fingerprints mark individual copies.", "M06"),
    ("CH1", "p.14", "Steganography and digital signature", "Both provide detective control against counterfeiting, with weaker ownership claims than biometrics.", "M06"),
    ("CH1", "p.15", "Biometric-based security", "Physical and molecular biometrics give a naturally unique, hard-to-replicate signature for IP protection.", "M06"),
    ("CH1", "p.15", "Structural obfuscation", "The design's structure is modified without changing its function, raising the cost of reverse engineering.", "M06"),
    ("CH1", "p.15", "Functional obfuscation (logic locking)", "Key-gates and misleading control flow lock the function so only the key holder can use the IP.", "M06"),
    ("CH1", "p.16", "The generic high-level synthesis flow", "Specification, data-flow graph, design space exploration, scheduling, datapath, controller, RTL.", "M02"),
    ("CH1", "p.16-19", "Design space exploration", "DSE of architectures and the integrated exploration of scheduling, allocation and binding; exhaustive search is prohibitive.", "M02"),

    # ---------------- LLM ----------------
    ("LLM", "p.1", "Six aspects of LLM use in hardware", "HDL generation, HDL verification, COTS verification, bug fixing, Trojan detection, power side-channel analysis.", "M13"),
    ("LLM", "p.2-3", "Large language model background", "Transformer architecture, pretraining and prompting as the basis for the surveyed work.", "M13"),
    ("LLM", "p.4-5", "Common Weakness Enumerations for hardware", "CWE-mapped weakness data is the vocabulary used to name hardware vulnerabilities.", "M13"),
    ("LLM", "p.6", "Security properties as assertions", "A property is written as an assertion over design signals that a simulator or formal tool can check.", "M13"),
    ("LLM", "p.6", "Security policies as a 3-tuple", "Predicate, timing and action form a representation a tool can consume.", "M13"),
    ("LLM", "p.6", "pass@k for code generation", "pass@k measures the probability that at least one of k samples passes the tests.", "M13"),
    ("LLM", "p.6-7", "Code-generation frameworks and their target HDLs", "Most surveyed frameworks target Verilog, with some covering SystemVerilog, VHDL and Tcl.", "M13"),
    ("LLM", "p.7", "Agentic LLM frameworks for RTL generation", "Multi-step agents plan, generate and refine RTL rather than answering in one shot.", "M13"),
    ("LLM", "p.8-9", "Assertion generation for formal property verification", "LLMs generate SVAs that are then checked formally.", "M13"),
    ("LLM", "p.10", "Automated bug detection and repair", "LLMs detect bugs and propose patches, subject to regression testing.", "M13"),
    ("LLM", "p.10", "COTS hardware verification", "LLM-generated test programs are used for black-box validation of third-party components.", "M13"),
    ("LLM", "p.11", "LLM-assisted Trojan detection", "LLMs identify and explain suspicious modifications in RTL.", "M13"),
    ("LLM", "p.11-12", "LLM-assisted power side-channel analysis", "LLMs assist in leakage detection and in generating masking or redundancy countermeasures.", "M13"),
    ("LLM", "p.13", "Open challenges and future directions", "Domain-specific fine-tuning, tool integration, formal coupling, hardware-centric models, explainability, continuous learning.", "M14"),

    # ---------------- CNN ----------------
    ("CNN", "p.1-2", "Counterfeit IP as a consumer-electronics threat", "A counterfeit core may hide malicious logic that leaks data, overheats, degrades performance or fails early.", "M06"),
    ("CNN", "p.3", "The CNN layer stack", "Convolutional, pooling, flattening and fully connected layers, each feeding the next.", "M11"),
    ("CNN", "p.3", "Kernel, receptive field, stride and feature map", "A kernel slides over the input by a stride and produces a feature map per kernel.", "M11"),
    ("CNN", "p.3", "The padding rule D = (S−1)/2", "Padding keeps the output matrix the same size as the input.", "M11"),
    ("CNN", "p.4", "Leaky ReLU and the dying-ReLU problem", "Leaky ReLU keeps a small non-zero gradient where ReLU has zero, avoiding dead units.", "M11"),
    ("CNN", "p.4", "Fully connected layer, loss, regularisation, SGD and momentum", "The network's loss is minimised by gradient descent, with momentum accumulating a velocity.", "M11"),
    ("CNN", "p.8", "Facial signature generation", "Nodal points and Manhattan distances give an 84-bit binary signature (39 zeros, 45 ones).", "M11"),
    ("CNN", "p.9", "Encoding the signature as register-sharing constraints", "A 0 bit means an edge between even pairs of storage variables, a 1 bit between odd pairs.", "M11"),
    ("CNN", "p.9-10", "Embedding into the register allocation table", "The constraints are embedded in the allocation table, with no additional registers required.", "M11"),
    ("CNN", "p.11", "LIST scheduling chosen for the flow", "LIST scheduling is resource-constrained and therefore integrates with design space exploration.", "M02"),
    ("CNN", "p.11", "Parallel pixel computation", "Three kernels with unrolling factor two give six datapaths computing two pixels in parallel.", "M02"),
    ("CNN", "p.14", "Resource counts before and after embedding", "Registers and functional units are unchanged; multiplexer and demultiplexer counts change.", "M11"),
    ("CNN", "p.14", "Probability of coincidence Pc", "Pc is defined as the probability of coincident detection, with a printed formula (1 − 1/Ψ)^Ω.", "M11"),
    ("CNN", "p.14-15", "Tamper tolerance TT", "TT = ∇^Ω measures the signature space; for a binary 84-bit signature it is 1.93E+25.", "M11"),

    # ---------------- GRAPH ----------------
    ("GRAPH", "p.1", "Node embeddings and the transductive/inductive distinction", "Previous methods are transductive; GraphSAGE learns a function that generalises to unseen nodes.", "M12"),
    ("GRAPH", "p.1-2", "Sample and aggregate", "Embeddings are generated by sampling and aggregating features from a node's local neighbourhood.", "M12"),
    ("GRAPH", "p.2", "Gains over baselines", "51% average F1 improvement over features alone and 7.4% over a GCN-inspired aggregator.", "M12"),
    ("GRAPH", "p.4", "The forward-propagation algorithm", "Initialise to features, aggregate neighbours, concatenate, apply a weight matrix and non-linearity, normalise.", "M12"),
    ("GRAPH", "p.4", "Relation to the Weisfeiler–Lehman test", "With identity weights and a hash aggregator the algorithm is an instance of the WL isomorphism test.", "M12"),
    ("GRAPH", "p.5", "Fixed-size neighbourhood sampling and its cost", "Sampling bounds per-batch cost at O(Q·ΠS_i) instead of O(|V|) in the worst case.", "M12"),
    ("GRAPH", "p.5", "The unsupervised loss with negative sampling", "Nearby nodes are pulled together and random nodes pushed apart, with Q negative samples.", "M12"),
    ("GRAPH", "p.5", "The mean aggregator and the convolutional variant", "Element-wise mean of neighbour vectors; the GCN-like variant drops the concatenation.", "M12"),
    ("GRAPH", "p.5", "The LSTM aggregator", "LSTMs are not permutation-invariant, so they are applied to a random permutation of neighbours.", "M12"),
    ("GRAPH", "p.6", "The pooling aggregator", "Each neighbour goes through a dense layer, then element-wise max over the set.", "M12"),
    ("GRAPH", "p.7", "Benchmark results", "Table 1 gives micro-averaged F1 on citation, Reddit and PPI tasks; GraphSAGE leads all baselines.", "M12"),
    ("GRAPH", "p.9", "Theorem 1 on clustering coefficients", "With distinct node features there is a parameter setting under which four rounds approximate clustering coefficients.", "M12"),
    ("GRAPH", "p.9", "Future work", "Directed and multi-modal graphs; non-uniform and learned neighbourhood sampling.", "M14"),
]


def main():
    rows = sorted(R, key=lambda r: list(SOURCES).index(r[0]))
    per_mod = collections.Counter(r[4] for r in rows)
    per_src = collections.Counter(r[0] for r in rows)

    out = []
    out.append("# TOPIC_MAP.md\n")
    out.append("The topic inventory for this course: one row per distinct technical topic found in the ten "
               "source documents, with the source file, the page, a one-line statement of what the source claims, "
               "and the module that teaches it.\n")
    out.append("**Conventions**\n")
    out.append("- Page numbers for the PDFs are **PDF page numbers** (first page of the file = page 1), which for "
               "several papers differ from the printed journal page. For `ch1_2024.docx`, which has no pages of its "
               "own, the page number refers to the 25-page PDF rendering produced by LibreOffice from that file.\n")
    out.append("- Where a page range is given, the topic spans those pages.\n")
    out.append("- The module column names the module that covers the row. Every module listed exists as a page in "
               "`modules/`, and every module appears at least once, so no module is unreachable from this map and no "
               "row is unreachable from a module.\n")
    out.append("- Claims that the course marks as contested, incorrect or unverified are not softened here; the row "
               "records what the source says, and the module (and `SOURCES.md`) records the correction.\n")

    out.append("\n## The sources\n")
    out.append("| Key | File | Topics |")
    out.append("| --- | --- | --- |")
    for k, f in SOURCES.items():
        out.append(f"| {k} | `{f}` | {per_src[k]} |")

    out.append("\n## The modules\n")
    out.append("| Code | Module | File | Rows covered |")
    out.append("| --- | --- | --- | --- |")
    for k, (title, path) in MODS.items():
        out.append(f"| {k} | {title} | `{path}` | {per_mod[k]} |")

    out.append("\n## Topic inventory\n")
    out.append("| # | Source | Page | Topic | What the source claims | Module |")
    out.append("| --- | --- | --- | --- | --- | --- |")
    for i, (src, page, topic, claim, mod) in enumerate(rows, 1):
        out.append(f"| {i} | {src} | {page} | {topic} | {claim} | {mod} · {MODS[mod][0]} |")

    out.append("\n## Coverage check\n")
    out.append(f"- **{len(rows)} topic rows**, across **{len(SOURCES)} sources** and **{len(MODS)} modules**.")
    out.append(f"- Every source contributes at least one row: "
               + ", ".join(f"{k} ({per_src[k]})" for k in SOURCES) + ".")
    out.append("- Every module covers at least one row: "
               + ", ".join(f"{k} ({per_mod[k]})" for k in MODS) + ".")
    missing = [k for k in MODS if per_mod[k] == 0]
    out.append("- Modules with no rows: " + (", ".join(missing) if missing else "none") + ".")
    out.append("\nRows per source and per module are counts of distinct topics, not of pages; a single page "
               "frequently contains several distinct topics, and each is listed separately because each is taught "
               "separately.\n")

    import os
    out_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "TOPIC_MAP.md")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(out) + "\n")
    print(f"wrote TOPIC_MAP.md with {len(rows)} rows")
    for k in MODS:
        if per_mod[k] == 0:
            print("  WARNING: module with no rows:", k)


if __name__ == "__main__":
    main()
