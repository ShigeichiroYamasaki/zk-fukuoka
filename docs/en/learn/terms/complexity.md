---
outline: [2, 3]
---

# Complexity: polynomial time, circuit size and depth

[Session 4](../session-04) · [Term guide](./) · [Prerequisites](../foundations)

Updated: December 19, 2026

## Input size and polynomial time

Complexity is usually measured against the bit length of an input, rather than the numeric value it represents. An integer $N$ takes about $\log_2 N$ bits in binary. Counting from 1 to $N$ can therefore require exponentially many steps as a function of the input length $n$.

A computation runs in polynomial time when its number of steps is bounded by a fixed-degree polynomial in $n$. The class P, introduced in Session 1, contains decision problems solvable in polynomial time. This page reviews that measure as background for Session 4's arithmetization.

## Circuit size and depth

A circuit consists of operation gates and wires that carry values between them. Its size is the number of gates. Its depth is the number of gates on a longest dependency path from an input to the output.

Compare two ways to sum eight values using binary addition gates:

| Arrangement | Addition gates | Depth |
| --- | ---: | ---: |
| Add from left to right | 7 | 7 |
| Add pairs, then combine the partial sums | 7 | 3 |

Both arrangements require seven additions. In the second, independent additions can run in the same round, so the dependency path is shorter. Size estimates total operations; depth estimates how many rounds dependencies require when independent gates can run in parallel.

## Why this matters in Session 4

Circuit arithmetization constrains the operations at gates and the values on their wires. Execution-trace arithmetization constrains the state at each step and its transition to the next state. Some computations can be represented either way. Comparing iteration count, state width, value dependencies and constraint count helps identify a convenient representation. Size and depth alone do not determine actual proving cost, which also depends on the arithmetization and proof-system implementation.

## Check your understanding

Why does arranging eight-input addition as a tree leave the gate count unchanged?

::: details Answer
Each binary addition reduces the number of values by one. Reducing eight values to one always takes seven additions. The tree shortens the dependency path.
:::

## Read next

[Linear combinations, dot products, matrices and rank one](./linear-algebra)

## Further reading

[1] [Arora and Barak, *Computational Complexity: A Modern Approach* (draft), Chapters 1, 2, and 6](https://theory.cs.princeton.edu/complexity/book.pdf) — supplementary reading in English.
