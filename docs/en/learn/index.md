---
outline: [2, 3]
---

# ZK Fukuoka Zero-Knowledge Proofs Syllabus

* 2026/09/07
* Shigeichiro Yamasaki
* Last updated: December 19, 2026

::: info Draft syllabus
A proposed three-act, 15-session curriculum. Dates, instructors, and venues are to be determined. This is an English translation of the Japanese proposal.
:::

[Session index](./sessions) · [Topic index](./topics)

---

The following applied materials can be taken up after or alongside the 15-session core. They are not included in the core session count or learning objectives; each uses a concrete implementation to examine security and operational limits.

- [Build an ERC-20 transfer ZK rollup](../rollup/) — six development stages and runnable reference models.
- [Private-input AI inference with ZKML](../zkml/) — [runnable code and operation manual](../zkml/02-proof).
- [Privacy-preserving tips with a JPKI wallet](../tipping/).
- [Reduce stored personal data with ZK attribute proofs](../data-minimization/).


## Design principles

Rather than building upward from tools (mathematical foundations), this curriculum follows three acts that **establish goals and motivations first, then assemble the tools**.

- **Act I (Goals and motivations):** Define why the technology is needed and what we want to achieve.
- **Act II (Tools):** Develop the language of mathematics, information theory, and cryptography needed to address the challenges introduced in Act I.
- **Act III (Integration):** Read actual protocols (Groth16 / PLONK / STARK) as answers to the challenges of Act I, including their origins and directions for further development.

By linking Act I with Act III, the curriculum maintains a sense of purpose throughout the technical learning in Act II.

---

## Act I: Goals and motivations (why this technology is needed) — Sessions 1–2 {#act-1}

### Session 1: What is a proof? — Background and formalization of interactive proofs {#session-1}

[Session 1 lecture](./session-01) · [Exercise](../exercises/session-01)

- Define the NP verifier paradigm using a language $L$, the proposition $x\in L$, and a witness. Introduce P, NP, NP-hardness and NP-completeness, PSPACE and PSPACE-completeness, and many-one reductions; explain the class inclusions and the open questions.
- Present Arthur–Merlin games and IP = PSPACE as results. Explain how interaction with an unrestricted prover can expand what a resource-bounded verifier can check without increasing the verifier's own computational resources.
- Introduce the cryptographic motivation in the GMR problem setting, using password authentication and graph isomorphism. The concrete graph-isomorphism protocol is studied in Session 2.
- Distinguish complexity-class relationships from cryptographic hardness assumptions, and note that P versus NP is unresolved and that classical and quantum computation can change hardness assessments.
- Connect the two motivations through interactive proof systems; define completeness and soundness and distinguish proofs from arguments.

### Session 2: Zero-knowledge and the generalization of witnesses {#session-2}

[Session 2 lecture](./session-02) · [Exercise](../exercises/session-02)

- Define a relation $R$, public input $x$, witness $w$, and proposition $x\in L_R$. Compare the verifier's view of a real interaction with a simulator's output as random variables, and define perfect, statistical, and computational zero-knowledge according to the distinguisher's capabilities.
- Use the graph-isomorphism protocol to compare real and simulated views. In the Schnorr authentication protocol, examine how the discrete-log witness and group operations support verification and extraction by rewinding accepted responses.
- Explain knowledge soundness as a property that accepted proofs of knowledge yield a valid witness. An extractor is a hypothetical device used in a security proof; distinguish its purpose from that of a simulator.
- Use the difference between Schnorr's algebraic relation and general computation to motivate arithmetization into checkable constraints or polynomials. Discuss verification cost and succinctness when computation is delegated.
- Organize proof systems along expressiveness and efficiency. Distinguish interaction from non-interaction, introduce the purpose of Σ protocols, and position Fiat–Shamir as a transformation from interactive to non-interactive protocols, including its limits.

| Relation | Interactive examples | Non-interactive examples | Reading succinctness |
| --- | --- | --- | --- |
| Algebraic relations | Schnorr, Chaum–Pedersen | Fiat–Shamir applied to suitable Sigma protocols | These relations admit short proofs; Fiat–Shamir itself is not proof compression |
| General NP relations | Interactive ZK constructions for general NP | Groth16 / PLONK / STARK | Assess proof size and verification cost relative to computation size separately from non-interactivity |

---

## Act II: Tools (the language needed to realize the goals) — Sessions 3–10 {#act-2}

Each session makes explicit both the cryptographic perspective (connections to security definitions and hardness assumptions) and the complexity-theoretic perspective (connections to complexity classes and the power of proofs), alongside the mathematical tools.

