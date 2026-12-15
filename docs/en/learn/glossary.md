# Glossary

**Author: Shigeichiro Yamasaki (山崎重一郎)**<br>
Created: December 15, 2026<br>
Last updated: December 15, 2026

[Session index](./sessions) · [Topic index](./topics) · [Syllabus](./)

This page indexes key terms used in Sessions 1–4. Each definition is intentionally brief; follow the session link for the full explanation. In Japanese lesson manuscripts, an English term is shown only where it is first introduced across the course, rather than repeated at the beginning of each session.

## Session 1: Proofs and complexity theory

| Term | Definition | First introduced |
| --- | --- | --- |
| Proposition | A logical statement that can be evaluated as true or false. | [Session 1](./session-01) |
| Language | A set of encoded strings whose members are the yes-instances of a decision problem. | [Session 1](./session-01) |
| Witness | Auxiliary information that allows a verifier to check that a proposition holds. | [Session 1](./session-01) |
| Verifier | An algorithm that examines an input or protocol transcript and accepts or rejects it. | [Session 1](./session-01) |
| Polynomial-time many-one reduction | A polynomial-time map from one problem's inputs to another's that preserves yes/no answers. | [Session 1](./session-01) |
| P | The class of decision problems solvable by a deterministic polynomial-time algorithm. | [Session 1](./session-01) |
| NP | The class of problems whose yes-instances have polynomial-size witnesses checkable in polynomial time. | [Session 1](./session-01) |
| NP-complete | A problem in NP to which every problem in NP can be reduced in polynomial time. | [Session 1](./session-01) |
| PSPACE | The class of problems decidable with polynomially bounded working space. | [Session 1](./session-01) |
| Interactive proof system | A procedure in which a prover and verifier exchange messages and the verifier decides whether to accept the proposition. | [Session 1](./session-01) |
| Completeness | For a true proposition, an honest prover makes the verifier accept with high probability. | [Session 1](./session-01) |
| Soundness | For a false proposition, the probability that any dishonest prover makes the verifier accept is bounded. | [Session 1](./session-01) |
| Zero-knowledge | A property ensuring that an interaction reveals no extra information about the witness beyond the proposition's validity. | [Session 1](./session-01) |
| Proof / argument | A proof gives a guarantee against an unbounded prover; an argument gives a computational guarantee against a bounded prover. | [Session 1](./session-01) |
| Arthur–Merlin game | An interactive verification model using randomized questions and responses. | [Session 1](./session-01) |
| IP = PSPACE | The theorem that the class of problems decidable by interactive proofs equals PSPACE. | [Session 1](./session-01) |
| Graph isomorphism | A relation between graphs when a vertex bijection preserves both edges and non-edges. | [Session 1](./session-01) |

## Session 2: Zero-knowledge and witnesses

| Term | Definition | First introduced |
| --- | --- | --- |
| Relation | A specification of which pairs of public inputs and witnesses satisfy a condition. | [Session 2](./session-02) |
| Simulator paradigm | A definition of zero-knowledge that compares real interaction records with records generated without the witness. | [Session 2](./session-02) |
| View | The verifier's complete observation of the interaction, including its randomness and received messages. | [Session 2](./session-02) |
| Distinguisher | An algorithm that receives an observation and predicts which experiment produced it. | [Session 2](./session-02) |
| Perfect / statistical / computational zero-knowledge | Classes distinguished by exact equality, statistical closeness, or indistinguishability by efficient distinguishers. | [Session 2](./session-02) |
| Honest verifier | A verifier that follows the protocol's specified randomness and checking procedure. | [Session 2](./session-02) |
| Knowledge soundness | A property requiring that a prover who convinces the verifier sufficiently often can yield a valid witness to an extractor. | [Session 2](./session-02) |
| Extractor | A hypothetical algorithm used in definitions and security proofs to output a valid witness from a prover's execution. | [Session 2](./session-02) |
| Knowledge error | A baseline probability of acceptance that can be achieved without demonstrating knowledge of a witness. | [Session 2](./session-02) |
| Schnorr identification protocol | An interactive protocol that checks a discrete-log relation without revealing the secret exponent. | [Session 2](./session-02) |
| Special soundness | The property that valid responses to distinct challenges for the same commitment allow a witness to be computed. | [Session 2](./session-02) |
| Σ-protocol | A three-move interactive proof consisting of a commitment, a challenge, and a response. | [Session 2](./session-02) |
| Fiat–Shamir transform | A transformation that removes verifier interaction by deriving the challenge from prior messages and a cryptographic hash function. | [Session 2](./session-02) |
| Succinctness | The property that proof length and verification cost are small relative to the computation being proved. | [Session 2](./session-02) |
| Arithmetization | Translating a computation into an algebraic representation, such as a circuit or polynomial constraints, that can be checked. | [Session 2](./session-02) |
| R1CS (Rank-1 Constraint System) / QAP (Quadratic Arithmetic Program) / AIR (Algebraic Intermediate Representation) | Representative arithmetization formats for expressing computation constraints or execution traces. | [Session 2](./session-02) |

## Session 3: Polynomials for representing computation and probabilistic checking

