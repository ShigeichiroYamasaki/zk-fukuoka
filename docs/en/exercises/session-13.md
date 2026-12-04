# Session 13 exercise: STARK transparency and execution traces

[Session 13: STARK](../learn/session-13) · [Exercises index](./)

Check STARK trace constraints and the design tradeoff with transparent proofs. The runnable calculation examples in this site use Ruby 4.0.x.

## Exercise 1: Build an AIR trace

Over $\mathbb F_{17}$, take $s_0=3$ and apply $s_{i+1}=s_i^2$ three times. If the public final value is 16, give the trace and boundary constraints.

::: details Sample answer
The trace is $(3,9,13,16)$. The boundaries are $s_0=3$ and $s_3=16$; the transitions are $s_{i+1}-s_i^2=0$ for $i=0,1,2$.
:::

## Exercise 2: Detect a bad intermediate row

If the submitted trace for Exercise 1 is $(3,9,12,16)$, which transitions fail? Also check the boundaries.

::: details Sample answer
Both boundaries pass. Transitions $i=1,2$ fail because $9^2\equiv13$ rather than 12 and $12^2\equiv8$ rather than 16.
:::

## Exercise 3: Compare transparency and proof size

Compare setup for a KZG-based system and a FRI-based STARK. Give two conditions to hold fixed when comparing proof sizes.

::: details Sample answer
Standard KZG uses a structured reference string. A representative hash-and-FRI STARK needs no secret setup. Hold the computation and security parameters fixed, and agree on which items count toward size, such as public inputs or authentication paths.
:::

### Check a folding calculation in Ruby {#ruby-folding}

Run the site's [Ruby FRI folding example](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/public/examples/fri_folding.rb) from the repository root:

```sh
ruby docs/public/examples/fri_folding.rb
```

Over a small evaluation domain in $\mathbb F_{17}$, the code combines even- and odd-degree components and checks examples that do and do not satisfy the degree condition. It is educational arithmetic for following FRI folding, not a STARK implementation with Merkle trees, interaction, or cryptographic security. Anatomy of a STARK is an optional external reference for reading a separate implementation.

### Follow FRI commitments, queries and verification in Ruby {#ruby-fri}

The repository includes a [Ruby sample set](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/public/examples/stark_anatomy_ruby), rewritten for teaching from the finite-field, polynomial, Merkle-tree and FRI ideas explained in [Anatomy of a STARK](https://github.com/aszepieniec/stark-anatomy/tree/master/code). It is not a line-by-line translation; the small field makes each operation inspectable.

Run from the repository root:

```sh
ruby docs/public/examples/stark_anatomy_ruby/demo.rb
```

The code walks through field arithmetic, Lagrange interpolation, Merkle authentication paths, and FRI challenge derivation, folding, queries and the final degree check. The demo checks the trace's transition and boundary conditions directly. **The FRI proof is not bound to the trace or AIR constraints, so this is not a complete STARK proof and it does not provide zero knowledge.** The small field and one query are intentionally insecure teaching parameters. See the [sample README](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/public/examples/stark_anatomy_ruby/README.md) for the file guide and scope.

