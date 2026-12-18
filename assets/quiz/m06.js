window.QUIZ = window.QUIZ || {};
window.QUIZ["m06"] = [
  {
    q: "Which three security properties does the chapter say an adversary can compromise?",
    choices: ["speed, area, power", "confidentiality, integrity, reliability", "testability, yield, cost", "availability, anonymity, auditability"],
    answer: 1,
    why: "CH1, p.1. A leaked key breaks confidentiality; a wrong result breaks integrity; early failure breaks reliability. Keeping them separate tells you which countermeasure class is relevant."
  },
  {
    q: "What is the difference between watermarking and fingerprinting?",
    choices: [
      "Watermarking is digital, fingerprinting is analogue",
      "A watermark identifies the owner; a fingerprint is a per-buyer mark, so a leaked copy shows who leaked it",
      "They are the same thing with different names",
      "Fingerprinting only works on software"
    ],
    answer: 1,
    why: "Both are ownership-related, but the fingerprint is unique per recipient, which is what lets you trace a specific leak (CH1, p.10–14)."
  },
  {
    q: "Logic locking is best classified as:",
    choices: [
      "structural obfuscation",
      "functional obfuscation: key-gates make the design work only with the correct key",
      "a side-channel countermeasure",
      "a Trojan detection method"
    ],
    answer: 1,
    why: "The chapter separates structural obfuscation (change the structure, keep the function) from functional obfuscation, also called logic locking, which locks the function behind a key (CH1, p.15)."
  },
  {
    q: "For a uniformly random 20-bit key, the expected number of trials for a brute-force attacker is about:",
    choices: ["20", "2^10 ≈ 1,000", "2^19 ≈ 524,000", "2^40"],
    answer: 2,
    why: "E[trials] = (2^b + 1)/2 ≈ 2^(b−1). With b = 20 that is about 524,000. Note what it assumes: enumeration is the only attack."
  },
  {
    q: "Why is a hardware Trojan hard to catch with ordinary functional testing?",
    choices: [
      "Because Trojans are always analogue circuits",
      "Because the Trojan changes behaviour only under its trigger condition, so tests that never hit the trigger see a correct chip",
      "Because Trojans remove test logic",
      "Because test vectors are secret"
    ],
    answer: 1,
    why: "That is the point made in the HLS-Trojan paper (HTD, p.2–4): the infected IP behaves identically to the clean IP until triggered, so coverage of the trigger condition is what decides detection."
  },
  {
    q: "A defence paper reports a security metric but no threat model. What should you do as a reader?",
    choices: [
      "Accept the metric, since it is quantitative",
      "Treat the claim as uncheckable: without knowing what the attacker may read, query or change, the number cannot be interpreted",
      "Assume the strongest possible attacker",
      "Ignore the paper entirely"
    ],
    answer: 1,
    why: "The security claim is a claim about attacker cost. Without the attacker's capabilities stated, you cannot tell whether the number is a lower bound, an upper bound, or an assumption."
  }
];
