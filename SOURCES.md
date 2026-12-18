# SOURCES.md

Every source used in this course, with the page ranges taken from each attached file and a URL for every external source. Where an external source contradicts an attached one, both are listed and the corrected statement is given.

## Conventions

- Page numbers for the PDFs are **PDF page numbers** (the first page of the file is page 1). For several of these papers this differs from the printed journal page — for example `SRIL...pdf` has 7 PDF pages but printed pages 492–498 — and the PDF number is used throughout the site so that a claim can be found in the file you were given.
- `ch1_2024.docx` has no pages of its own. Its page numbers refer to the **25-page PDF rendering** produced by converting the file with LibreOffice (`soffice --headless --convert-to pdf ch1_2024.docx`). Section numbers are given alongside so the claim can be found either way.
- Every external source below was used to check a specific claim made by an attached document, or to supply a definition the course derives. Each has a URL.

## 1. The ten attached documents

### RSV — Register sharing verification

**File:** `Register_Sharing_Verification_During_Data-Path_Synthesis.pdf` (6 pp.)
C. Karfa, C. Mandal, D. Sarkar, C. Reade, "Register Sharing Verification During Data-path Synthesis", ICCTA 2007.

Pages used: p.1 (abstract; introduction: non-bijective mapping, carrier- and value-based optimisation, FSMD equivalence approach, independence from the optimisation mechanism); p.2 (FSMD tuple; M₁ and M₂ as the input and output of the data-path synthesis phase; the mapping function f<sub>rb</sub>; paths; computations; the DIFFEQ example); p.3 (the phase does not change the FSMD structure); p.4 (Definition 3 equivalence, Definition 4 finite path cover, Theorem 1, the exponential number of computations, f<sub>rb</sub> as tuples ⟨variable, start, end⟩); p.5 (cut-points, Floyd–Hoare connection, the verification algorithm, §4.1 carrier versus value based, §4.2 data- versus control-intensive); p.6 (Table 2 benchmark data; conclusion).

Used in modules: 01, 02, 04.

### SRIL — Securing registers from information leakage

**File:** `SRIL_Securing_Registers_from_Information_Leakage_at_Register_Transfer_Level.pdf` (7 pp.)
P. Panigrahi, V. R. Rao, T. B. Singha, C. Karfa, "SRIL: Securing Registers from Information Leakage at Register Transfer Level".

Pages used: p.1 (abstract; scan chain as side channel; taint analysis; sensitive registers; RTL bubble pushing; negligible overhead); p.2 (taint information into allocation and binding; Algorithm 1; components covered); p.3 (transformation identities, including ¬(a+b) = ¬a + ¬b + 1); p.4 (Table I benchmark characteristics; Table II register-content corruption); p.5 (average area overhead 3.86%, timing overhead 4.58%; AES TVLA setup on SASEBO); p.6 (t-score discussion; ±4.5 threshold and confidence figure — **contested**, see §3); p.7 (conclusion; future work on MTD).

Used in modules: 01, 06, 09.

### HTD — HLS Trojan detection using machine learning

**File:** `HLS_Trojan_Detection_Using_Machine_Learning_Technique.pdf` (5 pp.)
A. Anshul, A. Sengupta, "HLS Trojan Detection Using Machine Learning Technique", *IEEE Embedded Systems Letters* 18(3), 2026, pp. 203–207.

Pages used: p.1 (abstract — including the **unverified** zero-false-positive claim, see §3; decision-tree motivation; the six Trojan classes); p.2 (Table I: classes, insertion stages, triggers, payloads; Trojans inactive until triggered; why C-to-RTL equivalence checking does not solve it); p.3 (per-class features; the 21-feature database with labels 1–6 and 0; feature-extraction pseudocode); p.4 (Table II comparison with prior work; Table III detection status and time; ~19 ms extraction, ~789 ms testing; 80:20 split; K-fold for K = 5–8; average accuracy 0.95–0.96; conclusion and future work on bias).

