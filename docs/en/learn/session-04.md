---
outline: [2, 3]
prev:
  text: Session 3 · Polynomials for Representing Computation and Probabilistic Checking
  link: /en/learn/session-03
next:
  text: Session 5 · Error-correcting codes and information theory
  link: /en/learn/session-05
---

<script setup>
import ArithmetizationPaths from "../../.vitepress/theme/ArithmetizationPaths.vue";
import ArithmetizationWorkedExample from "../../.vitepress/theme/ArithmetizationWorkedExample.vue";
import ArithmetizationQAPMap from "../../.vitepress/theme/ArithmetizationQAPMap.vue";
</script>

# Session 4: Arithmetization techniques and complexity theory

<strong>Author: Shigeichiro Yamasaki (山崎重一郎)</strong><br>
Created: September 26, 2026<br>
Last updated: December 13, 2026

[Session index](./sessions) · [Topic index](./topics) · [Session 4 in the syllabus](./#session-4) · [Session 4 exercises](../exercises/session-04)

Preparation: [program meaning](./program-semantics)—read computation as inputs, outputs, states, and transitions.

::: tip Prerequisite terms
New to NP relations, circuits or constraints? Open the [Session 4 term guide](./terms/). Each of its eight explanations includes a worked example and a self-check. Links in the lecture also lead directly to the relevant page.
:::

[Worked example: express balanced deposits and withdrawals with constraints and polynomials](../exercises/session-04#program) — matrices, interpolated polynomials, traces and a runnable Ruby example.

## Context and learning objectives

Last session introduced a way to test polynomial identities at random points. This session asks how to express a computation so that such checks can be applied to its correctness. <strong>Arithmetization</strong> represents the values and relationships in a computation as constraints over a [finite field](./session-03).

We compare two routes: from an arithmetic circuit to R1CS and QAP, and from an execution trace to AIR. We also examine why general computation can be represented by circuits and constraints, using the Cook–Levin theorem and circuit complexity.

By the end of this session, you should be able to:

1. Express computational correctness as an assignment that satisfies constraints.
2. Distinguish the starting point and role of R1CS, QAP, and AIR.
3. Explain why general computation can be represented by circuits and constraints.

## 1. What is arithmetization?

### 1.1 Expressing correctness as constraints

A <strong>constraint</strong> is a condition that values used in a computation must satisfy. An equation over a finite field is an <strong>arithmetic constraint</strong>. A <strong>constraint satisfaction problem (CSP)</strong> asks whether one assignment of values satisfies every constraint at once.

For example, check whether a public output $y=35$ is the result of computing $a^3+a+5$ on a secret input $a$. Let $t=a^2$ and $s=ta$. Over $\mathbb F_{101}$, impose

$$a\cdot a=t,\qquad t\cdot a=s,\qquad (s+a+5)\cdot1=y,\qquad y=35.$$

The assignment $(a,t,s,y)=(3,9,27,35)$ satisfies all four conditions. The assignment $(2,4,8,35)$ satisfies the first two but fails the output equation: $8+2+5=15\ne35$. The same assignment must satisfy the whole system. For integer computations, finite-field equality alone does not ensure integer equality; range constraints may also be needed.

Here, the public input is the computation rule and output $y=35$. The witness is the secret input $a$; $t$ and $s$ are intermediate values in the satisfying assignment. A <strong>zero-knowledge proof</strong> lets a verifier check that the public input has a satisfying witness without revealing that witness. <strong>Completeness</strong> means an honest prover with a correct witness is accepted with high probability. <strong>Soundness</strong> means the probability of accepting an invalid public input is kept small. Arithmetization alone provides none of these proof-system guarantees.

### 1.2 Program meaning and computation representations

<strong>Program semantics</strong> is a mathematical account of what a program computes and which executions count as correct. <strong>Denotational semantics</strong> assigns a mathematical object to a program. For a simple deterministic program, this object is a function from inputs to outputs. Over $\mathbb F_{101}$, the program `t := x × x; y := t + 1` denotes

$$\llbracket P\rrbracket(x)=x^2+1,\qquad \llbracket P\rrbracket(3)=10.$$

<strong>Operational semantics</strong> defines program meaning through rules for changing execution states. A <strong>configuration</strong> combines the remaining commands and the current variable values. For the same program with $x=3$,

$$\langle P_0,\sigma_0\rangle\to\langle P_1,\sigma_1\rangle\to\langle\mathrm{halt},\sigma_2\rangle,$$

where $P_0$ is the two-command program, $P_1$ is `y := t + 1`, and the stores record $(x=3)$, $(x=3,t=9)$, and $(x=3,t=9,y=10)$. The sequence of configurations is an <strong>execution trace</strong>.

An <strong>arithmetic circuit</strong> is a directed graph of operation gates connected by wires that carry values. <strong>R1CS (Rank-1 Constraint System)</strong> expresses relationships between circuit values as finite-field constraints. <strong>QAP (Quadratic Arithmetic Program)</strong> converts R1CS constraints into polynomials. <strong>AIR (Algebraic Intermediate Representation)</strong> expresses the transition and initial/final-state conditions of an execution trace as polynomial constraints.

| Representation | Starts from | Role |
| --- | --- | --- |
| Arithmetic circuit → R1CS | Gates and wires | Expresses each circuit condition as finite-field constraints. |
| R1CS → QAP | R1CS constraint rows | Assigns a distinct point to each row and combines the conditions into one polynomial condition. |
| Execution trace → AIR | States ordered by time | Expresses adjacent-row transitions and initial/final conditions as polynomial constraints. |

Denotational semantics specifies what the computation means. Operational semantics specifies which state transitions are allowed. An arithmetic circuit or execution trace records a concrete computation. Correct arithmetization makes a valid execution correspond to a satisfying assignment. Input, output, range, branch, and execution-bound conditions must be preserved. The circuit route and trace route start differently, but both express computation values and relationships as constraints. See the [program semantics guide](./program-semantics) for details.

Figure 04-4 shows the arithmetic-circuit route to R1CS; Figure 04-5 shows the execution-trace route to AIR. Both fix the public input and ask whether an assignment containing the witness and intermediate values satisfies every constraint. The computation $y=a^3+a+5$ is expanded into matrices and polynomials in Sections 3.3 and 4.3. Section 5.4 uses repeated squaring to make the state transitions in AIR concrete.

<ArithmetizationPaths en />

## 2. Complexity-theoretic background: the Cook–Levin theorem

### 2.1 How Cook–Levin supports the generality of arithmetization

First, a <strong>decision problem</strong> asks for a yes-or-no answer. It can be represented by a <strong>language</strong> $L$, the set of inputs whose answer is yes. <strong>NP</strong> is the class of decision problems for which a witness $w$ of polynomially bounded length can be checked by a deterministic verifier in polynomial time. For a relation $R(x,w)$ describing that check, $x\in L$ exactly when some witness $w$ satisfies $R(x,w)=1$.

<strong>SAT (the Boolean satisfiability problem)</strong> asks whether 0/1 values can be assigned to Boolean variables so that a logical formula is true. The <strong>Cook–Levin theorem</strong> says that any general NP verification problem can be transformed into SAT in polynomial time. More precisely, for any problem $L$ in NP and input $x$, one can construct a Boolean formula $\varphi_x$ in polynomial time such that

$$x\in L\quad\Longleftrightarrow\quad \varphi_x\text{ is satisfiable}.$$

A <strong>polynomial-time many-one reduction</strong> from problem $L$ to problem $B$ is a polynomial-time computable transformation $f$ such that $x\in L$ exactly when $f(x)\in B$. A problem $B$ is <strong>NP-complete</strong> if it belongs to NP and every problem in NP has such a reduction to $B$. Cook–Levin establishes that SAT has this property.

The construction encodes the verifier's computation history as a Boolean formula. Suppose the verifier halts within $T$ steps, where $T$ is polynomial in the input length. Arrange its machine configurations from the initial state through the halting time as rows. Boolean variables describe the tape symbols, head position, and control state in each row. In $T$ steps the head can visit at most $T$ new tape cells, so only polynomially many cells need to be represented. The formula requires the first row to contain $x$ and a candidate witness $w$, each row to follow the verifier's transition rule, and the final row to be accepting. If the verifier halts before step $T$, keep the halting configuration in the remaining rows. Therefore, the number of variables and conditions is polynomial and the formula can be constructed in polynomial time. A satisfying assignment describes an accepting computation history; conversely, every accepting history gives a satisfying assignment. This is how acceptance of $x$ becomes satisfiability of a formula.

For arithmetization, it is convenient to use the circuit version, <strong>CircuitSAT</strong>: given a Boolean circuit, can its input bits be chosen so that its output is 1? CircuitSAT is also NP-complete. The same generality is visible by expanding a verifier $V(x,w)$ into a circuit and fixing the public input $x$ to obtain $C_x$:

$$C_x(w)=1\quad\Longleftrightarrow\quad V(x,w)=1.$$

Because the verifier runs for only polynomially many steps in its input length, the expanded circuit has only polynomially many gates. CircuitSAT asks whether some choice of the circuit's input bits makes its output 1. Thus, instead of designing a separate circuit from scratch for each NP problem, we can represent its general verification procedure as a circuit.

<strong>Cook–Levin alone does not produce an arithmetization over a finite field.</strong> It provides the generality result: an arbitrary NP problem can be treated as SAT or an equivalent circuit-satisfiability problem. Arithmetization then requires another construction: replace each Boolean gate with finite-field constraints while preserving the correspondence between accepting inputs and satisfying assignments.

A <strong>linear combination</strong> is a sum of variables multiplied by coefficients. For example, for every input and intermediate wire bit $b$, imposing

$$b(b-1)=0$$

restricts $b$ to 0 or 1, even when the constraints are evaluated in a finite field. An AND gate with input bits $a,b$ and output $c$ is expressed by $ab=c$; NOT by $c=1-a$; and OR by $ab=a+b-c$. Each can be written in R1CS form: the product of two linear combinations equals a third linear combination. Fix the public input bits, impose Boolean constraints on every input and intermediate wire, and require the final output to be 1. Then

$$x\in L\quad\Longleftrightarrow\quad \exists w\;V(x,w)=1\quad\Longleftrightarrow\quad \exists w\;C_x(w)=1\quad\Longleftrightarrow\quad \exists w,\mathbf z\;\left(\bigwedge_{i=1}^{m}q_i(x,w,\mathbf z)=0\;\land\;o=1\right)$$

where $\mathbf z$ contains the intermediate wire values, $q_i$ are the finite-field gate constraints, and $o$ is the output wire. This equality of existence—an accepting witness exists exactly when a satisfying assignment exists—is the correctness condition for translating the circuit into constraints.

Keep the roles separate. Cook–Levin shows that <strong>general NP verification can be reduced to satisfiability</strong>. The verifier-to-circuit route makes that generality concrete in the circuit formulation. Gate-by-gate constraint encoding then <strong>represents the circuit's acceptance condition over a finite field</strong>. QAP later combines an already constructed R1CS system into a polynomial divisibility condition; it is not a conclusion of Cook–Levin. Practical implementations can encode arithmetic gates directly as R1CS, without first converting them to Boolean gates. AIR can also build constraints directly from an execution trace. Cook–Levin prescribes none of these implementation routes; it provides the theoretical basis for treating general computation through arithmetization.

### 2.2 Connections to circuit complexity classes

[Circuit size and depth](./terms/complexity) relate to complexity classes. First distinguish these two measures:

- <strong>P:</strong> the class of problems a deterministic algorithm can solve in a number of steps bounded by a polynomial in the input length $n$.
- <strong>NC (Nick's Class):</strong> the class of problems solved by uniform circuit families of polynomial size and polylogarithmic depth. Here, polylogarithmic means about $(\log n)^k$ for some fixed $k$. Since gates in the same layer can be evaluated in parallel, NC formalizes efficient parallel computation.

<strong>Circuit size</strong> is the total number of gates and measures the amount of work. <strong>Depth</strong> is the number of gates on the longest input-to-output path; with enough processors, it measures the number of sequential rounds. The distinction is summarized below.

| Measure | P | NC |
| --- | --- | --- |
| Time perspective | Polynomial time sequentially | Polylogarithmic rounds in parallel |
| Circuit size | Polynomial | Polynomial |
| Circuit depth | May be polynomial | Restricted to polylogarithmic |

Under the same standard uniformity convention, <strong>NC is contained in P (NC $\subseteq$ P)</strong>. A circuit of polynomial size can be evaluated one gate at a time in polynomial time, even if its depth is small enough to allow parallel execution. Thus, an NC computation can run either in parallel or sequentially.

The reverse inclusion, <strong>P $\subseteq$ NC</strong>, is unknown. If it held, every polynomial-time computation would have a polynomial-size circuit whose depth is polylogarithmic—in other words, every such computation could be parallelized efficiently. It is commonly conjectured that $P\ne NC$, but no proof separating the classes is known.

For example, sum $n$ values using a balanced binary tree. Each layer adds pairs in parallel, so the depth is about $\log_2 n$. This illustrates parallelism. By contrast, a circuit that repeats a state update where $s_{i+1}$ depends on the preceding $s_i$ has depth $n$ when written directly. That depth alone does not prove that the underlying problem lacks a shallower alternative circuit. NC classifies whether a suitable uniform circuit family exists for the problem, not whether one particular implementation is shallow.

Therefore, a complexity-class label alone does not determine implementation speed. For a concrete computation, identify which parts can run at once and which must wait for an earlier state. Then decide whether wiring or time-ordered states provide the more useful representation.

<strong>Uniformity of a circuit family</strong> means the circuits can be generated efficiently from the input length. The circuit characterization of P uses a suitably uniform family; NC also uses uniform circuit families.

<strong>P/poly</strong> is the class of languages decidable by polynomial-size Boolean circuit families without a uniformity requirement. Formally, a language $L$ is in P/poly if there is a polynomial $p$ and a family of circuits $(C_n)_{n\ge0}$ such that each $C_n$ has size at most $p(n)$ and, for every $x\in\{0,1\}^n$, $C_n(x)=1$ exactly when $x\in L$.

A circuit family has one circuit $C_n$ for each input length $n$. P/poly does not require an efficient algorithm that generates $C_n$ from $n$. This is the difference from P, which uses one efficient algorithm, and from NC as defined here, which uses a uniform circuit family. A polynomial-time computation has polynomial-size circuits, so $P\subseteq P/poly$; membership in P/poly alone does not show that the circuit family can be generated efficiently.

For implementation choices, inspect a computation’s actual depth, width, and repetition pattern rather than relying only on a class name. AIR arranges states over time; R1CS arranges constraints between variables. Which representation is convenient depends on the computation.

---

## 3. R1CS: Rank-1 Constraint System

### 3.1 Definition

First collect the intermediate values as variables. Let $\mathbf{z}=(1,x_1,\dots,x_n,w_1,\dots,w_m)$ include the constant one, [public inputs and witness](./terms/np-relations). R1CS imposes the following condition using three matrices $(A,B,C)$.

$$(A \mathbf{z}) \circ (B \mathbf{z}) = (C \mathbf{z}).$$

Read this equation row by row. Since $\circ$ is entrywise multiplication, each row requires that the product of two [linear combinations](./terms/linear-algebra) equal a third. Choosing the matrices specifies how the variables are combined for checking.

A <strong>residual</strong> is the left-hand side minus the right-hand side of a constraint. A satisfying assignment makes every residual zero.

<strong>Specify the field and dimensions.</strong> Let $K=\mathbb F_p$, let $N=1+n+m$ be the number of coordinates, and let $M$ be the number of constraints. The assignment $\mathbf z\in K^N$ is a column vector and $A,B,C\in K^{M\times N}$. All three matrix products therefore have $M$ entries. More precisely, the ordering above is written $(1,x_1,\dots,x_n,w_1,\dots,w_m)^T$.

Write the rows as $a_i^T,b_i^T,c_i^T$, with coefficient column vectors in $K^N$. Define the dot product by

$$\langle a_i,\mathbf z\rangle=a_i^T\mathbf z=\sum_{j=0}^{N-1}a_{ij}z_j.$$

Each constraint is

$$\langle a_i,\mathbf z\rangle\langle b_i,\mathbf z\rangle-\langle c_i,\mathbf z\rangle=0\qquad(1\le i\le M).$$

This dot product is a sum of products over a finite field, not a measure of real-vector lengths or angles. Fixing $z_0=1$ lets us represent affine expressions such as $5+x+s$ by $(5,1,0,1,0)\mathbf z$. The constant coordinate must not be freely chosen.

Each matrix multiplication is linear, but multiplying the resulting entries makes <strong>R1CS a system of polynomial equations of degree at most two, not a system of linear equations</strong>.

### 3.2 Why “rank-1”? A concrete example

For $z_3=z_1\cdot z_2$, select $z_1$ and $z_2$ in the two input linear combinations and $z_3$ in the result. The quadratic part comes from the <strong>outer product</strong> of two coefficient vectors: the matrix whose $(j,k)$ entry is the product of their $j$th and $k$th coefficients. This explains “Rank-1.” Addition and constant multiplication can be absorbed into linear combinations. Equalities for separately stored values and output conditions still need constraints where required.

Also check the <strong>circuit correspondence</strong>. Multiplication gates fit this constraint form. Addition uses linear combinations. A finite-field variable can take values other than zero and one, so a Boolean wire $b$ needs the constraint $b(b-1)=0$. Since a field has no zero divisors, this restricts $b$ to 0 or 1. For Boolean inputs $a,b$, AND is $ab$, OR is $a+b-ab$, and NOT is $1-a$. Translating input, intermediate, and output conditions as well as gate equations preserves the correspondence with circuit satisfiability.

To see the outer-product explanation algebraically, write

$$(a_i^T\mathbf z)(b_i^T\mathbf z)=\mathbf z^TQ_i\mathbf z,\qquad Q_i=a_i b_i^T.$$

The <strong>rank</strong> of a matrix is the maximum number of linearly independent columns. Column $j$ of $Q_i$ is $b_{ij}a_i$, a multiple of one vector. Thus $\operatorname{rank}Q_i\le1$, with equality when both vectors are nonzero. <strong>Rank-1 refers to this factorized left-hand side of each constraint, not to the ranks of the entire matrices $A,B,C$.</strong> If the right-hand side is also absorbed into a quadratic form using the constant coordinate, that whole coefficient matrix need not have rank one.

### 3.3 A worked exercise

Use the relation “I know $x$ satisfying $x^3+x+5=35$.” Name the intermediate values and express their relationships as constraints. Include the output condition of 35.
Work over $K=\mathbb F_{101}$ and set $t=x^2$, $s=tx$, and $y=s+x+5$. Take $y=35$ as the public input and $(x,t,s)$ as the witness. For readability, reorder the coordinates as $\mathbf z=(1,x,t,s,y)^T$. Coordinate order is a convention, but the proof system must fix which coordinates are public.

$$
A=\begin{pmatrix}0&1&0&0&0\\0&0&1&0&0\\5&1&0&1&0\end{pmatrix},\quad
B=\begin{pmatrix}0&1&0&0&0\\0&1&0&0&0\\1&0&0&0&0\end{pmatrix},\quad
C=\begin{pmatrix}0&0&1&0&0\\0&0&0&1&0\\0&0&0&0&1\end{pmatrix}.
$$

The three rows correspond to constraints and the five columns to coordinates. Multiplication gives

$$A\mathbf z=\begin{pmatrix}x\\t\\5+x+s\end{pmatrix},\quad
B\mathbf z=\begin{pmatrix}x\\x\\1\end{pmatrix},\quad
C\mathbf z=\begin{pmatrix}t\\s\\y\end{pmatrix}.$$

The rows encode $x\cdot x=t$, $t\cdot x=s$, and $(5+x+s)\cdot1=y$. For $\mathbf z=(1,3,9,27,35)^T$,

$$\begin{pmatrix}3\\9\\35\end{pmatrix}\circ\begin{pmatrix}3\\3\\1\end{pmatrix}
=\begin{pmatrix}9\\27\\35\end{pmatrix}=C\mathbf z.$$

Changing only $t$ to 8 produces the residual

$$\mathbf r(\mathbf z)=(A\mathbf z)\circ(B\mathbf z)-C\mathbf z
=\begin{pmatrix}1\\-3\\0\end{pmatrix}
=\begin{pmatrix}1\\98\\0\end{pmatrix}\ne\mathbf0.$$

This identifies which relationships fail when an intermediate value is changed.

Here $y=35$ is fixed as the public input that specifies the proposition being verified. If $y$ were freely chosen, these three rows would not enforce output 35. A design hardcoding that output can add $(y-35)\cdot1=0$. These equations are over a finite field; integer applications such as balances additionally need range and wraparound analysis, as in the [deposit/withdrawal example](../exercises/session-04#program).

Figure 04-6 shows how multiplication relations $G_1$ and $G_2$ become R1CS rows 1 and 2. Row 3 is not one addition gate. It combines the output condition $s+x+5=y$ into one row using a linear combination and the constant 1. The same wires $x$ and $t$ refer to the same coordinates of the assignment vector across all rows.

<ArithmetizationWorkedExample :en="true" />

[Follow the deposit/withdrawal example: R1CS](../exercises/session-04#r1cs)

### 3.4 Checking cost and the bridge to QAP {#r1cs-linear-algebra}

Given the matrices and an assignment, compute three matrix products and $M$ products and differences to check whether the residual is zero. A <strong>dense matrix</strong> has many nonzero entries; a <strong>sparse matrix</strong> has few. Big-O notation, such as $O(g)$, describes how a computation's operation count grows, ignoring constant factors. Dense matrices require $O(MN)$ field operations. Circuit matrices are often sparse because each gate references few variables. If the three matrices contain $s_0$ nonzero entries in total, sparse checking takes $O(s_0+M)$ field operations. A field operation here is addition, subtraction, multiplication, or division in the field. This is assignment-checking cost, not witness-search cost or proof verification cost.

QAP preserves the correspondence <strong>rows are constraints, columns are variables</strong>. Assign distinct points $r_i$ to rows and interpolate each column so that $A_j(r_i)=A_{ij}$. Then

$$\mathcal A(X)=\sum_j z_jA_j(X)\quad\Longrightarrow\quad
\mathcal A(r_i)=\sum_j A_{ij}z_j=(A\mathbf z)_i.$$

Polynomial evaluations reproduce the entries of the matrix product. Doing the same for $B,C$ turns zero residuals into vanishing of $\mathcal A\mathcal B-\mathcal C$ at every constraint point. <strong>Polynomial divisibility</strong> means that division leaves a zero remainder. This is the bridge from linear-algebra notation to divisibility in a polynomial ring.


---

::: tip Connection to PLONK: gate constraints and wiring are checked separately
R1CS reuses the same variable across constraints, so equality of those occurrences is built into the representation. PLONK interpolates each row's inputs as columns $a,b,c$. Even if every gate computes correctly, a separate check is needed to ensure that an output was copied to the intended input in another row. Session 12 separates selector-polynomial gate constraints from the permutation argument for copy constraints. See [Session 12](./session-12).
:::

## 4. QAP: Quadratic Arithmetic Program

### 4.1 From R1CS to QAP

::: tip Prerequisites for QAP
Review the mathematical foundations of division with remainder, the factor theorem, and vanishing polynomials in [Session 3, Section 3.5](./session-03#qap-polynomial-prerequisites). For the QAP divisibility condition and quotient degree bounds that apply these ideas to arithmetic constraints, see [the QAP subsection](./session-03#qap-divisibility). Start at Section 3.1 for the distinction between a field and a polynomial ring.
:::

R1CS represents constraints as matrix rows. Now assign distinct evaluation points to the rows and represent each column by a polynomial. Moving to QAP means reading the same constraints as polynomial evaluations. This is where Session 3’s [Lagrange interpolation](./terms/polynomials) is needed.

Specifically, use Lagrange interpolation from Session 3 to turn each column of the R1CS matrices $A, B, C$ into polynomials $A_i(X), B_i(X), C_i(X)$. Then express simultaneous satisfaction of all R1CS constraints through [polynomial divisibility](./terms/polynomials):

$$\left(\sum_i z_i A_i(X)\right) \left(\sum_i z_i B_i(X)\right) - \left(\sum_i z_i C_i(X)\right) = H(X) \cdot Z(X).$$

Here, $Z(X)$ is the polynomial whose roots are the constraint evaluation points.

Figure 04-7 uses the same three constraint rows as Figure 04-6. Assign a distinct point $r_i$ to each row; the linear-combination values in that row become evaluations of the polynomials $\mathcal A,\mathcal B,\mathcal C$. For example, at $r_1=1$, $\mathcal A(1)=3$, $\mathcal B(1)=3$, and $\mathcal C(1)=9$, so $3\cdot3-9=0$ is exactly the check from row 1. QAP represents all three row checks at once.

<ArithmetizationQAPMap :en="true" />

### 4.2 Why this transformation matters

The computation to be checked has not changed; the form of the check has. Vanishing at every constraint point becomes divisibility by a vanishing polynomial. With degree bounds, including on the quotient, and fixed polynomials, one can test this relation at a random point. Combining conditions into one equation is a step toward a proof system, not the entire security argument.

Divisibility alone is not a cryptographic proof. Degree bounds and guarantees tying evaluations to fixed polynomials are also needed.

[Follow the deposit/withdrawal example: QAP](../exercises/session-04#qap)

### 4.3 Computing interpolation and divisibility {#qap-worked-math}

Keep the matrices from Section 3, work over $K=\mathbb F_{101}$, and assign the three constraints points $r_1=1,r_2=2,r_3=3$. All identities below are in $K[X]$. The Lagrange basis is

$$L_1(X)=\frac{(X-2)(X-3)}2,\quad L_2(X)=-(X-1)(X-3),\quad L_3(X)=\frac{(X-1)(X-2)}2.$$

Here $L_i(r_k)$ equals 1 for $i=k$ and 0 otherwise, and $1/2$ is the field element 51. Interpolate each column as

$$A_j(X)=\sum_{i=1}^3 A_{ij}L_i(X),$$

and likewise for $B,C$. Column 0 of $A$ is $(0,0,5)^T$, so $A_0=5L_3$; column 1 is $(1,0,1)^T$, so $A_1=L_1+L_3$. <strong>Column interpolation uses circuit coefficients; the witness-dependent linear combination comes afterward.</strong>

For the valid assignment $\mathbf z=(1,3,9,27,35)^T$, the matrix products are $(3,9,35)^T$, $(3,3,1)^T$, and $(9,27,35)^T$. Thus

$$\begin{aligned}
\mathcal A(X)&=\sum_{j=0}^4z_jA_j(X)=3L_1+9L_2+35L_3=10X^2+77X+17,\\
\mathcal B(X)&=3L_1+3L_2+L_3=100X^2+3X+1,\\
\mathcal C(X)&=9L_1+27L_2+35L_3=96X^2+33X+82.
\end{aligned}$$

With vanishing polynomial

$$Z(X)=(X-1)(X-2)(X-3)=X^3+95X^2+11X+95,$$

multiplication and division give

$$\mathcal A(X)\mathcal B(X)-\mathcal C(X)=(91X+95)Z(X).$$

The quotient is $H(X)=91X+95$, with zero remainder. This expresses simultaneous satisfaction of all three rows.

Why is this equivalent? Write $P=\mathcal A\mathcal B-\mathcal C$. Its value $P(r_i)$ equals the residual of R1CS row $i$. If every residual vanishes, the factor theorem gives $(X-r_i)\mid P$. Distinct points make these factors relatively prime, so their product $Z$ divides $P$. Conversely, divisibility implies zero residual at every constraint point.

For the invalid assignment $(1,3,8,27,35)^T$, we instead obtain $P(1)=1$ and $P(2)=98$. No polynomial $H$ can satisfy the identity. Writing a rational function $P/Z$ is not the same as polynomial divisibility.

### 4.4 Degree bounds and probabilistic checking {#qap-degree-bounds}

For $M\ge2$ constraints, all interpolated columns and $\mathcal A,\mathcal B,\mathcal C$ have degree at most $M-1$. Therefore $\deg P\le2M-2$ and $\deg Z=M$. A nonzero quotient has degree at most $M-2$. The zero polynomial is also permitted. Our $M=3$ example accordingly has a linear quotient.

For an incorrect candidate $H$ respecting this degree bound,

$$E(X)=\mathcal A(X)\mathcal B(X)-\mathcal C(X)-H(X)Z(X)$$

is a nonzero polynomial of degree at most $2M-2$. Fix the polynomials before choosing uniform $r$ from a finite nonempty $S\subseteq K$. Then the chance of a false match $E(r)=0$ is at most $\min(1,(2M-2)/|S|)$. In our example, $S=\mathbb F_{101}$ gives the upper bound $4/101$.

This is the error bound for <strong>polynomial identity testing</strong>, the task of deciding whether a polynomial is identically zero. A proof system must also ensure that the tested polynomials come from the same assignment, enforce the public inputs, and guarantee the required degree bounds.


---

## 5. AIR: Algebraic Intermediate Representation

### 5.1 A different starting point from R1CS/QAP

The same computation can also be recorded as states over time. For a loop, arrange the values before and after each iteration in a table. AIR starts from this <strong>[execution trace](./terms/execution-traces)</strong>. Instead of following gate wiring, check that one state transitions correctly to the next.

### 5.2 Transition and boundary constraints

AIR imposes two types of constraints:

- <strong>Transition constraints:</strong> polynomial relations that must hold between consecutive trace rows—for example, that the next value is the square of the previous value.
- <strong>Boundary constraints:</strong> required values at particular rows, such as the initial or final state.

Separate the roles of the two constraints. Correct transitions do not establish the intended computation if the starting or ending state is wrong. Interpolating columns turns both relations between adjacent times and values at specified times into polynomial conditions. Session 3’s interpolation again connects tables to polynomials.

<span id="figure-04-3"></span>
<span id="caption-04-3"></span>

<div class="captioned-table" id="table-04-1" role="group" aria-labelledby="table-caption-04-1">

<p class="table-caption" id="table-caption-04-1"><strong>Table 04-1：AIR: rows track time and constraints check transitions</strong></p>

| Time t | State sₜ | Relation to check |
| --- | --- | --- |
| 0 | 3 | Initial boundary: s₀=3 |
| 1 | 9 | 9 ≡ 3² mod 17 |
| 2 | 13 | 13 ≡ 9² mod 17 |
| 3 | 16 | 16 ≡ 13² mod 17 / final boundary: s₃=16 |

</div>

Example trace over F₁₇ with sₜ₊₁=sₜ² and s₀=3. Transition constraints link adjacent rows; boundary constraints apply to specified rows.

[Follow the deposit/withdrawal example: AIR](../exercises/session-04#air)

### 5.3 Shared structure and different starting points

R1CS and AIR both express computational correctness as finite-field constraints. Fix the public input and check whether values for the witness and intermediate steps satisfy all constraints. Include input, range, and output conditions when needed.

They differ in how they organize those constraints. R1CS starts from circuit gates and wires. QAP combines R1CS rows into polynomial divisibility. AIR starts from an execution trace and constrains transitions between rows, along with initial and final conditions.

No method is always best. Choose the representation that makes the target computation’s constraints natural. Writing constraints alone does not provide zero knowledge or cryptographic security.

### 5.4 A worked trace-to-polynomial example {#air-worked-math}

Over $K=\mathbb F_{17}$, start at 3 and square three times. The rule $u_{i+1}=u_i^2$ produces $3\to9\to13\to16$. Take initial value 3 and final value 16 as public conditions.

<div class="captioned-table" id="table-04-2" role="group" aria-labelledby="table-caption-04-2">

<p class="table-caption" id="table-caption-04-2"><strong>Table 04-2：Trace and evaluation points for three successive squarings</strong></p>

| Time $i$ | Point $\omega^i$ | State $u_i$ | Next-state relation |
|---:|---:|---:|---|
| 0 | 1 | 3 | $3^2=9$ |
| 1 | 4 | 9 | $9^2=13\pmod{17}$ |
| 2 | 16 | 13 | $13^2=16\pmod{17}$ |
| 3 | 13 | 16 | No transition constraint on the final row |

</div>

The element $\omega=4$ has order four: its fourth power is 1, while its first three powers are not 1. Thus $D=\{1,4,16,13\}$ is a multiplicative subgroup, a set closed under multiplication and containing multiplicative inverses. Advancing time corresponds to replacing the evaluation point $X$ by $\omega X$. Interpolating the state column gives

$$T(X)=16X^3+2X^2+13X+6,$$

with $T(1)=3$, $T(4)=9$, $T(16)=13$, and $T(13)=16$. The variable represents evaluation points assigned to times, not time itself.

Define the polynomial residual for the transition constraint:

$$N_{\mathrm{tr}}(X)=T(4X)-T(X)^2.$$

It must vanish at the first three points, $1,4,16$. Their vanishing polynomial is

$$Z_{\mathrm{tr}}(X)=(X-1)(X-4)(X-16)=X^3+13X^2+16X+4.$$

A valid trace makes $N_{\mathrm{tr}}$ divisible by $Z_{\mathrm{tr}}$. Direct computation gives

$$N_{\mathrm{tr}}(X)=(16X^3+4X+1)Z_{\mathrm{tr}}(X),$$

so the transition quotient is $Q_{\mathrm{tr}}=16X^3+4X+1$.

<strong>Do not apply a transition constraint to the final row.</strong> Since $4\cdot13=1\pmod{17}$, doing so would make the final state transition back to the initial state. The program does not require this. Indeed, $N_{\mathrm{tr}}(13)=3-16^2=2\ne0$. The vanishing polynomial should therefore use only the points where a constraint applies.

### 5.5 Boundary conditions, degree bounds, and low-degree testing {#air-quotients}

The factor theorem also expresses the boundary conditions as polynomial quotients:

$$Q_{\mathrm{in}}(X)=\frac{T(X)-3}{X-1}=16X^2+X+14,\qquad
Q_{\mathrm{out}}(X)=\frac{T(X)-16}{X-13}=16X^2+6X+6.$$

Each numerator vanishes at its boundary point. Transition constraints alone would allow executions starting from other values, so boundary conditions are needed as well.

For a length-$n$ trace with $n\ge2$, interpolate $T$ with degree below $n$. For squaring transitions on the first $n-1$ rows, $\deg N_{\mathrm{tr}}\le2(n-1)$ and $\deg Z_{\mathrm{tr}}=n-1$. Valid transition quotients have degree at most $n-1$, while single-point boundary quotients have degree at most $n-2$. Our $n=4$ example gives bounds 3 and 2.

For multiple columns, interpolate each as $T_j$ and substitute $T_j(X)$ and $T_j(\omega X)$ into multivariate transition constraints. Addition or conditional transitions have different equations; quotient degree bounds must be calculated from their constraint degrees.

An <strong>IOP (Interactive Oracle Proof)</strong> is a proof protocol in which a prover and verifier interact while the verifier queries only selected parts of the prover’s large messages. <strong>FRI (Fast Reed–Solomon IOP of Proximity)</strong> uses this framework to check whether an evaluation table is close to the evaluation table of a low-degree polynomial. A <strong>proximity test</strong> checks whether the fraction of positions differing from a valid table is within a specified bound. A <strong>STARK (Scalable Transparent Arguments of Knowledge)</strong> is a proof system that avoids a secret trusted setup and uses AIR and FRI among its techniques. Sessions 6 and 13 explain these constructions in detail.

An <strong>aggregate polynomial</strong> is a random linear combination of constraint quotients. STARKs use it for checking. In this example,

$$Q_{\mathrm{comp}}=\rho_{\mathrm{tr}}Q_{\mathrm{tr}}+\rho_{\mathrm{in}}Q_{\mathrm{in}}+\rho_{\mathrm{out}}Q_{\mathrm{out}}$$

has degree at most three. A low-degree table alone does not show that it came from the original trace. A <strong>commitment</strong> is a cryptographic value that binds its creator to data for later checks. First commit to the trace, then choose the coefficients and check trace-to-quotient consistency at evaluation points. Also check degree and proximity.

When evaluating quotients, use a domain that avoids denominator roots. Do not compute $0/0$ at constraint points. Every table on $n$ distinct points has an interpolant of degree below $n$. <strong>Testing degree only on the original trace domain is therefore insufficient.</strong> A low-degree extension evaluates the same interpolating polynomial at additional points; check this larger table and its consistency with the constraints.

Keep the costs separate. For fixed trace width and a constant number of field operations per row, checking all rows directly costs $O(n)$ field operations. Straightforward interpolation costs $O(n^2)$ per column; suitable multiplicative subgroups and fast transforms allow $O(n\log n)$. These are trace-processing costs, not FRI query counts or total STARK verification costs. This small example includes no mechanism for hiding secret values.

## 6. From abstract specifications to constraints: what is being proved?

### 6.1 Separate abstraction levels when checking correctness

An <strong>abstract specification</strong> states what a system must do without prescribing its implementation. For signature verification, for example, the specification may say that the verification procedure accepts the public key $pk$, message $m$, and signature $\sigma$. What people usually need to understand is whether this specification captures the intended behavior, not the meaning of every individual multiplication gate.

An implementation turns the specification into a circuit and constraints. A <strong>gadget</strong> is a group of constraints that represents one operation and relates its inputs to its outputs. Check that each gadget matches the specification, then check that this correspondence is preserved when the gadgets are combined. The previously defined completeness and soundness conditions can be checked at each component.

A proof system verifies that a satisfying assignment exists for the public input. <strong>Knowledge soundness</strong> additionally guarantees that a witness can be obtained when a prover convinces the verifier. An <strong>extractor</strong> is the algorithm that runs the prover as a virtual subroutine and obtains that witness. A proof system does not establish that the constraints correctly express the original specification. If a signature-verification circuit omits a necessary range check or exceptional case, the proof certifies only that incomplete constraint system. Thus, <strong>correct translation from specification to constraints</strong> and <strong>proof that the constraints are satisfied</strong> are separate obligations.

| Abstraction level | Representation | What must be checked |
| --- | --- | --- |
| Specification | A property of inputs and outputs | What counts as correct behavior |
| Computation model | An arithmetic circuit or state-transition rules | How the specification is implemented as a computation |
| Arithmetization | R1CS/QAP or AIR | Which finite-field constraints represent the computation model |
| Proof system | A zk-SNARK, zk-STARK, or similar system | How to verify that a satisfying assignment exists for the public input; a zero-knowledge system does so without revealing the assignment |

QAP combines an already defined R1CS into polynomial divisibility; it does not interpret a high-level specification. AIR makes state transitions explicit, so it can describe a computation in a form close to operational semantics. But the designer must still define the transition rules, initial state, and termination conditions. Either route requires checking the correspondence between the abstract specification and its constraints.

### 6.2 Fixed-point semantics and finite execution traces

A <strong>fixed point</strong> is a value that does not change when a function is applied to it: $y$ is a fixed point of $F$ when $F(y)=y$. Denotational semantics can define the meaning of a loop as a fixed point. Consider a simple deterministic loop, `while B do C`. Let $s$ be a program state, let $\mathcal C(s)$ be the state after executing the body $C$ once, and let $g$ be the state transformation for the whole loop. Define a functional $\Phi$ for the loop rule by

$$
\Phi(g)(s)=
\begin{cases}
s & B(s)=\mathrm{false},\\
g(\mathcal C(s)) & B(s)=\mathrm{true}.
\end{cases}
$$

Then the meaning of the loop, $\mathcal W$, is defined as $\mathcal W=\operatorname{lfp}(\Phi)$. Here $\operatorname{lfp}$ means the <strong>least fixed point</strong>. State transformations are treated as partial functions, ordered so that a function defined on fewer inputs is smaller, provided it agrees with the larger function wherever both are defined. Thus, terminating inputs receive a result, while nonterminating inputs remain undefined.

Understand this by starting from $\bot$, the state transformation that returns no result for any input, and approximating the loop after zero, one, two, and more iterations. These approximations define results for inputs that terminate in finitely many steps. For example, `while x > 0 do x := x - 1`, started at $x=3$, follows $3\to2\to1\to0$. <strong>Fixed-point semantics gives the meaning of the whole program.</strong> An AIR trace represents one finite execution. Its rows must follow the transition rule, start in the specified state, and, when required, end in a state meeting the termination condition.

Therefore, a finite trace does not prove termination for every input. It proves that one execution, for a specified input and finite length, follows the constraints. An implementation can set an iteration bound or provide a termination argument. An <strong>invariant</strong> is a condition preserved from one iteration to the next; it can support such an argument. A <strong>recursive proof</strong> includes verification of one proof inside another proof. It is different from a program-semantics fixed point, which defines the meaning of loops and recursive programs.


---

### 6.3 zk-EVM architecture and the boundary of correctness

A <strong>zk-EVM</strong> is a system that makes execution of Ethereum Virtual Machine (EVM) programs verifiable with a zero-knowledge proof system. The <strong>EVM specification</strong> is the set of rules that defines how EVM instructions change machine state. The statement being proved is usually that instruction execution follows these rules. Using a zero-knowledge proof does not, by itself, hide transaction contents. [4]

A rollup (a layer 2 system that processes transactions on top of Ethereum) zk-EVM proves a state transition produced by executing a <strong>batch</strong> of transactions. A <strong>state root</strong> is a cryptographic summary of account balances and contract state. Public inputs can include the pre-execution and post-execution state roots and transaction data. The witness can include the sequence of instructions and intermediate values at each step. The proof checks that the instructions execute in the proper order and that each state update follows the EVM rules. [4][5]

An EVM <strong>opcode</strong> is a machine instruction that the EVM executes directly. Its execution state includes a <strong>stack</strong>, which temporarily holds values; <strong>memory</strong>, which is used only during execution; and <strong>storage</strong>, which persists across executions. An <strong>interpreter</strong> is a program that reads instructions written for another machine and executes them according to their meaning. A <strong>virtual machine</strong> is a software-defined computer with its own instruction set and execution state. A <strong>zkVM</strong> is a virtual machine whose program executions can be proved with a zero-knowledge proof system.

There are two common approaches to a zk-EVM implementation. One translates the behavior of each EVM opcode directly into constraints. The other runs an EVM interpreter on a general-purpose zkVM and proves that execution. The first makes the correspondence between EVM instructions and constraints explicit. The second adds a layer of zkVM instructions to prove. Both still require checking that the EVM implementation corresponds to the EVM specification. [5][6]

Scroll’s documentation identifies OpenVM, a general-purpose zkVM, as its current proving system. OpenVM uses <strong>RISC-V</strong>, an open processor instruction-set standard. This is an example of the second approach. Implementations evolve, so an individual product must not be mistaken for the definition of a zk-EVM as a whole. [5]

| Proof architecture | What becomes constrained | Main correctness check |
| --- | --- | --- |
| Direct EVM-instruction constraints | Each opcode’s updates to the stack, memory, and storage | Each instruction behaves correctly and state is carried consistently between instructions |
| Interpreter on a general-purpose zkVM | Each step of the interpreter and zkVM | The interpreter decodes and executes instructions according to the EVM specification |

An <strong>execution client</strong> is the software that processes Ethereum blocks and transactions on a node. This distinction maps to the abstraction levels in Section 6.1. The EVM specification, execution client or interpreter, circuit or execution-trace constraints, and proof system must be connected in order. The mathematical constraints can use representations such as R1CS or AIR from this session. The proof system guarantees that an execution satisfying the implemented constraints exists. Whether those constraints correctly represent the EVM specification must be checked separately through specification review, edge-case analysis, and implementation verification.

Also distinguish rollup proofs from zk-EVM proofs for Ethereum’s own base-layer (layer 1) blocks. The former usually prove a rollup transaction batch and its state update. The latter aim to prove Ethereum block execution itself, replacing each node’s re-execution of all transactions with proof verification. A 2025 Ethereum Foundation design proposal discusses verifying multiple proofs from different zkVMs, each proving the execution of a different client. Ethereum’s roadmap, updated November 20, 2026, says L1 block proving remains under research and is not yet integrated into production clients. [6], [7]

## Recap and next session

Today we expressed the same computation through different constraints. Review what the translation preserved and what became easier to check.

- How, against the background of Cook–Levin, circuitizing the NP-relation verifier preserves the correspondence between witnesses and satisfying assignments.
- R1CS: representing circuit gates as linear-algebraic constraints.
- QAP: combining R1CS constraints into a single polynomial divisibility condition, putting the Schwartz–Zippel lemma to work.
- AIR: arithmetizing execution traces through transition and boundary constraints, with a natural fit for sequential computation.
- Correct translation from a high-level specification to constraints and satisfaction of those constraints are separate matters. Fixed-point semantics defines the meaning of a loop as a whole; AIR constrains a finite execution trace from it.

In Session 5, we examine how to treat these polynomial representations as codes and make them robust to errors. We introduce Reed–Solomon error-correcting codes and information-theoretic perspectives, including the Shannon and Hamming bounds.

---

## References and further reading

[1] Cook, “[The Complexity of Theorem-Proving Procedures](https://www.cs.utoronto.ca/~sacook/homepage/1971.pdf),” STOC 1971 — author-hosted PDF.

[2] Gennaro, Gentry, Parno, Raykova, “[Quadratic Span Programs and Succinct NIZKs without PCPs](https://eprint.iacr.org/2012/215),” EUROCRYPT 2013 (the original QAP paper) — public IACR ePrint version, 2012/215; [PDF](https://eprint.iacr.org/2012/215.pdf).

[3] Ben-Sasson et al., “[Scalable, transparent, and post-quantum secure computational integrity](https://eprint.iacr.org/2018/046),” 2018 (a systematic formulation of AIR) — IACR ePrint; [PDF](https://eprint.iacr.org/2018/046.pdf).

[4] ethereum.org, “[Zero-knowledge rollups](https://ethereum.org/developers/docs/scaling/zk-rollups/),” accessed December 13, 2026 — explanation of rollup state transitions, public inputs, and proving EVM instructions.

[5] Scroll Documentation, “[zkEVM Overview](https://docs.scroll.io/en/technology/zkevm/zkevm-overview/),” accessed December 13, 2026 — explanation of EVM execution traces and instruction-level checks.

[6] Ethereum Foundation, “[Shipping an L1 zkEVM #1: Realtime Proving](https://blog.ethereum.org/en/2025/07/10/realtime-proving),” July 10, 2025 — design proposal for proving L1 block execution with multiple zkVMs.

[7] ethereum.org, “[zkEVM for L1 block verification](https://ethereum.org/roadmap/zkevm/),” last updated November 20, 2026 — distinction between L1 block proving and rollup zk-EVMs, with research status.

## Suggested classroom questions

- Have students introduce intermediate variables and perform the R1CS conversion in Section 3.3 themselves to gain practical experience with arithmetization.
- Ask when addition can be absorbed into a linear combination and when a separately stored value needs an equality constraint, to develop their understanding of linear combinations and nonlinearity.
- After presenting AIR transition constraints, ask why AIR feels more natural even though the same computation could be expressed in R1CS. Use this to explore the difference in design philosophy.

---

## Session 4 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 4 exercise](../exercises/session-04).