| Term | Definition | First introduced |
| --- | --- | --- |
| Finite field | A finite set with field operations, including a multiplicative inverse for every nonzero element. | [Session 3](./session-03) |
| Polynomial ring | The algebraic structure consisting of polynomials over a specified coefficient field. | [Session 3](./session-03) |
| Arithmetic circuit | A computation represented by connected addition, multiplication, and other arithmetic gates. | [Session 3](./session-03) |
| Execution trace | A table recording the states or values of a computation step by step. | [Session 3](./session-03) |
| Evaluation table | A table listing selected input points and the values obtained by evaluating a polynomial at them. | [Session 3](./session-03) |
| Arithmetic constraint | A polynomial equation expressing the relationship between the inputs and output of a gate or computation step. | [Session 3](./session-03) |
| Assignment / residual | A tuple assigning values to wires, and the result of substituting those values into a constraint. | [Session 3](./session-03) |
| Lagrange interpolation | A method for constructing a polynomial through specified values at distinct points. | [Session 3](./session-03) |
| Lagrange basis polynomial | An interpolation polynomial that is 1 at one specified point and 0 at the other specified points. | [Session 3](./session-03) |
| Vandermonde matrix | A matrix representing the linear map from polynomial coefficients to evaluations at specified points. | [Session 3](./session-03) |
| Vanishing polynomial | A polynomial whose roots include every point in a specified set. | [Session 3](./session-03) |
| Factor theorem | A polynomial vanishes at a point $a$ exactly when it is divisible by $X-a$. | [Session 3](./session-03) |
| Residual polynomial | A polynomial whose values at constraint points reproduce the residuals of the arithmetic constraints. | [Session 3](./session-03) |
| Hadamard product | The vector product formed by multiplying entries at matching positions. | [Session 3](./session-03) |
| Reed–Solomon code | An error-correcting code whose codewords are evaluations of degree-bounded polynomials. | [Session 3](./session-03) |
| Symbol / length / dimension / alphabet | A field element in a codeword; the number of codeword positions; the polynomial's degrees of freedom; and the set of permitted symbols. | [Session 3](./session-03) |
| Multiplicative subgroup | A subset of the nonzero field elements closed under multiplication and containing the identity and inverses. | [Session 3](./session-03) |
| IOP (Interactive Oracle Proof) | A proof framework combining interaction with verifier queries to only part of a large message. | [Session 3](./session-03) |
| FRI (Fast Reed–Solomon IOP of Proximity) | An interactive proximity test for whether a table is close to an evaluation table of a low-degree polynomial. | [Session 3](./session-03) |
| Proximity testing | A test that considers how far an object is from the set of objects satisfying a property. | [Session 3](./session-03) |
| Low-degree testing | A test of whether a submitted evaluation table agrees or is close to the evaluation table of a polynomial within a degree bound. | [Session 3](./session-03) |
| Hamming distance / relative Hamming distance | The number of differing positions, or the fraction of all positions that differ. | [Session 3](./session-03) |
| Schwartz–Zippel lemma | A bound on the probability that a nonzero polynomial evaluates to zero at a random point. | [Session 3](./session-03) |
| Polynomial identity testing (PIT) | The problem of deciding whether a polynomial is identically zero, often by evaluating it at random points. | [Session 3](./session-03) |

## Session 4: Arithmetization techniques and complexity theory

| Term | Definition | First introduced |
| --- | --- | --- |
| Constraint satisfaction problem (CSP) | The problem of deciding whether some assignment satisfies all given constraints at once. | [Session 4](./session-04) |
| Constraint system / constraint relation | A collection of computation conditions, and the relation specifying which assignments satisfy them for a public input. | [Session 4](./session-04) |
| Program semantics | A mathematical account of which outputs a program produces and which execution is considered correct. | [Session 4](./session-04) |
| Denotational semantics | A method that gives a program's meaning as a mathematical object, such as an input-output function. | [Session 4](./session-04) |
| Operational semantics | A method that defines program execution as a sequence of one-step transitions between states. | [Session 4](./session-04) |
| Cook–Levin theorem | The theorem establishing the NP-completeness of Boolean satisfiability and supporting reductions of NP problems to it. | [Session 4](./session-04) |
| Boolean circuit / CircuitSAT | A directed graph of logical gates, and the decision problem of whether some input makes its output 1. | [Session 4](./session-04) |
| Computation tableau | A record of a machine's configurations at successive times. | [Session 4](./session-04) |
| Evaluation point / degree bound | A point at which a polynomial is evaluated, and the permitted upper bound on its degree. | [Session 4](./session-04) |
| Circuit family / uniformity | A sequence of circuits indexed by input length, and the property that the circuits can be generated by a specified resource-bounded procedure. | [Session 4](./session-04) |
| NC | The class characterized by suitably uniform, polynomial-size circuits of polylogarithmic depth; it is closely related to parallel computation. | [Session 4](./session-04) |
| P/poly | The class of languages decided by polynomial-size circuit families, without requiring an efficient procedure to generate the circuits. | [Session 4](./session-04) |
| Transition / boundary constraint | In AIR, constraints on consecutive states and on designated positions such as the initial or final state. | [Session 4](./session-04) |
| Cryptographic commitment | A cryptographic mechanism that fixes data and later allows selected parts to be opened as parts of that same data. | [Session 4](./session-04) |
| Merkle tree | A tree of cryptographic hashes that commits to data and supports verification of selected entries using an authentication path. | [Session 4](./session-04) |
| Merkle authentication path | Hash values that let a verifier check that an entry belongs to the data committed by a Merkle root. | [Session 4](./session-04) |
| Fixed-point semantics | A way to define constructs such as loops by using a fixed point of a state transformer. | [Session 4](./session-04) |
| zkEVM | A general term for architectures that prove or verify EVM-compatible execution or state transitions using zero-knowledge proofs. | [Session 4](./session-04) |

### Related pages

- [Session 4 term guide](./terms/)
- [Language and computation theory](./computation-theory)
- [Program meaning: prerequisites for reading arithmetization](./program-semantics)
- [Finite fields and polynomials: a minimal tutorial for ZK](./finite-fields-tutorial)
- [Session index](./sessions)