Used in modules: 03, 06, 10.

### REV — Reverse engineering register-to-variable mapping

**File:** `Reverse_Engineering_Register_to_Variable_Mapping_in_High-level_Synthesis.pdf` (6 pp.)
M. Abderehman, R. Gupta, C. Karfa, "Reverse Engineering Register to Variable Mapping in High-level Synthesis".

Pages used: p.1 (framework overview: RTL-C, SD-C, Daikon, rewrite; the non-bijective mapping); p.2 (RTL-C extraction from Verilog with pyverilog, breadth-first; controller FSM and datapath; the RTL-C FSMD); p.3 (Daikon as dynamic invariant detection; combining SD-C and RTL-C state-wise); p.4 (state-wise invariants for diffeq); p.5 (Example 2 transitivity; Example 3 copy propagation; Mealy and Moore modelling; RTL-C and SD-C combined manually; benchmarks and tool chain); p.6 (Table I; KLEE test generation, 100 test cases; correctness by simulation, not formal proof; conclusion).

Used in modules: 02, 05.

### GAUR — Genetic-algorithm unlocking of RTL locking

**File:** `3526241.3530362.pdf` (4 pp.)
G. Gayari, C. Karfa, P. Guha, "GAUR: Genetic Algorithm based Unlocking of Register Transfer Level Locking", ACM 2022.

Pages used: p.1 (abstract; logic locking as IP protection; contributions; >85% success rate); p.2 (TAO background; population of solution keys; mutation and elitism; Algorithm 2); p.3 (fitness as inverse of averaged RMSE; 2% mutation per dimension; elitism; stuck-average restart at 50%; Table 1 with all 14 test cases); p.4 (12 of 14 cases; success rate above 85%).

Used in modules: 03, 06, 07, 08.

### RTLQ — Is register transfer level locking secure?

**File:** `main.pdf` (6 pp.)
Red team: C. Karfa, R. Chouksey. Blue team: C. Pilato, S. Garg, R. Karri. "Is Register Transfer Level Locking Secure?"

