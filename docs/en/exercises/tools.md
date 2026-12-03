---
outline: [2, 3]
---

# Available tools

Updated: December 3, 2026

New off-chain ledger, training and aggregation models in the applied courses use Ruby 4.0.x by default. Use the latest stable patch release locally. See [ADR-0006](../adr/0006-ruby-version) for details. Circom, Solidity and Node.js are used where required for proof circuits, EVM contracts and proving tools. Follow the language requirements of external implementations.

Choose implementations and computation environments for Act III (Sessions 11–15) according to your objective and experience. Then follow the matching [operation manual](./manuals#route).

[Exercises](./) · [Basic operation manuals](./manuals) · [Prerequisites](../learn/foundations)

[Applied course: build an ERC-20 transfer ZK rollup](../rollup/) - six development stages and runnable starter models.

[Applied course: private-input ZKML inference](../zkml/) — [Runnable code and manual](../zkml/02-proof).


## Choose tools for Act III {#choose}

| Session and objective | Starting option | Why choose it? | Instructions |
| --- | --- | --- | --- |
| [11: Groth16](../learn/session-11) | Circom + snarkjs | Complete a circuit-to-proof workflow | [Groth16](./manuals#groth16) |
| [12: PLONK](../learn/session-12) | Same Circom circuit + snarkjs | Compare setup and artifacts for the same computation | [PLONK](./manuals#plonk) |
| [13: STARK](../learn/session-13) | Ruby FRI teaching example / Winterfell / Miden VM | Follow fields, Merkle trees and FRI in Ruby / write AIR in Rust / prove VM execution | [STARK](./manuals#stark) |
| [14: Comparison](../learn/session-14) | Selected implementations + spreadsheet or Ruby 4.0.x + Git | Record conditions and compare results | [Comparison](./manuals#comparison) |
| [15: Extensions](../learn/session-15) | Nova; SageMath / Ruby 4.0.x | Explore recursion/folding and small sumcheck calculations | [Advanced exercises](./manuals#advanced) |

You do not need every tool. Beginners can complete Sessions 11–12 with Circom + snarkjs, then choose a STARK implementation at the desired level. Go programmers may start with gnark; Rust programmers may prefer library examples.

## Circuits and zero-knowledge proofs

### Session 11: Groth16 tools {#groth16}

| Implementation | Exercise role | Environment and audience | Manuals |
| --- | --- | --- | --- |
| [Circom](https://github.com/iden3/circom) + [snarkjs](https://github.com/iden3/snarkjs) | Compile constraints and witness-generation code with Circom; set up, prove and verify with snarkjs | Local Circom + Node.js; introductory route | [Circom manual](./manuals/circom) → [snarkjs manual](./manuals/snarkjs) |
| [ZoKrates](https://github.com/ZoKrates/ZoKrates) | Compile a short program, compute its witness and prove it | CLI or Docker; learn through a dedicated language | [Getting Started](https://zokrates.github.io/gettingstarted.html), [select G16](https://zokrates.github.io/toolbox/proving_schemes.html) |
| [gnark](https://github.com/Consensys-Incorporated/gnark) | Connect Go circuit definitions with Groth16 Setup, Prove and Verify | Go development environment | [Installation](https://docs.gnark.consensys.com/how-to/get_started), [proving and verification](https://docs.gnark.consensys.com/how-to/prove) |
| [bellman](https://github.com/zkcrypto/bellman) | Read constraints, gadgets and Groth16 APIs | Rust/Cargo; advanced | [Example and API, 0.14.0](https://docs.rs/bellman/0.14.0/bellman/#example-circuit) |

Circom is a circuit compiler; it does not complete proving and verification on its own. These exercises pair it with snarkjs. See the [implementation examples](./#groth16).

### Session 12: PLONK tools {#plonk}

| Implementation | Exercise role | Environment and audience | Manuals |
| --- | --- | --- | --- |
| [Circom + snarkjs](https://github.com/iden3/snarkjs) | Prove Session 11's circuit with PLONK; inspect universal SRS and circuit preprocessing | Circom + Node.js; continuation route | [Circom manual](./manuals/circom) → [snarkjs PLONK manual](./manuals/snarkjs#plonk) |
| [gnark](https://github.com/Consensys-Incorporated/gnark) | Follow SCS compilation and PLONK APIs in Go | Go; compare APIs with Groth16 | [Proving guide, PlonK tab](https://docs.gnark.consensys.com/how-to/prove) |
| [Dusk PLONK](https://github.com/dusk-network/plonk) | Write circuits and gates; inspect compilation, proving and verification | Rust/Cargo; advanced | [Usage](https://github.com/dusk-network/plonk#usage), [API](https://docs.rs/dusk-plonk/latest/dusk_plonk/) |

Circuit formats and APIs differ across PLONK implementations. Distinguish a Circom R1CS input route from directly working with gates and copy constraints. Browse the [implementation examples](./#plonk).

### Session 13: STARK tools {#stark}

| Implementation | Exercise role | Environment and audience | Manuals |
| --- | --- | --- | --- |
| [Site Ruby FRI exercise](./session-13#ruby-fri) | Follow field arithmetic, polynomials, Merkle authentication, and FRI proving/verification | Ruby 4.0.x; standard library only | [Code and instructions](./session-13#ruby-fri) |
| [Anatomy of a STARK](https://github.com/aszepieniec/stark-anatomy) (optional external reference) | Read a separate educational Python implementation including Rescue-Prime | Python; further study of an external implementation | [Author's tutorial](https://aszepieniec.github.io/stark-anatomy/), [code and tests](https://github.com/aszepieniec/stark-anatomy/tree/master/code) |
| [Winterfell](https://github.com/meta/winterfell) | Implement traces, transition constraints and boundary assertions | Rust/Cargo; write AIR directly | [Usage](https://github.com/meta/winterfell#usage), [API](https://docs.rs/winterfell/latest/winterfell/) |
| [Miden VM](https://github.com/0xMiden/miden-vm) | Execute Miden Assembly and generate/verify execution proofs | Rust/Cargo and VM CLI | [CLI and examples](https://github.com/0xMiden/miden-vm/blob/next/miden-vm/README.md) |

The [STARK manual](./manuals#stark) guides normal execution, changed-public-output tests and trace-length experiments. Winterfell's README explicitly says it does not provide perfect zero knowledge. Distinguish transparency, computational integrity and zero knowledge.

## Session 14: Comparison and recording tools {#comparison}

| Tool | Purpose | Instructions |
| --- | --- | --- |
| Selected proof implementation and logs | Record proof size, proving/verification time and acceptance/rejection | [Conditions and recording fields](./manuals#comparison) |
| [Ruby 4.0.x](https://www.ruby-lang.org/en/) or your usual spreadsheet | Store measurements in CSV or similar and aggregate repeated runs under matching conditions | [Ruby quickstart](https://www.ruby-lang.org/en/documentation/quickstart/) |
| [Git](https://git-scm.com/) | Record code, settings, versions and reproduction steps | [Save and share results](./manuals#git) |

Record serialization formats and security settings. Distinguish JSON from binary sizes and setup from proving time. Measurements of different computations or conditions do not establish a ranking of proof systems.

## Session 15: Advanced exercise tools {#advanced}

| Tool or resource | Exercise role | Environment and audience | Instructions |
| --- | --- | --- | --- |
| [Nova](https://github.com/microsoft/Nova) | Follow recursive computation proofs and folding in examples | Rust/Cargo; after basic exercises | [Tests and examples](https://github.com/microsoft/Nova#tests-and-examples), [advanced exercises](./manuals#advanced) |
| Ruby 4.0.x or SageMath | Calculate small multivariate polynomial sums and compare with sumcheck | Local Ruby 4.0.x or browser-based SageMath; calculation support | [Math environments](#math), [Session 15](../learn/session-15) |

Computing a sum in Ruby or SageMath is not a GKR or zero-knowledge proof implementation. When reading Nova, distinguish folding, recursive state continuity and compression. Follow the [advanced reading guide](./manuals#advanced) for zkEVM/EIP-8025 applications.

## Mathematical computation

<span id="math"></span>

Use these to revisit Act II or check small calculations in Session 15.

| Tool | Purpose | Access | Instructions |
| --- | --- | --- | --- |
| [SageMathCell](https://sagecell.sagemath.org/) | Try finite-field, polynomial and matrix calculations | Browser; no local installation | [SageMath operation manual](./manuals/sagemath) |
| [SageMath](https://www.sagemath.org/) | Save computations and investigate fields, polynomials and linear algebra | Local installation or an online environment | [Operation manual](./manuals/sagemath), [tutorial](https://doc.sagemath.org/html/en/tutorial/), [installation](https://doc.sagemath.org/html/en/installation/) |

Start by comparing results with the [modulo-7 calculations](../learn/finite-fields-tutorial).

## Match versions and materials {#versions}

Official documentation checked on November 20, 2026. These are exercise candidates; not every tool has been tested locally.

Record a release or commit and match examples with API documentation. The bellman link targets 0.14.0; the Miden link targets the development branch `next`. Switch `latest` API pages to your installed version. Follow [common preparation](./manuals#circuits) and start with small public samples.