### Session 3: Polynomials for Representing Computation and Probabilistic Checking {#session-3}

[Session 3 lecture](./session-03) · [Exercise](../exercises/session-03)

- View a general computation as an arithmetic circuit or execution trace. Record its intermediate values, treat step-index/value pairs as an evaluation table, and motivate interpolation by a polynomial. Use integer and polynomial remainders to introduce finite fields and distinguish them from polynomial rings over those fields.
- Study polynomial division and remainders, root bounds, Lagrange interpolation, and Vandermonde matrices; relate coefficient and evaluation representations. Introduce Reed–Solomon codes as polynomial-evaluation encodings, with basic examples of errors, erasures, and minimum distance.
- Use roots, vanishing polynomials, and divisibility to preview how QAP combines pointwise arithmetic constraints into a polynomial condition. The full arithmetization of circuits using R1CS/QAP/AIR is covered in Session 4.
- Introduce local queries in IOPs and their completeness and soundness requirements. Explain FRI as proximity testing to low-degree polynomial evaluation tables, using a 1024-point, degree-at-most-255 example and even/odd folding; develop the full protocol in Session 6.
- **Probability and complexity:** Derive the error bound and one-sided error of polynomial identity testing (PIT) from Schwartz–Zippel; compare sampling-set size, number of tests, and computational cost. Connect the result to soundness checks in PCPs and IOPs.

### Session 4: Arithmetization techniques and complexity theory {#session-4}

[Session 4 lecture](./session-04) · [Exercise](../exercises/session-04)

- Build on Session 3's arithmetic-circuit, execution-trace, and polynomial foundations; explain how Cook–Levin reduces NP decision problems to satisfiability, then connect circuit and execution-trace representations to constraints over public inputs, witnesses, and intermediate values.
- Derive R1CS as linear maps plus quadratic constraints over a finite field; study matrix dimensions, sparsity, Booleanity, and range constraints.
- Compare R1CS-to-QAP interpolation and divisibility by a vanishing polynomial with AIR execution traces, transition constraints, and boundary constraints.
- Trace a balance-of-deposits-and-withdrawals example through R1CS/QAP and AIR, including integer range constraints and wraparound modulo the field.

### Session 5: Error-correcting codes and the information-theoretic perspective {#session-5}

[Session 5 lecture](./session-05) · [Exercise](../exercises/session-05)

- Build on the Reed–Solomon code introduced in Session 3; derive rate, minimum distance, the Singleton bound, error correction, and erasure recovery.
- **Information-theoretic perspective:** Compute the capacity of a q-ary symmetric channel using entropy and compare it with the Hamming sphere-packing bound for worst-case errors.
- Work through a small-field Berlekamp–Welch decoding example, then distinguish unique-decoding and list-decoding guarantees.

### Session 6: Low-degree testing and soundness amplification {#session-6}

[Session 6 lecture](./session-06) · [Exercise](../exercises/session-06)

- Extend the Session 3 introduction by formalizing low-degree testing as proximity to a Reed–Solomon code. Use examples to see why interpolation or a Merkle commitment alone does not establish low degree.
- Trace FRI’s even/odd decomposition, finite-field folds, consistency checks between layers, and final degree test. Distinguish query counts, proof communication, and authentication paths.
- **Cryptographic perspective:** Study conditions for soundness amplification, the union bound, rewinding, and the forking lemma; do not multiply error probabilities without checking independence.

### Session 7: Elliptic curves and pairings {#session-7}

[Session 7 lecture](./session-07) · [Exercise](../exercises/session-07)

- Study elliptic-curve groups and bilinear pairings $e:G_1\times G_2\to G_T$, then connect the pairing’s product-checking capability to Groth16.
- **Cryptographic perspective:** Distinguish the problem statements and models for discrete logarithm, q-SDH, and KEA; understand what a reduction proves and what remains an assumption.
- Distinguish curves, group elements, and scalars, using BN254 and BLS12-381 as implementation examples.

### Session 8: Polynomial commitments and the theory of cryptographic commitments {#session-8}

[Session 8 lecture](./session-08) · [Exercise](../exercises/session-08)

- Define binding and hiding separately and introduce opening a polynomial evaluation.
- Work through KZG’s SRS, quotient polynomial, and pairing verification with a small-field example; confirm that the basic construction does not automatically provide hiding or zero knowledge.
- Separate the roles of Merkle-tree binding to a table, FRI low-degree proximity, and evaluation opening in FRI-based commitments; compare their assumptions and communication.

