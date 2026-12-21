---
outline: [2, 4]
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
import BooleanCircuitOverview from "../../.vitepress/theme/BooleanCircuitOverview.vue";
import CircuitSatExample from "../../.vitepress/theme/CircuitSatExample.vue";
import TwoColorSatReduction from "../../.vitepress/theme/TwoColorSatReduction.vue";
import R1CSQAPPrivacyFlow from "../../.vitepress/theme/R1CSQAPPrivacyFlow.vue";
import IopCommitmentSequence from "../../.vitepress/theme/IopCommitmentSequence.vue";
import CookLevinConstruction from "../../.vitepress/theme/CookLevinConstruction.vue";
</script>

# Session 4: Arithmetization techniques and complexity theory

<strong>Author: Shigeichiro Yamasaki (山崎重一郎)</strong><br>
Created: September 26, 2026<br>
Last updated: December 20, 2026

[Session index](./sessions) · [Glossary](./glossary) · [Topic index](./topics) · [Session 4 in the syllabus](./#session-4) · [Session 4 exercises](../exercises/session-04)

Preparation: [program meaning](./program-semantics)—read computation as inputs, outputs, states, and transitions.

::: tip Prerequisite terms
New to NP relations, circuits or constraints? Open the [Session 4 term guide](./terms/). Each of its eight explanations includes a worked example and a self-check. Links in the lecture also lead directly to the relevant page.
:::

[Worked example: express balanced deposits and withdrawals with constraints and polynomials](../exercises/session-04#program) — matrices, interpolated polynomials, traces and a runnable Ruby example.

## Context and learning objectives

Last session introduced a way to test polynomial identities at random points. This session therefore develops the arithmetization introduced in Session 3 and asks how to express computational correctness as a concrete constraint system.

We compare two routes: from an arithmetic circuit (a circuit that computes over a finite field using addition and multiplication gates) to R1CS (Rank-1 Constraint System) and QAP, and from an execution trace to AIR. We also examine why general computation can be represented by circuits and constraints, using the Cook–Levin theorem and circuit complexity.

By the end of this session, you should be able to:

1. Express computational correctness as an assignment of values to variables that satisfies the constraints.
2. Distinguish the starting point and role of R1CS, QAP, and AIR.
3. Explain why general computation can be represented by circuits and constraints.

## 1. Representing computations with constraints

### 1.1 Expressing correctness as constraints

A constraint satisfaction problem (CSP) consists of variables, a domain of possible values for each variable, and conditions on those values. An assignment gives each variable one value. It satisfies the CSP only when all conditions hold at the same time. The decision question is whether any satisfying assignment exists. One cannot choose a different assignment for each condition.

For example, let $u,v\in\{0,1\}$ and require $u\ne v$. The assignment $(u,v)=(0,1)$ satisfies this condition. If we also require $u=v$, no assignment can satisfy both conditions. A CSP can ask for a satisfying assignment itself, but here we first focus on whether one exists.

The arithmetic constraints introduced in Session 3 are a kind of CSP in which variables range over a finite field and polynomial equalities impose the conditions. We now ask whether there is an assignment for which the public output $y=35$ is the result of computing $a^3+a+5$ on a secret input $a$. Let $t=a^2$ and $s=ta$. Over $\mathbb F_{101}$, impose

$$a\cdot a=t,\qquad t\cdot a=s,\qquad (s+a+5)\cdot1=y,\qquad y=35.$$

The assignment $(a,t,s,y)=(3,9,27,35)$ satisfies all four conditions. The assignment $(2,4,8,35)$ satisfies the first two but fails the output equation: $8+2+5=15\ne35$. This contrast shows why correct arithmetization must preserve the correspondence between valid computations and satisfying assignments. For integer computations, finite-field equality alone does not ensure integer equality; range constraints may also be needed.

Here, the computation rule and output $y=35$ are public. The witness is the secret input $a$, while the intermediate values $t$ and $s$ also form part of the satisfying assignment. A proof aims to establish that such an assignment exists without revealing its secret values. Completeness, soundness, and zero-knowledge are properties of the proof system, however, and are not guaranteed by arithmetization alone.

### 1.2 Program semantics: computation meaning and the standard for arithmetization

<strong>Program semantics</strong> is a mathematical account of which results a program returns for its inputs and which execution steps count as valid. To check an arithmetization, first define what a correct computation means; then ensure that the constraint system represents exactly that computation.

#### 1.2.1 Denotational semantics: define computation by its input and output

<strong>Denotational semantics</strong> assigns a mathematical object, such as a function, to a program to describe what it computes. Here we consider a deterministic program that terminates on every input.

The purpose of denotational semantics is to set a standard for deciding whether constraints describe the intended computation. Satisfying constraints alone does not show that they encode the right computation. A function specifies the correct output for each input, so we can compare the arithmetized constraints against that specification. In the example below, the function states the specification; the next subsection checks whether the arithmetic constraints preserve it.

Run the following program over $\mathbb F_{101}$:

$$
P:\quad t:=x\cdot x;\qquad y:=t+1
$$

Denotationally, the program is a function from its input to its output. Write this function as $f_P$:

$$
f_P:\mathbb F_{101}\to\mathbb F_{101},
\qquad
f_P(x)=x^2+1
$$

Thus, $f_P(3)=10$. This description specifies the correct output for each input without listing the individual commands used to compute it.

#### 1.2.2 Preserve denotational meaning with arithmetic constraints

For this example, define the <strong>program-specific constraint predicate</strong> $C_P$. It returns 1 exactly when both constraints hold, and 0 otherwise. Here, $t$ is the intermediate value:

$$
C_P(x,y,t)=1\quad\Longleftrightarrow\quad(x\cdot x=t)\land((t+1)\cdot1=y).
$$

Here $x$ and $y$ are public values, while $t$ is part of the satisfying assignment. For all $x,y\in\mathbb F_{101}$,

$$
f_P(x)=y
\quad\Longleftrightarrow\quad
\exists t\in\mathbb F_{101}\;C_P(x,y,t)=1.
$$

For the forward direction, choose $t=x^2$; both constraints then hold. For the reverse direction, the constraints imply $t=x^2$ and $y=t+1$, so $y=x^2+1$. This two-way correspondence shows that the constraints preserve the denotational meaning.

In this example, the first arithmetic constraint checks $x\cdot x=t$; the second checks $(t+1)\cdot1=y$. If the output condition is omitted, values other than $y=10$ may be accepted for $x=3$. If the intermediate-value condition is omitted, the system no longer checks that $t$ is the square of its input. Only the combined constraints and public input/output conditions express the whole function. QAP combines already defined arithmetic constraints into a polynomial divisibility condition; it does not define the program's specification.

Finite-field operations are performed modulo 101. If the intended specification uses integers, finite-field equalities alone do not imply integer equalities. Range constraints must also rule out wraparound modulo the field size.

#### 1.2.3 Operational semantics: define execution by state transitions

<strong>Operational semantics</strong> defines a program through rules that change the computation state one step at a time. An execution state is called a <strong>configuration</strong> and is written $\langle P,\sigma\rangle$, where $P$ is the remaining commands and $\sigma$ records the current variable values. The left part is the remaining program; the right part is the current state.

The purpose of operational semantics is to make it possible to check whether an execution follows the program’s rules on the way to its result. By contrast, denotational semantics specifies the correct input-output result but does not say how to check the intermediate computation states. Operational semantics represents execution as a sequence of configurations, so each step can become a constraint. The initial and final states can also become boundary conditions. A finite run can then be recorded as an execution trace and checked with AIR. Thus, denotational semantics supplies the standard for the correct result, while operational semantics supplies a way to constrain the execution that produces it.

Run the same program with $x=3$. Its configurations transition as follows:

$$
\langle P_0,\sigma_0\rangle
\to
\langle P_1,\sigma_1\rangle
\to
\langle\mathrm{halt},\sigma_2\rangle
$$

Here $P_0$ is the two-command program and $P_1$ is the second command. The states are $\sigma_0=\{x\mapsto3\}$, $\sigma_1=\{x\mapsto3,t\mapsto9\}$, and $\sigma_2=\{x\mapsto3,t\mapsto9,y\mapsto10\}$. The table of this step-by-step execution is an <strong>execution trace</strong>.

| Step | Commands remaining | $x$ | $t$ | $y$ |
| ---: | --- | ---: | ---: | ---: |
| 0 | $t:=x\cdot x;\ y:=t+1$ | 3 | — | — |
| 1 | $y:=t+1$ | 3 | 9 | — |
| 2 | halt | 3 | 9 | 10 |

The dashes mean that a value has not yet been recorded in this explanatory table; they are not finite-field elements. An actual trace uses fixed-width values, including entries that are not yet used, and defines them together with columns such as the program position.

#### 1.2.4 Check execution traces with AIR constraints

<strong>AIR (Algebraic Intermediate Representation)</strong> expresses states at each execution step and the conditions between adjacent states as polynomial constraints over a trace.

Here, conditions on adjacent rows are called <strong>transition constraints</strong>, while conditions on particular rows, such as the first or last row, are called <strong>boundary constraints</strong>. The former check how states connect; the latter specify where the computation starts or ends.

For this example, the trace must satisfy three kinds of conditions:

- **Initial boundary condition:** the first row has $x=3$ and begins at the first command.
- **Transition conditions:** the first transition has $t_{\mathrm{next}}=x\cdot x$; the next has $y_{\mathrm{next}}=t+1$. The program position advances at each transition.
- **Final boundary condition:** execution has halted on the last row and $y=10$.

A table satisfying all three conditions represents an execution that follows the program. For example, a table recording $t=8$ at the first transition is rejected because $3\cdot3=9$. Adjacent-row equations alone may leave traces that start from arbitrary states or stop early. The initial state, instruction order, termination point, and output condition also matter.

However, interpolating the values of a trace into polynomials does not make the trace a valid execution, since any finite table can be interpolated. AIR's transition and boundary constraints therefore check that the interpolated values are ordered according to the program's rules.

#### 1.2.5 Arithmetization correctness: connect both semantics to constraints

As we have seen, denotational semantics specifies the correct output for an input. By contrast, operational semantics specifies the allowed execution steps that reach that output. Accordingly, there are two routes for expressing this computation as constraints: from an arithmetic circuit to R1CS, and from an execution trace to AIR. The first constrains each gate operation and the input/output conditions; the second constrains state transitions and initial/final conditions. These are alternative representations of the same computation, not consecutive steps. Moreover, QAP is a later transformation that combines an existing R1CS constraint system into a polynomial divisibility condition.

The examples serve different purposes. Sections 1.2.1–1.2.4 use a two-command program to distinguish input-output meaning from execution steps. Figures 04-4 and 04-5 and Sections 3.3 and 4.3 use $a^3+a+5$, which makes a small set of multiplication constraints easy to follow. Section 5.4 uses repeated squaring to make recurring state transitions visible.

Figures 04-4 and 04-5 use the same program $P:a\mapsto a^3+a+5$ and target output $y=35$. Let the public instance be $u=(P,y=35)$, and let $a$, the input to the program, be a private witness. Here $u$ denotes the whole statement being proved, while $a$ denotes the program's input. Figure 04-4 turns each arithmetic-circuit gate into R1CS constraints and uses the last constraint to bind the output to the public value $35$. Figure 04-5 records the same computation as an execution-trace table, then uses AIR to check each transition and the initial/final conditions. The downward arrows show how the computation is represented as a constraint system.

The constraint-satisfaction question in the figures is: “Do values $a,t,s$ exist such that $t=a^2$, $s=ta$, and $s+a+5=35$?” Here the witness is $w=(a,t,s)$, and the displayed assignment $(a,t,s)=(3,9,27)$ is one solution. An application may instead make $a$ public; then the public data include $a=3$, while the witness contains only intermediate values. Which values are public is part of the statement being proved, not a difference between R1CS and AIR.

When both program input $r$ and expected output $y$ are public, a correct arithmetization of a deterministic program $P$ that halts in finite time must satisfy

$$
f_P(r)=y
\quad\Longleftrightarrow\quad
\exists w\;C_P(r,y,w)=1.
$$

Here $C_P$ is the constraint predicate for program $P$, and $w$ contains intermediate values or an execution trace. This equivalence has two directions. A correct execution must yield a satisfying $w$; every satisfying $w$ must describe a valid execution. The first direction alone would still allow an incorrect execution to satisfy the constraints.

A proof system proves that an assignment satisfying program $P$'s constraint predicate $C_P$ exists for the public input. Its soundness does not by itself guarantee that $C_P$ preserves the meaning of the original program. We must separately verify the two-way correspondence between program semantics and the R1CS or AIR encoding. For loops and branches, the execution bound, branch conditions, and termination conditions must also be included. See the [program semantics guide](./program-semantics) for details.

The table summarizes the roles of the three forms. R1CS and AIR express a computation as constraints; QAP combines an already defined R1CS system using polynomials.

| Representation | Starts from | Relation to semantics |
| --- | --- | --- |
| Arithmetic circuit → R1CS | Gates and wires | Constrains each operation, intermediate value, and public input/output. |
| R1CS → QAP | A collection of computation constraints | Combines an existing constraint system into a polynomial divisibility condition. |
| Execution trace → AIR | States ordered by time | Constrains allowed state transitions, the initial state, and termination conditions. |

Sections 3.3 and 4.3 use another computation to work through the R1CS matrix representation and its conversion to QAP. Section 5.4 expresses a repeated-squaring computation as AIR constraints.
<ArithmetizationPaths en />

## 2. Complexity-theoretic background

### 2.1 Decision problems, languages, and constraint relations

#### 2.1.1 Decision problems, languages, and witness relations

A <strong>decision problem</strong> asks for a “yes” or “no” answer for each input. When inputs are encoded as finite strings, the set of inputs whose answer is “yes” is called a <strong>language</strong>. Thus, $x\in L$ means that the answer for input $x$ is “yes.”

For a language in NP, a “yes” answer has a witness $w$ whose length is polynomial in the input length and whose correctness can be checked in polynomial time. The <strong>witness relation</strong> $R$ specifies which pairs $(x,w)$ pass this check. Write its Boolean predicate as $R(x,w)\in\{0,1\}$, where $R(x,w)=1$ means that the pair is accepted. The relation defines the language

$$L_R=\{x\mid\exists w\;R(x,w)=1\}.$$

In other words, the decision problem answers “yes” exactly when at least one witness satisfies the relation.

#### 2.1.2 Constraint relations: existence of a satisfying assignment

In arithmetization, the general <strong>constraint relation</strong> $\mathcal R_C$ is the set of tuples $(x,w,\mathbf z)$ that satisfy all constraints, where $x$ is public input, $w$ is a witness, and $\mathbf z$ contains intermediate values. Define the 0/1 <strong>membership predicate</strong> $r_C$ by

$$r_C(x,w,\mathbf z)=1\quad\Longleftrightarrow\quad(x,w,\mathbf z)\in\mathcal R_C.$$

The constraint system therefore defines the language

$$L_{\mathcal R_C}=\{x\mid\exists w,\mathbf z\;(x,w,\mathbf z)\in\mathcal R_C\}.$$

<strong>QAP and AIR are not languages; they are ways to represent constraint relations for a computation.</strong> The accepted inputs are determined only after specifying the computation, which inputs are public, and which constraints must hold. QAP represents an existing constraint system with polynomials; AIR represents constraints over an execution trace.

#### 2.1.3 The Cook–Levin theorem: converting NP decision problems into formulas

The previous subsection described $x\in L$ as the existence of a witness $w$ satisfying the required relation. This subsection turns that existence question into Boolean satisfiability.

##### 2.1.3.1 Boolean formulas and satisfying assignments

A Boolean variable takes one of two values, 0 (false) or 1 (true). A Boolean formula combines Boolean variables with negation $\lnot$, conjunction $\land$, and disjunction $\lor$. A variable or its negation is called a literal.

Consider

$$\varphi=(p\lor q)\land(\lnot p\lor r).$$

Under the assignment $\alpha(p)=0,\alpha(q)=1,\alpha(r)=0$, the first parenthesized expression evaluates to $0\lor1=1$, and the second to $1\lor0=1$. Thus the whole formula is true. Giving every variable in a formula a value of 0 or 1 is called an assignment. If the formula evaluates to true under that assignment, the assignment satisfies the formula. A formula is satisfiable if at least one such assignment exists.

<strong>SAT (the Boolean satisfiability problem)</strong> is the decision problem of determining whether a Boolean formula $\varphi$ is satisfiable. In other words, the answer is “yes” if at least one assignment makes $\varphi$ true, and “no” if every assignment makes it false. Formally,

$$\mathrm{SAT}=\{\langle\varphi\rangle\mid \exists\alpha\;\varphi(\alpha)=1\}.$$

Here $\langle\varphi\rangle$ is a finite encoding of the formula. SAT is in NP because a proposed assignment $\alpha$ can be checked by evaluating each Boolean operation and confirming whether $\varphi(\alpha)=1$. The assignment has at most as many bits as the formula has variables, and the check takes polynomial time in the formula's length.

##### 2.1.3.2 The Cook–Levin theorem and SAT's NP-completeness

The <strong>Cook–Levin theorem</strong> says that, for every language $L\in\mathrm{NP}$ and input $x$, a Boolean formula $\varphi_x$ can be constructed in polynomial time while preserving the equivalence

$$x\in L\quad\Longleftrightarrow\quad \varphi_x\text{ is satisfiable}.$$

The input $x$ is fixed. In the standard presentation of the Cook–Levin theorem, a nondeterministic Turing machine $M$ guesses a candidate witness $w$ and runs the verifier $V(x,w)$. A configuration consists of the tape symbols, the read/write head position, and the control state. A <strong>computation tableau</strong> is a table whose rows list configurations in time order, starting with the initial one. Each cell records a tape symbol, and the cell under the head also records the control state. The formula $\varphi_x$ requires the first row to match fixed input $x$, every adjacent pair of rows to follow one permitted step of $M$, and the final row to be accepting.

<CookLevinConstruction en />

The figure uses a small machine to show how tape symbols, the head, and the control state are recorded in each configuration, and how one of the nondeterministic branches can accept. For a general language $L$, if a witness $w$ is accepted, then $M$ can guess $w$ and has an accepting computation history. The corresponding assignment makes $\varphi_x$ true. Conversely, any assignment satisfying $\varphi_x$ describes a valid history ending in an accepting state, and therefore gives an accepted witness. Thus $\varphi_x$ is satisfiable exactly when $x\in L$. Since $M$ runs in polynomial time, the tableau, the formula, and the time needed to construct it are polynomially bounded.

This is a polynomial-time many-one reduction, as defined in Session 1. Every NP problem reduces to SAT, so SAT is NP-hard. SAT is also in NP. A problem is NP-hard if every problem in NP has a polynomial-time many-one reduction to it. A problem is NP-complete if it is NP-hard and also belongs to NP. Therefore, SAT is NP-complete.

##### 2.1.3.3 Supplement: CNF and 3-SAT

This subsection introduces CNF, a standard form for Boolean formulas, and 3-SAT, a restricted version. A <strong>clause</strong> is a disjunction of literals. A formula is in <strong>conjunctive normal form (CNF)</strong> if it is a conjunction of clauses. For example,

$$ (p\lor\lnot q\lor r)\land(\lnot p\lor q\lor q) $$

is a CNF formula with two clauses. Under $\alpha(p)=0,\alpha(q)=0,\alpha(r)=0$, the first clause evaluates to $0\lor1\lor0=1$ and the second to $1\lor0\lor0=1$, so the formula is satisfied. <strong>3-SAT</strong> asks whether a CNF formula whose clauses each contain at most three literals has a satisfying assignment.

3-SAT is an example of a problem with bounded clause length. Here we introduce only its definition and do not prove its NP-completeness.

##### 2.1.3.4 Example: reduce 2-colorability of a three-vertex path to SAT

This example follows a small NP decision problem through the Cook–Levin construction. In the 2-colorability problem, assign one of two colors to every graph vertex so that the endpoints of each edge have different colors. Let the fixed input graph $G$ be the path with vertices $A,B,C$ and edges $\{A,B\}$ and $\{B,C\}$.

Represent the two colors by bits. A coloring $a,b,c\in\{0,1\}$ is a witness. The verifier checks $a\ne b$ for edge $\{A,B\}$ and $b\ne c$ for edge $\{B,C\}$. The witness $(a,b,c)=(0,1,0)$ passes both checks, so this graph is a yes-instance. The problem is in NP because a proposed coloring can be checked by comparing the endpoint colors of every edge in polynomial time.

In the Cook–Levin construction, fix the graph $G$ and let a nondeterministic Turing machine $M_G$ guess a coloring and verify it. Figure 04-6 uses a separate small machine to show how tape symbols and states are recorded in cells. It does not depict the full computation of $M_G$. For this example, the formula requires the guessed colors and edge checks to form a valid computation that reaches an accepting state. If $\mathbf T$ denotes all Boolean variables for the tableau, the Cook–Levin formula has the conceptual form

$$\Phi_G(\mathbf T)=\mathrm{Init}_G(\mathbf T)\land\mathrm{Step}_{M_G}(\mathbf T)\land\mathrm{Accept}(\mathbf T).$$

$\mathrm{Init}_G$ describes an initial configuration containing the fixed input $G$. $\mathrm{Step}_{M_G}$ requires adjacent configurations to follow permitted transitions of $M_G$. $\mathrm{Accept}$ requires the final configuration to be accepting. Thus, $\Phi_G$ is satisfiable exactly when an accepting coloring exists for $G$.

For this small example, instead of writing out all the auxiliary variables for the computation tableau, we can translate the verifier's edge checks directly into a SAT formula over the color bits. For a general graph $G=(V,E)$, let $c_v$ be the color bit assigned to each vertex $v$. Define

$$\psi_G(\{c_v\}_{v\in V})=\bigwedge_{\{u,v\}\in E}\bigl((c_u\lor c_v)\land(\lnot c_u\lor\lnot c_v)\bigr).$$

For each edge, $(c_u\lor c_v)$ rules out assigning 0 to both endpoints, while $(\lnot c_u\lor\lnot c_v)$ rules out assigning 1 to both. Together, they allow only different endpoint colors. The input graph $G$ has edges $\{A,B\}$ and $\{B,C\}$, so the formula expands to

$$\psi_G(a,b,c)=(a\lor b)\land(\lnot a\lor\lnot b)\land(b\lor c)\land(\lnot b\lor\lnot c).$$

Figure 04-7 shows how the coloring is mapped to SAT variables and how each edge condition becomes two clauses. Under $(a,b,c)=(0,1,0)$, the endpoint bits differ on both edges, so all four clauses are true.

<TwoColorSatReduction :en="true" />

The first two clauses express $a\ne b$, and the last two express $b\ne c$. As Figure 04-7 shows, assigning $(a,b,c)=(0,1,0)$ satisfies $\psi_G$. This gives a concrete SAT yes-instance corresponding to the graph-coloring input. For a triangle, adding two more clauses for $c\ne a$ makes the formula unsatisfiable, since three bits cannot all have pairwise different values.

The formula $\psi_G$ is a compact rewrite of the conditions checked by this tiny verifier. The general Cook–Levin construction directly includes auxiliary variables for tape cells and machine configurations, along with constraints for valid transitions. Because this verifier is simple, we can manually simplify those conditions to an equivalent formula over only the color bits. In general, the theorem guarantees that the tableau formula can be constructed in polynomial time and preserves satisfiability. It does not say the resulting formula is always as short as this example. 2-colorability can itself be solved efficiently, so this example illustrates how NP verification corresponds to SAT rather than NP-hardness.

#### 2.1.4 From circuit satisfiability to finite-field constraints

This section rewrites the acceptance condition of a Boolean circuit as arithmetic constraints over a finite field. The bridge has two steps. First, represent the bits 0 and 1 as field elements, and express each logic gate with an arithmetic formula over the field. Then record the relationships among wire values as R1CS constraints. These steps preserve the answer to CircuitSAT's question, “Does some input bit string make the output 1?”, as the answer to whether some assignment satisfies all R1CS constraints.

##### 2.1.4.1 What CircuitSAT asks

For arithmetization, we move directly from SAT to circuit satisfiability without reducing SAT to 3-SAT. Here, a <strong>Boolean circuit</strong> is a computation graph whose AND, OR, NOT, and other logic gates are connected by wires. <strong>CircuitSAT (the circuit satisfiability problem)</strong> asks whether some choice of input bits makes the circuit output 1. A Boolean formula can be represented directly as a Boolean circuit by connecting its logical operations as gates.

<BooleanCircuitOverview en />

Figure 04-9 shows a concrete CircuitSAT instance using the circuit in Figure 04-8.

<CircuitSatExample en />

With input $(a,b,c)=(1,1,1)$, the circuit outputs $o=1$. This single input is enough for the answer to CircuitSAT to be yes. CircuitSAT does not ask whether every input makes the output 1. It asks whether at least one such input exists.

An NP verifier $V(x,w)$ can also be expanded into a Boolean circuit. Fix the public input $x$ in that circuit and leave the candidate witness $w$ as its input. Call the resulting circuit $C_x$:

$$C_x(w)=1\quad\Longleftrightarrow\quad V(x,w)=1.$$

Since the verifier runs in polynomial time, the number of circuit gates is polynomial in the input length. Thus, $x\in L$ means that the output of $C_x$ is 1 for at least one accepting witness $w$. The circuit $C_x$ can be constructed from $x$ in polynomial time, so this gives a polynomial-time reduction from any problem in NP to CircuitSAT. CircuitSAT also belongs to NP because a proposed input can be checked by evaluating its gates in polynomial time. Therefore, CircuitSAT is NP-complete. So far, we have represented NP verification as computation on bits. We have not yet obtained constraints over a finite field.

##### 2.1.4.2 Representing bits with finite-field variables

The wires of a Boolean circuit carry bits, either 0 or 1. We can use those same values as elements of a finite field $\mathbb F$. However, $\mathbb F$ may contain elements besides 0 and 1. Therefore, if a wire variable were allowed to take any field element, the assignment might satisfy equations without representing a Boolean computation.

For each wire variable $r$ that represents a bit, impose

$$r(r-1)=0.$$

Fields have no zero divisors, so this product is zero only when $r=0$ or $r-1=0$. The constraint therefore restricts $r$ to 0 or 1, preserving its meaning as a Boolean wire.

##### 2.1.4.3 Replacing logic gates with arithmetic constraints

Like a Boolean circuit, an arithmetic circuit assigns variables to its wires. However, they differ in the values and operations they use. Boolean circuits carry 0/1 values and use AND, OR, and NOT. By contrast, arithmetic circuits carry finite-field elements and use addition and multiplication. The CircuitSAT inputs and logic-gate outputs must still be bits. Thus, we use field equations while also enforcing the bit constraints introduced above.

When inputs are restricted to 0 and 1, each Boolean gate can be expressed by a field formula. In Figure 04-8, let $p=a\land b$, $n=\lnot c$, and $o=p\lor n$. The corresponding formulas are:

<strong>Linear combination</strong> means a sum of variables multiplied by field coefficients. To represent a constant term, the assignment vector includes a coordinate fixed to 1. An <strong>R1CS constraint</strong> is a finite-field equation in which a product of two linear combinations equals a third linear combination. If $\mathbf v$ is a variable assignment and $\ell_1,\ell_2,\ell_3$ are linear combinations, its form is

$$\ell_1(\mathbf v)\ell_2(\mathbf v)=\ell_3(\mathbf v).$$

<div class="captioned-table" id="table-04-1" role="group" aria-labelledby="table-caption-04-1">

<p class="table-caption" id="table-caption-04-1"><strong>Table 04-1：Map Boolean gates to finite-field R1CS constraints</strong></p>

| Boolean gate | Arithmetic formula | Constraint over the finite field |
| --- | --- | --- |
| AND: $p=a\land b$ | $p=ab$ | $(a)(b)=p$ |
| NOT: $n=\lnot c$ | $n=1-c$ | $(1)(1-c)=n$ |
| OR: $o=p\lor n$ | $o=p+n-pn$ | $(p)(n)=p+n-o$ |

</div>

The OR constraint is obtained by rearranging $o=p+n-pn$. Since $a,b,c,p,n,o$ represent bits, impose $r(r-1)=0$ for each of them as well. Every gate equation in the table and every bit constraint now has the R1CS form. Collecting these constraints gives an R1CS; its matrix representation is introduced in Section 3.

R1CS is not itself an arithmetic circuit. An arithmetic circuit displays the computation as gates and wires. R1CS records the equations that the wire values must satisfy for each gate to be correct. An implementation may translate an arithmetic circuit into R1CS, or may create constraints directly from Boolean gates. Both approaches express the circuit's acceptance condition as a finite-field constraint-satisfaction problem.

##### 2.1.4.4 Correspondence between CircuitSAT and constraint satisfaction

For input $(a,b,c)=(1,1,1)$ in Figure 04-9, the AND output is $p=1$, the NOT output is $n=0$, and the OR output is $o=1$. These values satisfy every gate equation and bit constraint, as well as the output condition $o=1$. For a different input, $(1,0,1)$, the gate outputs are $p=0$, $n=0$, and $o=0$. The gate equations still hold, but the output condition fails. Thus, a correctly computed circuit output is not enough; it must also be 1 for the input to solve CircuitSAT.

The correspondence works in both directions. If some circuit input makes the output 1, assigning each wire its computed value gives a finite-field assignment satisfying all constraints. Conversely, if an assignment satisfies all constraints, the bit conditions force every wire to be 0 or 1, and the gate equations enforce the corresponding Boolean operations. It therefore describes a circuit input whose output is 1. A satisfying assignment exists exactly when the CircuitSAT answer is yes.

For a verifier circuit with fixed public input $x$, write this equivalence as

$$x\in L\quad\Longleftrightarrow\quad \exists w,\mathbf h\;\left(\bigwedge_{i=1}^{m}q_i(x,w,\mathbf h)=0\;\land\;o=1\right)$$

where $w$ is the witness input, $\mathbf h$ contains intermediate wire values, and the $q_i$ are the bit and gate constraints. The output condition $o=1$ is also a constraint. This step produces an R1CS describing the computation; it does not by itself give a zero-knowledge proof that hides the witness.

The Cook–Levin theorem reduces general NP problems to satisfiability. However, it does not directly produce finite-field constraints. The gate-by-gate translation above supplies that additional step from a Boolean circuit to R1CS. QAP then combines the R1CS constraints into a polynomial divisibility condition. By contrast, building AIR from an execution trace is a different arithmetization route, in which state transitions, rather than circuit gates, become constraints.

### 2.2 Representing computation with circuits and execution traces

When choosing an arithmetization representation, inspect the unit used to describe the computation. A circuit represents operation gates and dependencies between the values flowing along their wires. By contrast, an execution trace represents the state at each step and the transition from one state to the next.

Circuit size is the number of gates. Circuit depth is the number of gates on the longest dependency path from an input to an output. Size estimates the total computational work, while depth helps estimate how many rounds of computation dependencies require. Gates that do not depend on one another can be evaluated in parallel.

| Aspect | Circuit representation | Execution-trace representation |
| --- | --- | --- |
| Unit of computation | Operation gates and dependencies between their values | State at each step and transitions between states |
| Organization | A directed acyclic graph of gates and wires | A table of states ordered by time |
| Condition checked by arithmetization | Each gate output equals the result of its operation | Each next state follows the transition rule |
| Representative constraint form | R1CS and related forms | AIR |

For example, consider computing the sum of an input sequence by accumulation:

$$u_0=0,\qquad u_{i+1}=u_i+a_i$$

An execution trace records the input $a_i$ and accumulated value $u_i$ in each row. AIR imposes a transition condition stating that the next accumulated value equals the current value plus the input. The same form of constraint can be applied at every step of a repeated computation.

A circuit expands a computation with a fixed number of iterations into gates for those iterations. When each result in an accumulation feeds the next operation, this direct expansion has a long dependency path. If the order of addition may be changed, a tree-shaped circuit can reduce the depth.

Fixed-iteration computations can be expanded into circuits, and computations described by state transitions can be represented as execution traces. Thus, the same computation may admit both representations. To choose one, inspect dependencies and repetition patterns, along with the circuit's gate count or the trace's number of rows and state width, and the resulting constraint count. These quantities help estimate proving cost, but the actual cost also depends on the arithmetization and proof-system implementation.

### 2.3 Summary: from NP acceptance to SAT and arithmetization

#### 2.3.1 What the Cook–Levin theorem guarantees

Fix an input $x$ and an NP verifier $V$. The Cook–Levin theorem gives a polynomial-time construction that turns the existence of an accepting verification of some witness $w$ into the satisfiability of a Boolean formula $\varphi_{V,x}$ [1][8]. The formula's variables represent a candidate witness and its computation history. The history is a table whose rows record the machine configuration at each time. The formula checks the initial configuration, each permitted transition between adjacent configurations, and the accepting state. Thus, $\varphi_{V,x}$ is satisfiable exactly when there is a witness $w$ for which $V(x,w)$ accepts.

The theorem gives a general way to encode NP acceptance as SAT. It does not itself output finite-field constraints or a zero-knowledge proof. Translating a SAT formula or Boolean circuit into arithmetic constraints requires an additional arithmetization step.

#### 2.3.2 Practical translation to SAT: bounded model checking

Bounded model checking (BMC) expands a program's execution to a specified number of steps or depth, then asks a SAT solver whether an execution in that range violates a property. CBMC takes a C/C++ program and assertions to check, unwinds loops up to configured bounds, and translates the resulting execution conditions into a SAT formula [12][13].

The formula represents the existence of an input and execution path that follow the program's rules and violate an assertion. If the formula is satisfiable, its satisfying assignment can be used to recover a counterexample input and path. If it is unsatisfiable, there is no counterexample within the encoded bound. Unless the loop and recursion bounds are known to cover all relevant executions, this result alone does not prove safety beyond those bounds.

These tools, like the Cook–Levin construction, turn computational conditions into SAT satisfiability, but their translation is specialized to a programming language and execution bound. More specifically, Cook–Levin encodes the computation history of an NP verifier in general form, whereas CBMC analyzes C/C++ operations and control flow to build a formula for finding bounded counterexamples. CBMC is therefore a practical, model-specific verifier that uses SAT translation, rather than a general-purpose compiler that emits the Cook–Levin tableau for every NP problem.

#### 2.3.3 SNARK tools work with circuit constraints

By contrast, in practical SNARK development, the developer describes the relation to be proved as a circuit or a constraint system. For example, Circom compiles a circuit written in the Circom language into R1CS and code for computing the witness [9]. snarkjs takes the R1CS and the computed witness to perform setup, proof generation, and verification [10]. It is therefore not a general-purpose compiler that accepts an arbitrary NP problem and converts it to a SAT formula using the Cook–Levin construction.

The proof system then processes the constraint representation in a protocol-specific way. Groth16 combines R1CS constraints into QAP polynomial divisibility [2]. PLONK-family systems use a different arithmetization and polynomial commitment [10]. In either case, the proof establishes that a witness satisfying the constraints exists. Witness hiding and succinct proofs come from the chosen zero-knowledge proof protocol, not from Cook–Levin.

#### 2.3.4 STARK tools work with execution traces and AIR

By contrast, an AIR-based STARK records a program or virtual-machine computation in an execution trace. It expresses the initial and final states and transitions between adjacent steps as polynomial constraints. The prover then commits to trace evaluations and uses FRI, among other checks, to establish the required low-degree and constraint properties [3][11]. For example, the RISC Zero zkVM documentation describes this flow from program execution to a trace, AIR constraints, and FRI [11].

An NP verifier $V$ can be implemented as a program that takes input $x$ and witness $w$ and outputs accept or reject. If a STARK execution environment can represent that program's computation with constraints, the accepting computation of $V(x,w)$ can be the statement being proved. The toolchain's compiler or execution environment implements this connection. Cook–Levin itself does not generate AIR.

Cook–Levin tableaux and STARK execution traces share the idea of ordering computation states in time and checking transitions between neighboring states. However, their representations differ. Cook–Levin encodes the history as a Boolean formula and reduces the problem to SAT. By contrast, AIR expresses trace transitions over a finite field as polynomial constraints. AIR is therefore not an output directly generated by the Cook–Levin theorem. It is another arithmetization of an accepting computation.

The distinctions can be summarized as follows.

| Role | Input and intermediate representation | What is checked |
| --- | --- | --- |
| Cook–Levin theoretical reduction | $x$, verifier $V$, and Boolean formula $\varphi_{V,x}$ encoding a computation history | SAT represents whether an accepting witness and computation history exist |
| SAT-based bounded model checking | A program, a property to check, and an execution-unwinding bound | SAT determines whether an execution within the bound violates the property |
| Circuit-based SNARK tools | A described circuit, R1CS, and a proving witness | A witness satisfying the finite-field constraints exists |
| AIR-based STARK tools | A program or virtual machine, execution trace, and AIR | An accepting trace satisfies transition and boundary constraints |

These approaches share the idea of rewriting an acceptance condition as a finite set of mechanically checkable conditions. However, their representations differ across SAT formulas, R1CS and QAP, and AIR. Cook–Levin establishes the generality of this idea in complexity theory. In contrast, circuit compilers for SNARKs, execution environments for STARKs, and proof tools use constraint representations suited to the computation and the desired efficiency.


---

## 3. R1CS: Rank-1 Constraint System

### 3.1 Matrix representation

Write the standard R1CS form introduced in Session 3 using matrices. Collect intermediate values as variables. Let $\mathbf{z}=(1,x_1,\dots,x_n,w_1,\dots,w_m)^T$ include the constant one, [public inputs and witness](./terms/np-relations). Represent the constraints on this vector with three matrices $(A,B,C)$. Here, $A$ records coefficients for the left linear combination, $B$ for the right linear combination, and $C$ for the linear combination on the right-hand side. For example, with variable order $\mathbf z=(1,x,t)^T$, the multiplication constraint $x\cdot x=t$ gives

$$A=\begin{bmatrix}0&1&0\end{bmatrix},\qquad B=\begin{bmatrix}0&1&0\end{bmatrix},\qquad C=\begin{bmatrix}0&0&1\end{bmatrix}.$$

Multiplying each row by $\mathbf z$ gives $x,x,t$, respectively, so these three matrices encode $x\cdot x=t$.

Repeat this process for every constraint, keeping the columns in the same order as the variables in $\mathbf z$. Use zero for variables absent from an expression, and put a constant term in the first column, whose coordinate is fixed to one. Thus, **each column corresponds to a variable position, and each row corresponds to a constraint. The matrices contain expression coefficients, rather than the assigned variable values.**

For example, with $\mathbf z=(1,x_1,w_1,w_2)^T$, consider

$$(x_1+2w_1)\,w_2=3+w_1.$$

The corresponding rows are:

| Matrix | Expression represented by this row | Coefficients in column order $(1,x_1,w_1,w_2)$ |
| --- | --- | --- |
| $A$ | $x_1+2w_1$ | $(0,1,2,0)$ |
| $B$ | $w_2$ | $(0,0,0,1)$ |
| $C$ | $3+w_1$ | $(3,0,1,0)$ |

Multiplying these rows by $\mathbf z$ gives $x_1+2w_1$, $w_2$, and $3+w_1$, respectively. For a single constraint, these rows are the complete $1\times4$ matrices $A,B,C$. For additional constraints, append their coefficient rows to the respective matrices while keeping the same column order. Interpret all coefficients as elements of the chosen finite field. The three matrices constructed this way combine all constraints into one equation:

$$(A \mathbf{z}) \circ (B \mathbf{z}) = (C \mathbf{z}).$$

Read this equation row by row. Specifically, $\circ$ is the **Hadamard product** (entrywise product) introduced in Session 3. Each row requires that the product of two [linear combinations](./terms/linear-algebra) equal a third. The matrices therefore specify how the variables are combined for checking. A row’s residual, the left-hand side minus the right-hand side, must be zero for that constraint to hold.

<strong>Specify the field and dimensions.</strong> Let $K=\mathbb F_p$, let $N=1+n+m$ be the number of coordinates, and let $M$ be the number of constraints. The assignment $\mathbf z\in K^N$ is a column vector and $A,B,C\in K^{M\times N}$. All three matrix products therefore have $M$ entries. More precisely, the ordering above is written $(1,x_1,\dots,x_n,w_1,\dots,w_m)^T$.

In addition, write the rows as $a_i^T,b_i^T,c_i^T$, with coefficient column vectors in $K^N$. Define the dot product by

$$\langle a_i,\mathbf z\rangle=a_i^T\mathbf z=\sum_{j=0}^{N-1}a_{ij}z_j.$$

Each constraint is

$$\langle a_i,\mathbf z\rangle\langle b_i,\mathbf z\rangle-\langle c_i,\mathbf z\rangle=0\qquad(1\le i\le M).$$

This dot product is a sum of products over a finite field, not a measure of real-vector lengths or angles. Fixing $z_0=1$ lets us represent affine expressions such as $5+x+s$ by $(5,1,0,1,0)\mathbf z$. The constant coordinate must not be freely chosen.

Each matrix multiplication is linear, but multiplying the resulting entries makes <strong>R1CS a system of polynomial equations of degree at most two, not a system of linear equations</strong>.

Matrices $A,B,C$ are not the circuit wires themselves. Instead, first place each wire value in a coordinate of the assignment vector $\mathbf z$. Then, for each constraint row, record the coefficients of the left linear combination in $A$, the right linear combination in $B$, and the right-hand side in $C$. For example, if multiplication gate $G_1$ computes $x\cdot x=t$, then with $\mathbf z=(1,x,t,s,y)^T$, its coefficient vectors are $a_1=(0,1,0,0,0)^T$, $b_1=(0,1,0,0,0)^T$, and $c_1=(0,0,1,0,0)^T$. Their transposes are the first rows of the matrices, so $a_1^T\mathbf z=x$, $b_1^T\mathbf z=x$, and $c_1^T\mathbf z=t$. This row therefore expresses $x\cdot x=t$. Figure 04-10 shows the correspondence between circuit wires and coefficient-matrix rows.

<ArithmetizationWorkedExample :en="true" />

### 3.2 Why “rank-1”? A concrete example

#### The general outer product and its rank

For example, the constraint $z_3=z_1z_2$ uses $z_1$ in the left linear combination, $z_2$ in the right one, and $z_3$ as the result. Its quadratic part can be represented as the outer product of two coefficient vectors.

Let $u\in K^m$ and $v\in K^n$ be column vectors. The product of $u$ and the transposed row vector $v^T$, written $uv^T$, is their outer product. It is an $m$-by-$n$ matrix with entries

$$(uv^T)_{jk}=u_jv_k\qquad(1\le j\le m,\ 1\le k\le n).$$

For example, over the real numbers, if $u=(1,2)^T$ and $v=(3,4,5)^T$, then

$$uv^T=\begin{pmatrix}3&4&5\\6&8&10\end{pmatrix}.$$

Column $k$ is $v_k u$, so every column is a scalar multiple of the same vector $u$. Therefore, the outer-product matrix has rank at most one. It has rank one when both vectors are nonzero. Conversely, every rank-one matrix can be written as an outer product of two vectors.

#### Rank-one decompositions and low-rank approximation

A matrix $M\in K^{m\times n}$ of rank $r$ can be written exactly as a sum of $r$ outer products:

$$M=\sum_{j=1}^{r}u_jv_j^T,\qquad u_j\in K^m,\quad v_j\in K^n.$$

By contrast, for a large real matrix, one can approximate the original using only some of its outer-product terms. For a real matrix $M\in\mathbb R^{m\times n}$ of rank $r$, a singular value decomposition has the form

$$M=\sum_{j=1}^{r}\sigma_j u_jv_j^T,$$

where $u_j\in\mathbb R^m$ and $v_j\in\mathbb R^n$. The $u_j$ vectors are pairwise orthogonal unit vectors, as are the $v_j$ vectors. The nonnegative coefficients $\sigma_j$ are ordered from largest to smallest. Keeping the first $k<r$ terms gives

$$M_k=\sum_{j=1}^{k}\sigma_j u_jv_j^T.$$

The rank of $M_k$ is at most $k$. Among matrices of rank at most $k$, it minimizes the sum of squared differences between corresponding entries of $M$ and $M_k$. This is called low-rank approximation and is used, for example, in data compression. R1CS over a finite field uses exact equations and does not approximate the constraints.

#### Rank-1 in R1CS

For row $i$, let $a_i,b_i\in K^N$ be the two coefficient vectors. The coefficient matrix of the quadratic part is

$$Q_i=a_i b_i^T,$$

so

$$(a_i^T\mathbf z)(b_i^T\mathbf z)=\mathbf z^TQ_i\mathbf z.$$

Every column of $Q_i$ is a scalar multiple of $a_i$, so its rank is at most one. Its rank is one when both vectors are nonzero. <strong>Rank-1 refers to the rank of the quadratic part of each constraint, not to the ranks of the entire matrices $A,B,C$.</strong> Here $Q_i$ is an exact outer-product factorization, not a low-rank approximation. If the right-hand side is also absorbed into a quadratic form, the resulting coefficient matrix need not have rank one. Addition and constant multiplication are represented by linear combinations. Boolean circuits also need constraints requiring each bit to be zero or one.

### 3.3 A worked exercise

Use the relation “I know $x$ satisfying $x^3+x+5=35$.” Name the intermediate values and express their relationships as constraints. Include the output condition of 35.
Work over $K=\mathbb F_{101}$ and set $t=x^2$, $s=tx$, and $y=s+x+5$. Take $y=35$ as the public input and $(x,t,s)$ as the witness. For readability, reorder the coordinates as $\mathbf z=(1,x,t,s,y)^T$. Coordinate order is a convention, but the proof system must fix which coordinates are public.

[Figure 04-10](#figure-04-10) shows how each constraint is read as “left linear combination × right linear combination = result linear combination,” with the corresponding coefficients recorded in matrices $A,B,C$. In this coordinate order, the coefficient row for $\lambda_0+\lambda_xx+\lambda_tt+\lambda_ss+\lambda_yy$ is $(\lambda_0,\lambda_x,\lambda_t,\lambda_s,\lambda_y)$. Since the first coordinate is the constant 1, the constant 5 goes in the first position of its coefficient row.

Construct separate coefficient rows for the left expression, right expression, and result of each constraint. For the first constraint, $x\cdot x=t$, the row selecting $x$ goes into $A$ and $B$, while the row selecting $t$ goes into $C$. Thus, row 1 of both $A$ and $B$ is $(0,1,0,0,0)$, and row 1 of $C$ is $(0,0,1,0,0)$. In Figure 04-10, the two input wires $x$ and output wire $t$ of $G_1$ correspond to these three rows.

Apply the same procedure to the second constraint, $t\cdot x=s$. Row 2 of $A$ is $(0,0,1,0,0)$, row 2 of $B$ is $(0,1,0,0,0)$, and row 2 of $C$ is $(0,0,0,1,0)$. Write the third constraint, $s+x+5=y$, as $(5+x+s)\cdot1=y$. Its three coefficient rows are therefore $(5,1,0,1,0)$, $(1,0,0,0,0)$, and $(0,0,0,0,1)$, respectively. This is the output condition labeled $C_3$ in Figure 04-10.

Finally, stack the coefficient rows of $A$ from constraints 1 through 3, in order. Stack the rows of $B$ and $C$ in the same order. The result is the following triple of matrices. A row index identifies a constraint, and a column index identifies a coordinate of $\mathbf z$.

$$
A=\begin{pmatrix}0&1&0&0&0\\0&0&1&0&0\\5&1&0&1&0\end{pmatrix},\quad
B=\begin{pmatrix}0&1&0&0&0\\0&1&0&0&0\\1&0&0&0&0\end{pmatrix},\quad
C=\begin{pmatrix}0&0&1&0&0\\0&0&0&1&0\\0&0&0&0&1\end{pmatrix}.
$$

The three rows correspond to constraints and the five columns to coordinates. Multiplication gives

$$A\mathbf z=\begin{pmatrix}x\\t\\5+x+s\end{pmatrix},\quad
B\mathbf z=\begin{pmatrix}x\\x\\1\end{pmatrix},\quad
C\mathbf z=\begin{pmatrix}t\\s\\y\end{pmatrix}.$$

The rows encode $x\cdot x=t$, $t\cdot x=s$, and $(5+x+s)\cdot1=y$. To compare assignments, use the **residual vector**, which lists the difference between the two sides of each constraint. It is a vector of per-row residuals:

$$\mathbf r(\mathbf z)=(A\mathbf z)\circ(B\mathbf z)-C\mathbf z.$$

For the valid assignment $\mathbf z=(1,3,9,27,35)^T$,

$$\mathbf r(\mathbf z)=\begin{pmatrix}3\\9\\35\end{pmatrix}\circ\begin{pmatrix}3\\3\\1\end{pmatrix}-\begin{pmatrix}9\\27\\35\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}.$$

The zero vector shows that all three constraints hold.

Now change only $t$ to 8, giving $\mathbf z'=(1,3,8,27,35)^T$. Then

$$A\mathbf z'=\begin{pmatrix}3\\8\\35\end{pmatrix},\qquad B\mathbf z'=\begin{pmatrix}3\\3\\1\end{pmatrix},\qquad C\mathbf z'=\begin{pmatrix}8\\27\\35\end{pmatrix},$$

so

$$\mathbf r(\mathbf z')=\begin{pmatrix}3\\8\\35\end{pmatrix}\circ\begin{pmatrix}3\\3\\1\end{pmatrix}-\begin{pmatrix}8\\27\\35\end{pmatrix}=\begin{pmatrix}1\\-3\\0\end{pmatrix}=\begin{pmatrix}1\\98\\0\end{pmatrix}\ne\mathbf0.$$

All calculations are in $\mathbb F_{101}$, where $-3$ and $98$ are the same field element. The first and second residuals are nonzero, so constraints 1 and 2 fail. The third residual is zero, so constraint 3 holds. Comparing both assignments with the same residual vector makes each constraint's status visible row by row.

Here $y=35$ is fixed as the public input that specifies the proposition being verified. If $y$ were freely chosen, these three rows would not enforce output 35. A design hardcoding that output can add $(y-35)\cdot1=0$. These equations are over a finite field; integer applications such as balances additionally need range and wraparound analysis, as in the [deposit/withdrawal example](../exercises/session-04#program).

Figure 04-10 mapped the coefficient rows to the circuit wires. Here, we substitute concrete values into that representation. The multiplication relations at $G_1$ and $G_2$ become rows 1 and 2. Row 3 does not correspond to a single addition gate. It combines the output condition $s+x+5=y$ into one row using a linear combination and the constant 1. The same wires $x$ and $t$ refer to the same coordinates of the assignment vector across all rows.

[Follow the deposit/withdrawal example: R1CS](../exercises/session-04#r1cs)

### 3.4 Checking cost and the bridge to QAP {#r1cs-linear-algebra}

Given the matrices and an assignment, compute three matrix products and $M$ products and differences to check whether the residual is zero. A <strong>dense matrix</strong> has many nonzero entries; a <strong>sparse matrix</strong> has few. Big-O notation, such as $O(g)$, describes how a computation's operation count grows, ignoring constant factors. Dense matrices require $O(MN)$ field operations. Circuit matrices are often sparse because each gate references few variables. If the three matrices contain $s_0$ nonzero entries in total, sparse checking takes $O(s_0+M)$ field operations. A field operation here is addition, subtraction, multiplication, or division in the field. This is assignment-checking cost, not witness-search cost or proof verification cost.

QAP keeps the correspondence rows are constraints and columns are variables, then interpolates each column as a polynomial. Evaluations at the constraint points reproduce the corresponding matrix-product entries. The next section derives this transformation.


---

::: tip Connection to PLONK: gate constraints and wiring are checked separately
R1CS reuses the same variable across constraints, so equality of those occurrences is built into the representation. PLONK interpolates each row's inputs as columns $a,b,c$. Even if every gate computes correctly, a separate check is needed to ensure that an output was copied to the intended input in another row. Session 12 separates selector-polynomial gate constraints from the permutation argument for copy constraints. See [Session 12](./session-12).
:::

## 4. QAP: Quadratic Arithmetic Program

### 4.1 From R1CS to QAP

For the mathematical prerequisites and basic QAP construction, see [Session 3, Section 3.5](./session-03#qap-polynomial-prerequisites). Here we apply those ideas to the R1CS matrices constructed in Section 3.

Assume the usual setting in which the R1CS constraint system and public input are public. First, R1CS specifies which assignments satisfy the constraints for a public input. The prover supplies a witness containing private inputs and auxiliary intermediate values. Let $\mathbf x$ denote the public input and $\mathbf w$ the private witness and auxiliary values; the complete assignment vector, including the constant 1, is $\mathbf z=(1,\mathbf x,\mathbf w)$. The prover can check every R1CS row using $\mathbf z$. However, sending $\mathbf z$ itself to the verifier would reveal its private coordinates.

Therefore, a zero-knowledge proof aims to establish that, for public input $\mathbf x$, some private $\mathbf w$ satisfies the R1CS constraints. QAP combines the row-by-row R1CS checks into a polynomial divisibility condition. QAP alone, however, does not hide $\mathbf w$. The property that convinces the verifier without disclosing the witness comes from a zero-knowledge proof system, such as Groth16, that uses QAP. Figure 04-11 shows the sequence: the prover forms $\mathbf z=(1,\mathbf x,\mathbf w)$ internally, sends only a proof $\pi$ for the QAP divisibility relation, and the verifier checks it with the public information.

<R1CSQAPPrivacyFlow :en="true" />

The following subsections show how QAP maps each R1CS constraint row to a polynomial evaluation point. This polynomial encoding changes how the constraints are represented; it is distinct from the cryptographic mechanism that hides private values.

#### 4.1.1 Assign a point to each constraint row

Each R1CS row represents one arithmetic constraint. Let there be $M$ rows. Write $K$ for the finite coefficient field. Assign distinct evaluation points $r_1,\ldots,r_M\in K$ to the rows, so $K$ needs at least $M$ elements.

#### 4.1.2 Turn matrix columns into polynomials

Use Session 3’s Lagrange interpolation to turn each column of matrices $A,B,C$ into polynomials $A_j(X),B_j(X),C_j(X)$. Evaluating a column polynomial at the point for row $i$ recovers that row’s matrix entry:

$$A_j(r_i)=A_{ij},\qquad B_j(r_i)=B_{ij},\qquad C_j(r_i)=C_{ij}.$$

For an assignment $\mathbf z$, take the corresponding linear combinations of these column polynomials:

$$\mathcal A(X)=\sum_{j=0}^{N-1}z_jA_j(X),\qquad
\mathcal B(X)=\sum_{j=0}^{N-1}z_jB_j(X),\qquad
\mathcal C(X)=\sum_{j=0}^{N-1}z_jC_j(X).$$

Here $N$ is the number of entries in the assignment vector $\mathbf z$, including the constant 1. At each row point, the evaluations reproduce the corresponding matrix products:

$$\mathcal A(r_i)=(A\mathbf z)_i,\qquad
\mathcal B(r_i)=(B\mathbf z)_i,\qquad
\mathcal C(r_i)=(C\mathbf z)_i.$$

#### 4.1.3 Combine all row conditions into divisibility

R1CS requires $(A\mathbf z)_i(B\mathbf z)_i=(C\mathbf z)_i$ for every row $i$. Form the residual polynomial $R(X)=\mathcal A(X)\mathcal B(X)-\mathcal C(X)$. The evaluations above show that $R(r_i)$ is the difference between the two sides of row $i$. If every constraint row is satisfied, then $R(r_i)=0$. By the factor theorem, each $(X-r_i)$ divides $R$. Since the points are distinct, their product

$$Z(X)=\prod_{i=1}^{M}(X-r_i)$$

The points are distinct, so the linear factors $(X-r_i)$ are pairwise coprime; their product $Z$ therefore divides $R$. Saying that $Z$ divides $R$ means there is a polynomial $H(X)$ such that $R(X)=H(X)Z(X)$; $H$ is called the <strong>quotient polynomial</strong>. Thus all R1CS row conditions can be combined into one polynomial identity:

$$\mathcal A(X)\mathcal B(X)-\mathcal C(X)=H(X)Z(X).$$

Figure 04-12 uses the same three constraint rows as Figure 04-10. For example, at $r_1=1$, $\mathcal A(1)=3$, $\mathcal B(1)=3$, and $\mathcal C(1)=9$, so $3\cdot3-9=0$ is exactly the check from row 1. QAP represents all three row checks at once.

<ArithmetizationQAPMap :en="true" />

### 4.2 Why this transformation matters

The computation has not changed; several row checks have become one divisibility condition. This transformation alone does not provide the security guarantees of a proof system.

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

Why is this equivalent? The value $R(r_i)$ equals the residual of R1CS row $i$. If every residual vanishes, the factor theorem gives $(X-r_i)\mid R$. Distinct points make these factors relatively prime, so their product $Z$ divides $R$. Conversely, divisibility implies zero residual at every constraint point.

For the invalid assignment $(1,3,8,27,35)^T$, we instead obtain $R(1)=1$ and $R(2)=98$. No polynomial $H$ can satisfy the identity. Writing a rational function $R/Z$ is not the same as polynomial divisibility.

### 4.4 Degree bounds and probabilistic checking {#qap-degree-bounds}

For $M\ge2$ constraints, all interpolated columns and $\mathcal A,\mathcal B,\mathcal C$ have degree at most $M-1$. Therefore $\deg R\le2M-2$ and $\deg Z=M$. A nonzero quotient has degree at most $M-2$. The zero polynomial is also permitted. Our $M=3$ example accordingly has a linear quotient.

For an incorrect candidate $H$ respecting this degree bound,

$$E(X)=R(X)-H(X)Z(X)$$

is a nonzero polynomial of degree at most $2M-2$. Fix the polynomials before choosing uniform $r$ from a finite nonempty $S\subseteq K$. Then the chance of a false match $E(r)=0$ is at most $\min(1,(2M-2)/|S|)$. In our example, $S=\mathbb F_{101}$ gives the upper bound $4/101$.

This is the error bound for <strong>polynomial identity testing</strong>, the task of deciding whether a polynomial is identically zero. A proof system must also ensure that the tested polynomials come from the same assignment, enforce the public inputs, and guarantee the required degree bounds.


---

## 5. AIR: Algebraic Intermediate Representation

### 5.1 How R1CS/QAP and AIR represent computation

R1CS and AIR both express computational correctness as constraints. However, they differ in their starting representation and in the unit used to organize constraints.

R1CS treats the values on arithmetic-circuit wires as variables and expresses each gate's correctness as a constraint row. For example, a multiplication gate $a\cdot b=c$ is represented by one R1CS constraint. Constraints are made for all gates, and a wire shared by multiple gates refers to the same variable. QAP takes an R1CS constraint system that has already been constructed and combines its row checks into a polynomial divisibility condition. R1CS therefore represents the computation as constraints, while QAP transforms those constraints into a polynomial form used by proof systems.

By contrast, AIR starts from an execution trace rather than a list of circuit gates. Each row records the state at one time step. AIR constrains the same transition rule between adjacent states and also constrains conditions such as the initial state and final state. For a loop or other repeated computation, the states can be arranged in a table, so the same transition rule can be applied to each adjacent pair.

To make the contrast concrete, compare the two using repeated squaring, $u_{t+1}=u_t^2$. An R1CS representation of three squarings has three multiplication-gate constraints, $u_0u_0=u_1$, $u_1u_1=u_2$, and $u_2u_2=u_3$. QAP combines those constraint rows into one divisibility condition. By contrast, AIR records $u_0,u_1,u_2,u_3$ in a trace and applies the same transition equation $u_{t+1}-u_t^2=0$ for $t=0,1,2$. It also adds boundary constraints to specify where the computation starts and ends.

Thus, R1CS and AIR differ in whether constraints are built from circuit gates or from state transitions in an execution trace. Both express finite-field computation as constraints. A sequential computation with a fixed finite number of steps can also be expanded into a circuit, so using one representation does not rule out the other. Each makes different structures natural.

### 5.2 Transition and boundary constraints

Section 5.1 showed that AIR builds constraints from state transitions in an execution trace. This section makes the two roles of those constraints explicit. A **transition constraint** checks that the states recorded in adjacent rows follow one step of the program. A **boundary constraint** fixes values at specified rows, such as the initial state, public input, final state, or public output. The first checks how each step connects to the next. The second specifies where the computation starts and ends.

In this example, the state is $u_t$, and each step squares it over $\mathbb F_{17}$. The transition constraint checks, for each adjacent pair of rows, that the next state is the square of the current state:

$$u_{t+1}-u_t^2=0\quad\text{in }\mathbb F_{17}\qquad(t=0,1,2)$$

The boundary constraints require the initial state to be 3 and the final state to be 16:

$$u_0-3=0,\qquad u_3-16=0\quad\text{in }\mathbb F_{17}$$

Each equation is evaluated in $\mathbb F_{17}$, so arithmetic is modulo 17. Transition constraints apply to each adjacent pair for which a next row exists. The last row has no next row, so it receives no transition constraint. Section 5.4 explains why including the last row here would create an unintended cyclic condition.

<span id="figure-04-3"></span>
<span id="caption-04-3"></span>

<div class="captioned-table" id="table-04-2" role="group" aria-labelledby="table-caption-04-2">

<p class="table-caption" id="table-caption-04-2"><strong>Table 04-2：AIR: rows track time and constraints check transitions</strong></p>

| Time $t$ | State $u_t$ | Condition to check |
| --- | --- | --- |
| 0 | 3 | Initial boundary $u_0=3$ and transition $u_1=u_0^2$ |
| 1 | 9 | Transition $u_2=u_1^2$ |
| 2 | 13 | Transition $u_3=u_2^2$ |
| 3 | 16 | Final boundary $u_3=16$. No transition constraint follows this row |

</div>

Indeed, the state sequence $3,9,13,16$ satisfies the three transitions $3^2=9$, $9^2\equiv13\pmod{17}$, and $13^2\equiv16\pmod{17}$. Its first and last values also satisfy the boundary constraints $u_0=3$ and $u_3=16$. Together, these conditions describe the computation that starts at 3, squares three times, and ends at 16.

Two counterexamples show why both kinds are needed. The sequence $3,8,13,16$ has the required endpoints, but its first transition is invalid because $8\ne3^2\pmod{17}$. The sequence $4,16,1,1$ follows the squaring rule at every step, but it violates both the required initial and final values. Transition constraints alone do not specify where the computation starts. Boundary constraints alone do not check the intermediate computation.

After each trace column is interpolated as a polynomial, these conditions still need to be checked. This is because interpolating a table does not prove that it is a valid execution. Sections 5.4 and 5.5 therefore express the transition and boundary conditions as polynomial divisibility relations and connect them to low-degree testing.

[Follow the deposit/withdrawal example: AIR](../exercises/session-04#air)

### 5.3 Correctness requirements shared by constraint systems

Both R1CS and AIR fix the public input and check whether the witness and intermediate values satisfy all constraints. When constructing a constraint system, identify which parts of the program's specification each condition represents. Include the input conditions, computation rules, value ranges, termination conditions, and output conditions needed for the claimed correctness.

Range and related constraints matter because the equations are evaluated over a finite field. For example, 18 and 1 are the same field element in $\mathbb F_{17}$. When representing integer computation over a finite field, the constraints must also specify value ranges and how carries or overflow are handled, so that field operations represent the intended integer operations. Omitting an output or termination condition can leave assignments that follow the intermediate computation rules but do not represent the intended result.

R1CS and AIR describe constraint relations, so the designer must encode the intended computation correctly. QAP converts the existing R1CS constraints into a polynomial form; it cannot supply conditions omitted from the original system. Constructing constraints alone also does not provide zero knowledge or cryptographic security. A zero-knowledge proof system using those constraints can verify satisfaction without revealing the witness.

### 5.4 A worked trace-to-polynomial example {#air-worked-math}

Over $K=\mathbb F_{17}$, start at 3 and square three times. The rule $u_{i+1}=u_i^2$ produces $3\to9\to13\to16$. Take initial value 3 and final value 16 as public conditions. Set the evaluation-point generator to $\omega=4$. It has order four in $\mathbb F_{17}^{*}$, so time $i$ is associated with the point $\omega^i$.

<div class="captioned-table" id="table-04-3" role="group" aria-labelledby="table-caption-04-3">

<p class="table-caption" id="table-caption-04-3"><strong>Table 04-3：Trace and evaluation points for three successive squarings</strong></p>

| Time $i$ | Point $\omega^i$ | State $u_i$ | Next-state relation |
|---:|---:|---:|---|
| 0 | 1 | 3 | $3^2=9$ |
| 1 | 4 | 9 | $9^2=13\pmod{17}$ |
| 2 | 16 | 13 | $13^2=16\pmod{17}$ |
| 3 | 13 | 16 | No transition constraint on the final row |

</div>

The powers of $\omega$ are $1,4,16,13$, then return to 1. Thus $D=\{1,4,16,13\}$ is a multiplicative subgroup, a set closed under multiplication and containing multiplicative inverses. Advancing time corresponds to replacing the evaluation point $X$ by $\omega X=4X$. Interpolating the state column gives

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

#### Boundary quotients and degree bounds

The factor theorem from Session 3 expresses the boundary conditions as polynomial quotients:

$$Q_{\mathrm{in}}(X)=\frac{T(X)-3}{X-1}=16X^2+X+14,\qquad
Q_{\mathrm{out}}(X)=\frac{T(X)-16}{X-13}=16X^2+6X+6.$$

Each numerator vanishes at its boundary point, so the quotients are polynomials. Transition constraints alone would allow executions starting from other values, so boundary conditions are needed as well.

For a length-$n$ trace with $n\ge2$, interpolate $T$ with degree below $n$. For squaring transitions on the first $n-1$ rows, $\deg N_{\mathrm{tr}}\le2(n-1)$ and $\deg Z_{\mathrm{tr}}=n-1$. Valid transition quotients have degree at most $n-1$, while single-point boundary quotients have degree at most $n-2$. Our $n=4$ example gives bounds 3 and 2.

For multiple columns, interpolate each as $T_j$ and substitute $T_j(X)$ and $T_j(\omega X)$ into multivariate transition constraints. Addition or conditional transitions have different equations; quotient degree bounds must be calculated from their constraint degrees.

#### What low-degree testing and FRI check

<strong>Low-degree testing</strong> checks whether a submitted evaluation table agrees, or is sufficiently close, to an evaluation table of a polynomial within a stated degree bound. The random-point test in Section 4.4 checks a fixed polynomial identity. Low-degree testing asks whether a larger table can be explained by a low-degree polynomial.

An <strong>IOP (Interactive Oracle Proof)</strong> is the interactive framework for such checks. The prover presents a large table as an <strong>oracle</strong>; the verifier does not receive the whole table and instead queries selected positions over several rounds. An oracle here is an abstract table that returns the value at a requested position. A random value chosen and sent by the verifier is a <strong>challenge</strong>. <strong>FRI (Fast Reed–Solomon IOP of Proximity)</strong> is an IOP that tests whether an evaluation table is close to the evaluation table of a low-degree polynomial. <strong>Proximity testing</strong> considers not only whether an object satisfies a property exactly, but also how far it is from the set of objects that do.

This trace polynomial is specified at four points. Any four values can be interpolated by a polynomial of degree at most 3, so those four values alone cannot test the condition “degree at most 3.”

Evaluate the polynomial over the extended domain $D_{\mathrm{ext}}=\mathbb F_{17}^{*}$, the 16 nonzero field elements, which contains the original four points. This example’s composition polynomial has degree at most 3. Let the set of evaluation tables produced on this domain by degree-at-most-3 polynomials be

$$\mathcal C_3=\{(g(x))_{x\in D_{\mathrm{ext}}}\mid g\in\mathbb F_{17}[X],\ \deg g\le3\}.$$

For a submitted table $f=(f(x))_{x\in D_{\mathrm{ext}}}$, its relative Hamming distance from this set is the smallest fraction of positions at which it differs from any table in the set:

$$\operatorname{dist}(f,\mathcal C_3)=\min_{g:\,\deg g\le3}\frac{|\{x\in D_{\mathrm{ext}}:f(x)\ne g(x)\}|}{16}.$$

Thus, “close” means that the submitted table differs at only a small fraction of the 16 positions from some degree-at-most-3 evaluation table. FRI detects with high probability when a submitted table is far from every such low-degree table. A low-degree test alone does not show that the table came from the original trace or constraints; separate query checks establish that consistency. This small field and domain are for hand calculation, not secure implementation parameters.

#### How AIR and FRI fit into a STARK

A **STARK** (Scalable Transparent ARguments of Knowledge) is a family of proof systems that does not require a secret trusted setup. Representative AIR/FRI-based STARKs express computation constraints with AIR and test low degree with FRI. We use this example to preview the structure; see [Session 13](./session-13) for the full construction.

#### Fixing a table with a cryptographic commitment

In an IOP, “fixing a table” means choosing it before seeing the verifier’s challenge and preventing later changes. A <strong>cryptographic commitment</strong> binds data first and later opens selected parts so that the verifier can check they came from the same data. Fixing a table is a protocol requirement; a commitment is one way to implement it. A <strong>cryptographic hash function</strong> maps input data of arbitrary length to a fixed-length digest. A Merkle tree places table values at its leaves and repeatedly hashes them into a single root. Publishing the root first, then providing a value and its Merkle authentication path, lets the verifier check that the value belongs to the fixed table. This commitment prevents a prover from changing the table, but it does not by itself prove low degree or constraint consistency. A Merkle commitment also does not hide the table’s values.

#### The order of an AIR/FRI-based STARK interaction

Figure 04-13 shows a representative AIR/FRI-based STARK interaction. The label $C_T$ denotes the commitment to the trace table over the extended evaluation domain; $C_Q$ denotes the commitment to the composition-polynomial evaluation table.

**Step 1 — Fix the trace.** The prover computes the trace table over the extended evaluation domain and commits to it as $C_T$.

**Step 2 — Combine the constraint quotients.** After the trace is fixed, the verifier chooses random coefficients $\rho_{\mathrm{tr}},\rho_{\mathrm{in}},\rho_{\mathrm{out}}\in K$. The polynomials $Q_{\mathrm{tr}},Q_{\mathrm{in}},Q_{\mathrm{out}}$ are the quotients for the transition and boundary constraints. Their random linear combination, called the <strong>composition polynomial</strong>, is

$$Q_{\mathrm{comp}}=\rho_{\mathrm{tr}}Q_{\mathrm{tr}}+\rho_{\mathrm{in}}Q_{\mathrm{in}}+\rho_{\mathrm{out}}Q_{\mathrm{out}}.$$

In this example, $\deg Q_{\mathrm{comp}}\le3$. The prover computes its evaluation table over the extended domain and commits to it as $C_Q$.

**Step 3 — Repeat FRI folding.** After the current table is fixed, the verifier chooses a folding challenge $\beta_i\in K$. The prover combines paired evaluation values using this challenge, reducing the evaluation domain, and commits to the resulting table. Write $C_{i+1}$ for the next table’s commitment in round $i$. Repeat until the degree bound is small enough for the final check.

**Step 4 — Query and check.** After the relevant tables are fixed, the verifier chooses query positions. Local quotient-check points $\xi_j$ are sampled from $D_{\mathrm{ext}}\setminus D$. Here, $D$ is the set of roots of the vanishing polynomial, or constraint points; sampling outside it avoids a zero denominator. FRI low-degree query points $\eta_j$ are sampled from $D_{\mathrm{ext}}$. Here $j=1,\ldots,k$, and $k$ is the query count. The prover opens the values and supplies Merkle authentication paths. The verifier checks table membership, trace-to-quotient consistency, and FRI’s low-degree proximity separately.

The diagram simplifies the two query sets and repeated FRI folding rounds. In a non-interactive STARK, the <strong>Fiat–Shamir transform</strong> derives challenges by hashing the preceding transcript—the ordered record of messages exchanged so far. See [Session 9](./session-09).

<IopCommitmentSequence en />

Session 6 explains FRI folding and proximity testing; Session 13 develops STARKs as a whole. This diagram has a narrower role: it shows which tables are fixed first and when random choices are made, without repeating the AIR calculations of Section 5.4.

Open the committed trace and composition-table values at the query positions to check their consistency with the constraint quotients.

#### Estimating computation cost

Keep the costs separate. For fixed trace width and a constant number of field operations per row, checking all rows directly costs $O(n)$ field operations. Straightforward interpolation costs $O(n^2)$ per column; suitable multiplicative subgroups and fast transforms allow $O(n\log n)$. These are trace-processing costs, not FRI query counts or total STARK verification costs. This small example includes no mechanism for hiding secret values.

## 6. From abstract specifications to constraints: what is being proved?

### 6.1 Separate abstraction levels when checking correctness

An <strong>abstract specification</strong> states what a system must do without prescribing its implementation. For signature verification, for example, the specification may say that the verification procedure accepts the public key $pk$, message $m$, and signature $\sigma$. What people usually need to understand is whether this specification captures the intended behavior, not the meaning of every individual multiplication gate.

In practice, an implementation turns the specification into a circuit and constraints. A <strong>gadget</strong> is a group of constraints that represents one operation and relates its inputs to its outputs. Check that each gadget matches the specification, then check that this correspondence is preserved when the gadgets are combined.

A proof system verifies that the implemented constraints have a satisfying assignment for the public input. However, it does not establish that those constraints correctly express the original specification. For example, if a signature-verification circuit omits a necessary range check or exceptional case, the proof certifies only that incomplete constraint system. Therefore, correct translation from specification to constraints and proof that the constraints are satisfied are separate obligations. See Session 2 for the formal role of witness extraction.

| Abstraction level | Representation | What must be checked |
| --- | --- | --- |
| Specification | A property of inputs and outputs | What counts as correct behavior |
| Computation model | An arithmetic circuit or state-transition rules | How the specification is implemented as a computation |
| Arithmetization | R1CS/QAP or AIR | Which finite-field constraints represent the computation model |
| Proof system | A zk-SNARK, zk-STARK, or similar system | How to verify that a satisfying assignment exists for the public input |

Given these distinctions, QAP combines an already defined R1CS into polynomial divisibility; it does not interpret a high-level specification. By contrast, AIR makes state transitions explicit, so it can describe a computation in a form close to operational semantics. However, the designer must still define the transition rules, initial state, and termination conditions. Either route requires checking the correspondence between the abstract specification and its constraints.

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

To see this meaning operationally, start from $\bot$, the state transformation that returns no result for any input, and approximate the loop after zero, one, two, and more iterations. These approximations define results for inputs that terminate in finitely many steps. For example, `while x > 0 do x := x - 1`, started at $x=3$, follows $3\to2\to1\to0$. <strong>Fixed-point semantics gives the meaning of the whole program.</strong> By contrast, an AIR trace represents one finite execution. Its rows must follow the transition rule, start in the specified state, and, when required, end in a state meeting the termination condition.

Therefore, a finite trace does not prove termination for every input. It proves that one execution, for a specified input and finite length, follows the constraints. An implementation can set an iteration bound or provide a termination argument. An <strong>invariant</strong> is a condition preserved from one iteration to the next; it can support such an argument. A <strong>recursive proof</strong> includes verification of one proof inside another proof. It is different from a program-semantics fixed point, which defines the meaning of loops and recursive programs.


---

### 6.3 zk-EVM architecture and the boundary of correctness

A <strong>zk-EVM</strong> is a system that makes execution of Ethereum Virtual Machine (EVM) programs verifiable with a zero-knowledge proof system. The <strong>EVM specification</strong> is the set of rules that defines how EVM instructions change machine state. The statement being proved is usually that instruction execution follows these rules. Using a zero-knowledge proof does not, by itself, hide transaction contents. [4]

A rollup (a layer 2 system that processes transactions on top of Ethereum) zk-EVM proves a state transition produced by executing a <strong>batch</strong> of transactions. A <strong>state root</strong> is a cryptographic summary of account balances and contract state. Public inputs can include the pre-execution and post-execution state roots and transaction data. The witness can include the sequence of instructions and intermediate values at each step. The proof checks that the instructions execute in the proper order and that each state update follows the EVM rules. [4][5]

To understand the EVM execution state, an <strong>opcode</strong> is a machine instruction that the EVM executes directly. Its execution state includes a <strong>stack</strong>, which temporarily holds values; <strong>memory</strong>, which is used only during execution; and <strong>storage</strong>, which persists across executions. An <strong>interpreter</strong> is a program that reads instructions written for another machine and executes them according to their meaning. A <strong>virtual machine</strong> is a software-defined computer with its own instruction set and execution state. A <strong>zkVM</strong> is a virtual machine whose program executions can be proved with a zero-knowledge proof system.

There are two common approaches to a zk-EVM implementation. One translates the behavior of each EVM opcode directly into constraints. The other runs an EVM interpreter on a general-purpose zkVM and proves that execution. The first makes the correspondence between EVM instructions and constraints explicit. The second adds a layer of zkVM instructions to prove. Both still require checking that the EVM implementation corresponds to the EVM specification. [5][6]

For example, Scroll’s documentation identifies OpenVM, a general-purpose zkVM, as its current proving system. OpenVM uses <strong>RISC-V</strong>, an open processor instruction-set standard. This is an example of the second approach. However, implementations evolve, so an individual product must not be mistaken for the definition of a zk-EVM as a whole. [5]

| Proof architecture | What becomes constrained | Main correctness check |
| --- | --- | --- |
| Direct EVM-instruction constraints | Each opcode’s updates to the stack, memory, and storage | Each instruction behaves correctly and state is carried consistently between instructions |
| Interpreter on a general-purpose zkVM | Each step of the interpreter and zkVM | The interpreter decodes and executes instructions according to the EVM specification |

To connect these two architectures to the specification, consider the <strong>execution client</strong>, the software that processes Ethereum blocks and transactions on a node. This distinction maps to the abstraction levels in Section 6.1. Accordingly, connect the EVM specification, execution client or interpreter, circuit or execution-trace constraints, and proof system in order. The mathematical constraints can use representations such as R1CS or AIR from this session. However, the proof system guarantees only that an execution satisfying the implemented constraints exists. Whether those constraints correctly represent the EVM specification must be checked separately through specification review, edge-case analysis, and implementation verification.

Finally, distinguish rollup proofs from zk-EVM proofs for Ethereum’s own base-layer (layer 1) blocks. The former usually prove a rollup transaction batch and its state update. By contrast, the latter aim to prove Ethereum block execution itself, replacing each node’s re-execution of all transactions with proof verification. A 2025 Ethereum Foundation design proposal discusses verifying multiple proofs from different zkVMs, each proving the execution of a different client. Ethereum’s roadmap, updated November 20, 2026, says L1 block proving remains under research and is not yet integrated into production clients. [6], [7]

## Recap and next session

Today we expressed the same computation through different constraints. Review what the translation preserved and what became easier to check.

- First, we saw how circuitizing an NP-relation verifier against the background of Cook–Levin preserves the correspondence between witnesses and satisfying assignments.
- Next, we worked through the R1CS/QAP and AIR introduced in Session 3, comparing their common structure and their circuit-based versus trace-based starting points.
- Finally, we confirmed that correct translation from a high-level specification to constraints and satisfaction of those constraints are separate matters. Fixed-point semantics defines the meaning of a loop as a whole; AIR constrains a finite execution trace from it.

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

[8] Massachusetts Institute of Technology, “[18.404J Theory of Computation, Lecture 16: Cook–Levin Theorem](https://live.ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/8212b19fc5a34f500ca6acf03a3a7d74_MIT18_404f20_lec16.pdf),” Fall 2020 — lecture notes presenting the Cook–Levin construction.

[9] Circom, "[Circom 2 Documentation: Compilation Options](https://docs.circom.io/getting-started/compilation-options/)," accessed December 20, 2026 — documents R1CS output and generated witness-calculation code.

[10] iden3, "[snarkjs README](https://github.com/iden3/snarkjs/blob/master/README.md)," accessed December 20, 2026 — documents the Circom circuit workflow and snarkjs setup, proving, and verification commands.

[11] RISC Zero, "[The RISC Zero STARK Protocol](https://dev.risczero.com/proof-system/proof-system-sequence-diagram)," accessed December 20, 2026 — documents the zkVM execution trace, AIR constraints, and FRI flow.

[12] Clarke, E., Kroening, D., and Lerda, F., “[A Tool for Checking ANSI-C Programs](https://www.kroening.com/papers/tacas2004.pdf),” in *Tools and Algorithms for the Construction and Analysis of Systems (TACAS 2004)*, Lecture Notes in Computer Science, vol. 2988, pp. 168–176, 2004 — SAT-based verification of C programs using bounded model checking.

[13] CPROVER, “[CBMC: Bounded Model Checker for C and C++](https://www.cprover.org/cbmc/),” accessed December 20, 2026 — official project documentation describing supported languages, loop unwinding, and SAT/SMT-based checking.

## Suggested classroom questions

- Have students introduce intermediate variables and perform the R1CS conversion in Section 3.3 themselves to gain practical experience with arithmetization.
- Ask when addition can be absorbed into a linear combination and when a separately stored value needs an equality constraint, to develop their understanding of linear combinations and nonlinearity.
- After presenting AIR transition constraints, ask why AIR feels more natural even though the same computation could be expressed in R1CS. Use this to explore the difference in design philosophy.

---

## Session 4 exercise

Check the lecture concepts with calculations and concrete examples in the [Session 4 exercise](../exercises/session-04).
