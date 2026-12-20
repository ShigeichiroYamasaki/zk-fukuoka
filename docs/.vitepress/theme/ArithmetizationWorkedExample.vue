<script setup>
import ArithmeticCircuitGraph from './ArithmeticCircuitGraph.vue';

const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;

const matrixRows = [
  {
    gate: 'G₁', relation: 'x·x=t',
    A: '(0,1,0,0,0)', Avalue: 'x',
    B: '(0,1,0,0,0)', Bvalue: 'x',
    C: '(0,0,1,0,0)', Cvalue: 't',
    result: 'x·x=t',
  },
  {
    gate: 'G₂', relation: 't·x=s',
    A: '(0,0,1,0,0)', Avalue: 't',
    B: '(0,1,0,0,0)', Bvalue: 'x',
    C: '(0,0,0,1,0)', Cvalue: 's',
    result: 't·x=s',
  },
  {
    gate: 'C₃', relation: 's+x+5=y',
    A: '(5,1,0,1,0)', Avalue: '5+x+s',
    B: '(1,0,0,0,0)', Bvalue: '1',
    C: '(0,0,0,0,1)', Cvalue: 'y',
    result: '(5+x+s)·1=y',
  },
];
</script>

<template>
  <figure id="figure-04-10" class="r1cs-figure" aria-labelledby="r1cs-figure-caption">
    <figcaption id="r1cs-figure-caption">
      <span>{{ en ? 'Figure 04-10' : '図 04-10' }}</span>
      <strong>{{ t('算術回路のワイヤから行列 A，B，C の行を作る', 'From arithmetic-circuit wires to rows of matrices A, B, and C') }}</strong>
    </figcaption>
    <p class="lead">{{ t('回路の各ワイヤの値を割当ベクトル z の座標にする．各制約行の係数を三つの行列に分け，左側の線形結合を A，右側を B，結果側を C に記録する．', 'Put each circuit-wire value in a coordinate of the assignment vector z. For each constraint, record the coefficients of its left linear combination in A, its right combination in B, and its result in C.') }}</p>

    <section class="circuit-panel" :aria-label="t('算術回路の図', 'Arithmetic circuit diagram')">
      <h3>{{ t('例：x³+x+5 を計算する回路', 'Example: a circuit computing x³+x+5') }}</h3>
      <ArithmeticCircuitGraph :en="en" input-name="x" />
    </section>

    <section class="matrix-panel">
      <h3>{{ t('列の順序を固定して，各行の係数を並べる', 'Fix the column order and list each row’s coefficients') }}</h3>
      <p class="column-order"><span>{{ t('割当ベクトルの座標順', 'Assignment-vector coordinate order') }}</span><b class="math zk-math-label">z=(1,x,t,s,y)ᵀ</b></p>
      <div class="matrix-grid">
        <section class="matrix-card">
          <h4 class="math zk-math-label">{{ t('行列 A', 'Matrix A') }}</h4>
          <p>{{ t('左側の線形結合', 'Left linear combination') }}</p>
          <div v-for="row in matrixRows" :key="`A-${row.gate}`" class="matrix-row">
            <b class="math zk-math-label">a<sub>{{ row.gate === 'G₁' ? '1' : row.gate === 'G₂' ? '2' : '3' }}</sub>ᵀ</b>
            <span class="math zk-math-label">{{ row.A }}</span>
            <span class="selects">→ <span class="math zk-math-label">{{ row.Avalue }}</span></span>
          </div>
        </section>
        <section class="matrix-card">
          <h4 class="math zk-math-label">{{ t('行列 B', 'Matrix B') }}</h4>
          <p>{{ t('右側の線形結合', 'Right linear combination') }}</p>
          <div v-for="row in matrixRows" :key="`B-${row.gate}`" class="matrix-row">
            <b class="math zk-math-label">b<sub>{{ row.gate === 'G₁' ? '1' : row.gate === 'G₂' ? '2' : '3' }}</sub>ᵀ</b>
            <span class="math zk-math-label">{{ row.B }}</span>
            <span class="selects">→ <span class="math zk-math-label">{{ row.Bvalue }}</span></span>
          </div>
        </section>
        <section class="matrix-card">
          <h4 class="math zk-math-label">{{ t('行列 C', 'Matrix C') }}</h4>
          <p>{{ t('右辺の線形結合', 'Right-hand-side linear combination') }}</p>
          <div v-for="row in matrixRows" :key="`C-${row.gate}`" class="matrix-row">
            <b class="math zk-math-label">c<sub>{{ row.gate === 'G₁' ? '1' : row.gate === 'G₂' ? '2' : '3' }}</sub>ᵀ</b>
            <span class="math zk-math-label">{{ row.C }}</span>
            <span class="selects">→ <span class="math zk-math-label">{{ row.Cvalue }}</span></span>
          </div>
        </section>
      </div>
      <p class="matrix-note">{{ t('各行の五つの係数は，順に 1，x，t，s，y のワイヤに対応する．各行を縦に積み重ねると，三つの行列 A，B，C ができる．係数ベクトルと z の内積が，その行で選ばれたワイヤの値または線形結合になる．', 'The five coefficients in each row correspond, in order, to wires 1, x, t, s, and y. Stacking the rows forms matrices A, B, and C. The dot product of a coefficient row with z selects the wire value or linear combination used by that row.') }}</p>
    </section>

    <section class="row-panel">
      <h3>{{ t('同じ番号の行を掛け合わせると，ゲートの条件になる', 'Combining rows with the same index gives the gate constraint') }}</h3>
      <div class="row-cards">
        <article v-for="(row, index) in matrixRows" :key="row.gate" class="constraint-row">
          <div class="constraint-head"><b>{{ t(`制約行 ${index + 1}・${row.gate}`, `Constraint row ${index + 1} · ${row.gate}`) }}</b><span class="math zk-math-label">{{ row.relation }}</span></div>
          <div class="linear-forms">
            <span><b>a<sub>{{ index + 1 }}</sub>ᵀz</b> = <i>{{ row.Avalue }}</i></span>
            <span><b>b<sub>{{ index + 1 }}</sub>ᵀz</b> = <i>{{ row.Bvalue }}</i></span>
            <span><b>c<sub>{{ index + 1 }}</sub>ᵀz</b> = <i>{{ row.Cvalue }}</i></span>
          </div>
          <div class="gate-equation math zk-math-label">(a<sub>{{ index + 1 }}</sub>ᵀz)(b<sub>{{ index + 1 }}</sub>ᵀz)=c<sub>{{ index + 1 }}</sub>ᵀz　⇒　{{ row.result }}</div>
        </article>
      </div>
    </section>

    <p class="closing-note">{{ t('図は，行列 A，B，C がワイヤ自体を置き換えるのではなく，ワイヤ値を並べた z から各ゲートに必要な値を取り出す係数表であることを示す．乗算ゲート G₁ では，左右の入力ワイヤ x を a₁ᵀ と b₁ᵀ がそれぞれ選び，出力ワイヤ t を c₁ᵀ が選ぶ．その結果，x·x=t という一つの制約になる．', 'The matrices do not replace the circuit wires. They are coefficient tables that select the values needed by each gate from z. For multiplication gate G₁, the row vectors a₁ᵀ and b₁ᵀ select the two input wires x, while c₁ᵀ selects the output wire t. This produces the constraint x·x=t.') }}</p>
  </figure>