### Session 9: The Fiat–Shamir transform and the strengths and weaknesses of the ROM {#session-9}

[Session 9 lecture](./session-09) · [Exercise](../exercises/session-09)

- Derive Fiat–Shamir challenges from cryptographic hash-function outputs on the transcript; study hash inputs, challenge derivation, and message order.
- **Cryptographic perspective:** Examine ROM proofs, query-driven search, and the CGH counterexample; explain why interactive IP soundness does not automatically carry over to a non-interactive protocol.
- Distinguish public-coin and private-coin IPs, and why IP = PSPACE does not imply arbitrary short non-interactive proofs.

### Session 10: The PCP theorem and the IOP framework — a complexity-theoretic synthesis {#session-10}

[Session 10 lecture](./session-10) · [Exercise](../exercises/session-10)

- Read the PCP theorem with its random-bit, query, completeness, and soundness parameters; note that notation varies across sources.
- Compare the proof-access models of PCP, IP, and IOP; position FRI as an IOPP and polynomial commitments as an implementation of oracle access.
- **Complexity-theoretic perspective:** Survey the gap reductions from local PCP tests to hardness of approximation, and organize arithmetization, IOPs, commitments, and Fiat–Shamir by role and scope. Sumcheck is previewed in Session 1 and treated in detail in Session 15.

---

## Act III: Integration — origins and future directions — Sessions 11–15 {#act-3}

### Session 11: Groth16 {#session-11}

[Session 11 lecture](./session-11) · [Exercise](../exercises/session-11)

- Follow the QAP divisibility relation through Groth16 proof generation and verification; understand how pairings check multiplicative relations.
- Distinguish circuit-specific trusted setup, proof-time randomness, and public-input processing. The proof has three group elements, while public-input processing still has cost.
- Separate completeness and perfect zero knowledge from knowledge soundness, analyzed in the original paper’s generic bilinear group model; do not attribute it only to q-SDH.

### Session 12: PLONK {#session-12}

[Session 12 lecture](./session-12) · [Exercise](../exercises/session-12)

- Contrast Groth16’s circuit-specific keys with a universal, updatable SRS and circuit-specific preprocessing.
- Introduce PLONKish selector polynomials and gate constraints, then study copy constraints, the permutation/grand-product check, and its random challenges.
- Evaluate custom gates across expressiveness, constraint degree, columns, and openings. Distinguish the original KZG-based PLONK from variants.

### Session 13: STARK {#session-13}

[Session 13 lecture](./session-13) · [Exercise](../exercises/session-13)

- Read an AIR/FRI/Merkle/Fiat–Shamir construction as a sequence: transition and boundary constraints, composition polynomial, low-degree proximity, authenticated openings, and non-interactivity.
- **Security and cost:** Separate proximity, table consistency, binding to public inputs, and any masking; study a model for estimating proof size and verifier work.
- Distinguish transparency, setup assumptions, and quantum-security assumptions. A construction using cryptographic hash functions alone does not automatically provide zero knowledge or post-quantum security.

### Session 14: An integrated perspective — moving between Acts I–III {#session-14}

[Session 14 lecture](./session-14) · [Exercise](../exercises/session-14)

- Treat completeness, soundness, knowledge soundness, and zero knowledge as separate guarantees; compare the construction and assumptions needed by each system.
- Compare arithmetization, commitments, non-interactivity, setup, and public-input costs; identify the conditions behind proof-size and verification-cost claims.
- Connect hardness assumptions to their security models, and explain design choices without reducing them to a single security ranking.

### Session 15: Directions for further development {#session-15}

[Session 15 lecture](./session-15) · [Exercise](../exercises/session-15)
- Study recursive proof composition and curve cycles; distinguish Nova’s relaxed-R1CS folding, IVC, and compression.
- Study how GKR uses sumcheck to reduce propositions layer by layer. Distinguish the verifier-cost result of the original GKR protocol from prover-cost improvements that depend on the specific construction.
- **Applications and research directions:** Distinguish Ethereum L2 ZK rollups from L1 zkEVM goals and execution proofs. Treat EIP-8025 as a dated proposal snapshot, distinguishing optional supplementary proofs from continued re-execution.
- Organize research across expressiveness, proof size, verification cost, prover cost, setup, and security.

---

## Supplementary materials

[Prerequisites and supplementary resources](./foundations) — preparation targets, a self-check, finite-field exercises and a reading guide for beginners. All 15 lecture manuscripts are available.