Pages used: p.1 (abstract; why the RTL attack scales; TAO); p.2 (TAO's constant, branch and datapath locking; the attack model with an oracle); p.4 (Algorithm 1; the DIP formula; termination argument; worked example k₁ = 5, k₂ = 3, c₁ = False; KLEE, SSA, Z3); p.5 (Table I: LOC, key bits, cell counts, iterations, time, RAM; "up to 155 bits"; up to 14K combinational and 3K sequential cells; 10-hour timeout); p.6 (timeouts and the negation experiment; stated limitations; conclusion — including the **inconsistent** 195-bit statement, see §3).

Used in modules: 03, 06, 07.

### CH1 — Introduction to HLS-based hardware security and trust

**File:** `ch1_2024.docx` (25 pp. as rendered)
A. Sengupta, R. Chaurasia, "Chapter 1: Introduction to High-Level Synthesis based Hardware Security and Trust: Goals and Challenges".

Pages used (PDF rendering of the .docx): p.1–2 (confidentiality/integrity/reliability; the threat list; motivation); p.4–9 (attack scenarios); p.10–14 (watermarking, fingerprinting, steganography, digital signature); p.15 (biometric security; structural obfuscation; functional obfuscation / logic locking; RTL as memory elements, storage units, multiplexers and interconnections); p.15–16 (exploiting the HLS framework); p.16–19 (§1.4.1 generic HLS flow; §1.4.2 design space exploration); p.20 (conclusion — no limitations stated).

Used in modules: 01, 02, 06, 14.

### LLM — LLMs for enhancing hardware security

**File:** `LLM_paper.pdf` (16 pp.)
S. Paria, S. Bhunia, "Harnessing the Power of LLMs for Enhancing Hardware Security", *SN Computer Science* 7:218, 2026. DOI [10.1007/s42979-026-04799-8](https://doi.org/10.1007/s42979-026-04799-8).

Pages used: p.1 (abstract: the six aspects; manual HDL development is error-prone; zero-trust supply chain); p.2–3 (LLM background); p.4–5 (CWEs); p.6 (Listing 1 security property as an assertion; Listing 2 the 3-tuple policy; pass@k; the "excel" claim — **overstated**, see §3); p.6–7 (framework comparison tables and target HDLs); p.7 (agentic frameworks); p.8–9 (assertion generation for FPV); p.10 (bug repair; COTS verification); p.11–12 (Trojan detection; power side-channel analysis); p.13 (challenges, future directions, potential opportunities); p.14 (conclusion, data availability, declarations).

Used in modules: 13, 14.

### CNN — Secured convolutional layer IP core

**File:** `CNN.pdf.pdf` (16 pp.)
A. Sengupta, R. Chaurasia, "Secured Convolutional Layer IP Core in Convolutional Neural Network Using Facial Biometric", *IEEE Transactions on Consumer Electronics* 68(3), 2022, pp. 291–306.

Pages used: p.1 (abstract: Pc up to 47% lower, TT = 1.93E+25, "zero design overhead" — **overstated**, see §3); p.2 (counterfeit IP consequences); p.3 (layer stack; kernel, receptive field, stride, feature map; padding rule D = (S−1)/2); p.4 (leaky ReLU; the dying-ReLU argument and the "performs better" claim — **not supported**, see §3; fully connected layer; loss; regularisation; gradient descent, SGD, momentum, equations 4–13); p.8 (signature steps; 84 bits, 39 zeros and 45 ones; six 14-bit parts); p.9 (encoding rule; register allocation table; control steps C0–C10); p.10 (no extra register; stated challenges); p.11 (demonstration: 86×124 image, three 3×3 kernels, two pixels in parallel; 2×2 max pooling with stride 2); p.14 (Table V resource counts; Table VI Pc comparison; Table VII reductions; equations 20–21 for Pc and TT); p.15 (TT definition, ∇ and Ω).

Used in modules: 02, 06, 11.

### GRAPH — Inductive representation learning on large graphs

**File:** `Inductive_Representation_Learning_on_Large_Graphs.pdf` (19 pp.)
W. L. Hamilton, R. Ying, J. Leskovec, "Inductive Representation Learning on Large Graphs", NeurIPS 2017 (arXiv:1706.02216).

Pages used: p.1 (abstract; inductive framing; node embeddings); p.2 (transductive limitations; 51% and 7.4% gains; ~100× inference cost of the baseline); p.3 (related work: GCN, Planetoid); p.4 (Algorithm 1; Weisfeiler–Lehman connection); p.5 (neighbourhood sampling and O(Q·ΠS<sub>i</sub>) cost; loss with negative sampling; symmetry requirement; mean aggregator; LSTM aggregator; non-uniform samplers as future work); p.6 (pooling aggregator; K = 2, S₁ = 25, S₂ = 10; baselines; ReLU); p.7 (Table 1 F1 scores; dataset statistics); p.8 (gains over DeepWalk+features; runtime; Wilcoxon signed-rank test and its limitations; follow-up-work footnote); p.9 (Theorem 1 and interpretation; conclusion; directed/multi-modal graphs and non-uniform sampling as future work); p.18 (Theorem 1 restated for x<sub>v</sub> ∈ ℝ<sup>d</sup>; identifiability versus learnability; O(|V|) dimension).

Used in modules: 12, 14.

## 2. External sources used for verification

| # | Source | Used to verify | URL |
| --- | --- | --- | --- |
| E1 | D. D. Gajski, L. Ramachandran, "Introduction to high-level synthesis", *IEEE Design & Test of Computers* 11(4), 1994, pp. 44–54 | Definitions of allocation, scheduling and binding; that variables not alive simultaneously can share a register; compatibility-graph partitioning; resource- versus time-constrained scheduling | https://ieeexplore.ieee.org/document/329454/ |
| E2 | G. S. Tseitin, "On the complexity of derivation in propositional calculus" (1968; English translation 1970) | The linear-size equisatisfiable CNF encoding built by giving each subformula its own variable | https://doi.org/10.1007/978-1-4899-5327-8_25 |
| E3 | M. Davis, G. Logemann, D. Loveland, "A machine program for theorem-proving", *Communications of the ACM* 5(7), 1962, pp. 394–397 | The DPLL procedure: unit propagation and branching | https://doi.org/10.1145/368273.368557 |
| E4 | R. E. Bryant, "Graph-Based Algorithms for Boolean Function Manipulation", *IEEE Transactions on Computers* C-35(8), 1986, pp. 677–691 | Reduced ordered BDDs are canonical; worst-case size is exponential in the number of arguments | https://doi.org/10.1109/TC.1986.1676819 |
| E5 | L. de Moura, N. Bjørner, "Z3: An Efficient SMT Solver", TACAS 2008 | What an SMT solver adds: theories of arithmetic, bit-vectors, arrays, uninterpreted functions | https://doi.org/10.1007/978-3-540-78800-3_24 |
| E6 | P. Subramanyan, S. Ray, S. Malik, "Evaluating the Security of Logic Encryption Algorithms", HOST 2015 | The original SAT/DIP attack; equivalence classes of keys; 418 of 441 encrypted circuits decrypted within 10 hours | https://doi.org/10.1109/HST.2015.7140252 · preprint: https://cse.iitk.ac.in/users/spramod/papers/host15.pdf |
| E7 | H. M. Kamali, K. Z. Azar, F. Farahmandi, M. Tehranipoor, "Advances in Logic Locking: Past, Present, and Prospects", IACR ePrint 2022/260 | What logic locking protects against; that high-level locking leaks information and is vulnerable to SMT attacks; GNN-based attacks on locked circuits | https://eprint.iacr.org/2022/260 |
| E8 | M. Tehranipoor, F. Koushanfar, "A Survey of Hardware Trojan Taxonomy and Detection", *IEEE Design & Test of Computers* 27(1), 2010 | Trojan taxonomy (physical, activation, action); Trojans are inactive until triggered; manufacturing-fault tests cannot guarantee detection | https://doi.org/10.1109/MDT.2010.7 |
| E9 | B. Yang, K. Wu, R. Karri, "Scan Based Side Channel Attack on Dedicated Hardware Implementations of Data Encryption Standard", ITC 2004 | That a scan chain can recover a DES key, and with how few plaintexts | https://doi.org/10.1109/TEST.2004.1386969 · preprint: https://eprint.iacr.org/2004/083.pdf |
| E10 | Rambus (Cryptography Research), "Test Vector Leakage Assessment (TVLA): Derived Test Requirements with AES" | Welch's t-test formulation; the ±4.5 threshold and its confidence level; repeating on independent data sets | https://www.rambus.com/wp-content/uploads/2015/08/TVLA-DTR-with-AES.pdf |
| E11 | ISO/IEC 17825 (preview) and an analysis of it, IACR ePrint 2022/229 | The standardised general statistical test procedure; threshold and sample size; family-wise error rate concerns | https://webstore.ansi.org/preview-pages/ISO/preview_ISO+IEC+17825-2024.pdf · https://eprint.iacr.org/2022/229.pdf |
| E12 | M. D. Ernst, J. H. Perkins, P. J. Guo, S. McCamant, C. Pacheco, M. S. Tschantz, C. Xiao, "The Daikon system for dynamic detection of likely invariants", *Science of Computer Programming* 69(1–3), 2007, pp. 35–45 | Dynamic invariant detection; about 75 candidate properties; the null-hypothesis test; accuracy depends on the test cases | https://doi.org/10.1016/j.scico.2007.01.015 · preprint: https://homes.cs.washington.edu/~mernst/pubs/daikon-tool-scp2007.pdf |
| E13 | A. B. Kahng, J. Lach, W. H. Mangione-Smith, S. Mantik, I. L. Markov, M. Potkonjak, P. Tucker, H. Wang, G. Wolfe, "Constraint-based watermarking techniques for design IP protection", *IEEE TCAD* 20(10), 2001 | The standard definition of probability of coincidence Pc and its binomial form — used to identify the contested Pc formula in the CNN paper | https://doi.org/10.1109/43.952740 · preprint: http://web.cs.ucla.edu/~miodrag/papers/Kahng_TCAD_01.pdf |
| E14 | A. L. Maas, A. Y. Hannun, A. Y. Ng, "Rectifier Nonlinearities Improve Neural Network Acoustic Models", 2013 | The leaky ReLU definition (slope 0.01) and the finding that leaky and standard ReLU perform similarly | https://ai.stanford.edu/~amaas/papers/relu_hybrid_icml2013_final.pdf |
| E15 | scikit-learn documentation, "Decision Trees" and "Cross-validation" | Gini impurity and entropy as split criteria; weighting children by node size; why evaluation should not rest on a single split | https://scikit-learn.org/stable/modules/tree.html · https://scikit-learn.org/stable/modules/cross_validation.html |
| E16 | T. N. Kipf, M. Welling, "Semi-Supervised Classification with Graph Convolutional Networks", ICLR 2017 | The GCN propagation rule that GraphSAGE's mean aggregator approximates; the transductive setting | https://arxiv.org/abs/1609.02907 |
| E17 | J. Gilmer, S. S. Schoenholz, P. F. Riley, O. Vinyals, G. E. Dahl, "Neural Message Passing for Quantum Chemistry", ICML 2017 | The general message-passing formulation of which GraphSAGE is an instance | https://arxiv.org/abs/1704.01212 |
| E18 | M. Liu, N. Pinckney, B. Khailany, H. Ren, "VerilogEval: Evaluating Large Language Models for Verilog Code Generation", ICCAD 2023 | pass@k applied to Verilog; 156 HDLBits problems; GPT-4 at 43.5% pass@1 and 58.9% pass@10 on the human-written set | https://arxiv.org/abs/2309.07544 |
| E19 | M. Chen et al., "Evaluating Large Language Models Trained on Code", 2021 | The unbiased pass@k estimator; why match-based metrics do not track functional correctness | https://arxiv.org/abs/2107.03374 |

## 3. Claims marked contested, incorrect, overstated or unverified

Nine items. For each, the source's wording is kept visible, the external evidence is given, and the corrected statement is stated. Nothing is quietly dropped.

| # | Source and page | The claim as printed | Status and correction | Module |
| --- | --- | --- | --- | --- |
| 1 | **SRIL**, p.6 | "A large t-score obtained in the TVLA indicates the sets to have been extracted from the same population." | **Incorrect — reversed.** A large \|t\| means the two sets are distinguishable, which is evidence of leakage. Corrected: "a small \|t\| (below threshold) is consistent with the same population; a large \|t\| indicates a detectable difference." Verified against E10 and E11. | 09 |
| 2 | **SRIL**, p.6 | \|±4.5\| indicates a non-leaky design "with 99.99% confidence". | **Imprecise.** The two-sided tail at 4.5 is about 6.8 × 10⁻⁶, i.e. 99.999%, which is how the TVLA documentation (E10) states it. The threshold is right; the confidence figure is one nine short. | 09 |
| 3 | **RTLQ**, p.6 (against Table I on p.5) | The conclusion says the attack recovered "up to 3K sequential cells and 195 key bits". | **Internal inconsistency.** Table I's maximum is 155 key bits and p.5's methodology also says "up to 155 bits". Corrected: "keys of up to 155 bits on designs of up to about 3K sequential cells." | 07 |
| 4 | **CNN**, p.14, equation 20 | Pc = (1 − 1/Ψ)^Ω, described as the probability of coincident detection. | **Contested — departs from the standard definition.** The printed expression is the probability that a random design fails *all* Ω constraints. The established definition (E13) is the probability that a non-watermarked design carries the mark by chance, a binomial that reduces to about p^Ω. At Ψ = 108, Ω = 84 the two differ by about 170 orders of magnitude. The paper's internal comparisons may still hold because every row uses the same formula; the absolute values are not comparable with other papers. | 11 |
| 5 | **CNN**, p.1 and p.10 (against Table V, p.14) | "zero design overhead"; "no extra register is required". | **Overstated.** Registers and functional units are unchanged, but the multiplexer and demultiplexer counts change (e.g. 8×1 multiplexers 4 → 8 for kernel 1). Corrected: "no additional registers or functional units; interconnect counts change." | 11 |
| 6 | **CNN**, p.4 | "Therefore leaky ReLU performs better than ReLU." | **Not supported by the source it comes from.** E14, which introduced leaky ReLU, reports that leaky and standard ReLU networks perform similarly, with leaky units converging slightly faster. Corrected: "leaky ReLU removes the dying-ReLU failure mode by construction; whether it performs better is task-dependent." | 11 |
| 7 | **GAUR**, p.1 | "Our GA based attack is faster as compared to the SAT/SMT based attack." | **Over-generalised.** On 8 of the 9 test cases where both methods succeeded the GA was faster, but on Waka1 the SMT attack took 5.16 s against the GA's 34.48 s (GAUR, p.3, Table 1). Corrected: "faster on most test cases; one case favours the solver." | 08 |
| 8 | **HTD**, p.1 | "high detection accuracy with zero false positives". | **Unverified from the paper's own tables.** Table IV reports averaged accuracy of 0.95–0.96; a per-class false-positive count is not reported. The claim is compatible with the numbers (all errors could be false negatives) but is not demonstrated by them. | 10 |
| 9 | **LLM**, p.6 | Prompt-based LLMs "excel in generating RTL code". | **Needs qualifying.** E18 reports the best general model at 43.5% pass@1 and 58.9% pass@10 on human-written problems. Corrected: "generate correct RTL for a large minority of small problems at the first attempt; iteration against a checker raises this substantially." | 13 |

## 4. Things this course could not verify

- **The SRIL threat model.** Whether the attacker is assumed to possess the bubble-pushed netlist is not stated in the paper. If the attacker does, the transformation is invertible. Marked **unverified** in Module 09.
- **The HTD false-positive claim.** Not contradicted, not evidenced (item 8 above).
- **The GAUR convergence theory.** The paper reports empirical convergence; the harmonic-sum model in Module 08 is this site's own crude estimate, not the paper's.

## 5. Derivations and arithmetic that are this site's own

Marked in each module's citation list, and collected here so nothing is mistaken for a source's result:

- Module 02: the register-count table and the 3-register assignment from live ranges.
- Module 03: the DPLL trace on four clauses; the ROBDD node count for (a ∧ b) ∨ c.
- Module 04: the symbolic simulation of one diffeq path pair, including the illustrative register names R1–R3.
- Module 05: the coincidence-probability arithmetic (2^−32N).
- Module 06: the expected number of brute-force trials, (N+1)/2.
- Module 07: the |K|-equations argument and the "79×" comparison between two rows of Table I.
- Module 08: the harmonic-sum generation estimate; the elitism monotonicity proof; the fitness worked example.
- Module 09: the 4-bit verification of ¬(a+b) = ¬a + ¬b + 1; the 6.8 × 10⁻⁶ tail probability.
- Module 10: the Gini table; the confusion-matrix example.
- Module 11: the hand convolution; the backpropagation numbers; solving (1 − 1/Ψ)^84 = 0.4577 for Ψ; the 10⁻¹⁷⁰ comparison.
- Module 12: the aggregation arithmetic; the loss arithmetic; the permutation-invariance checks.
- Module 13: the attention derivation; the pass@k arithmetic.
- Module 14: the sample-size table.