</template>

<style scoped>
.r1cs-figure{--r1-bg:#f3f7fc;--r1-card:#fff;--r1-ink:#172d48;--r1-line:#91a7bf;--r1-accent:#07685f;box-sizing:border-box;max-width:760px;margin:24px auto;padding:16px;border:1px solid var(--r1-line);border-radius:14px;background:var(--r1-bg);color:var(--r1-ink)}
:global(.dark) .r1cs-figure{--r1-bg:#19283b;--r1-card:#22364d;--r1-ink:#f1f6fc;--r1-line:#6f849d;--r1-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:9px;align-items:baseline;margin:0 0 10px;line-height:1.55;font-size:16px}
figcaption span{color:var(--r1-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.lead,.matrix-note,.closing-note{margin:8px 0;font-size:15px;line-height:1.65}
.circuit-panel,.matrix-panel,.row-panel{min-width:0;margin-top:12px;padding:11px;border:1px solid var(--r1-line);border-radius:9px;background:var(--r1-card)}
h3{margin:0 0 8px;border:0;color:var(--r1-accent);font-size:16px;line-height:1.5}
.column-order{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;margin:5px 0 9px;font-size:14px}
.column-order b{font-size:15px}
.matrix-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.matrix-card{min-width:0;padding:8px;border:1px solid var(--r1-line);border-radius:7px;background:var(--r1-bg)}
.matrix-card h4{margin:0;color:var(--r1-accent);font-size:16px}
.matrix-card>p{margin:2px 0 6px;font-size:14px;line-height:1.45}
.matrix-row{display:grid;grid-template-columns:28px minmax(0,1fr);gap:2px 5px;align-items:baseline;padding:4px 0;border-top:1px solid var(--r1-line);font-size:14px;line-height:1.45}
.matrix-row>b{font-size:14px}
.matrix-row>span:nth-child(2){white-space:nowrap}
.selects{grid-column:2;white-space:nowrap;font-size:14px}
.matrix-note{padding:8px;border-left:3px solid var(--r1-accent);background:var(--r1-bg)}
.row-cards{display:grid;grid-template-columns:1fr;gap:8px}
.constraint-row{min-width:0;padding:8px;border:1px solid var(--r1-line);border-radius:7px;background:var(--r1-bg)}
.constraint-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px 12px;align-items:baseline;font-size:14px}
.constraint-head>b{color:var(--r1-accent)}
.linear-forms{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:5px;font-family:var(--zk-math-font-family,"Times New Roman",serif);font-size:14px;line-height:1.5}
.linear-forms i{font-style:italic}
.gate-equation{margin-top:5px;padding-top:5px;border-top:1px solid var(--r1-line);font-size:14px;line-height:1.55;overflow-wrap:anywhere}
.math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic;white-space:nowrap}
.closing-note{margin-top:10px}
@media(max-width:620px){.r1cs-figure{padding:12px}.matrix-grid{grid-template-columns:1fr}.matrix-card{padding:7px}.matrix-row{grid-template-columns:32px minmax(0,1fr) auto}.selects{grid-column:auto}}
</style>
