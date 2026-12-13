<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-5" class="arith-worked" aria-labelledby="worked-caption">
    <figcaption id="worked-caption">
      <span>{{ en ? 'Figure 04-5' : '図 04-5' }}</span>
      <strong>{{ t('算術回路からR1CS・QAPへ，実行トレースからAIRへ', 'From an arithmetic circuit to R1CS and QAP; from a trace to AIR') }}</strong>
    </figcaption>

    <section class="worked-lane">
      <h3>{{ t('A. 算術回路の例：', 'A. Arithmetic circuit: ') }}<i class="zk-math-label">x³+x+5=35（𝔽₁₀₁）</i></h3>
      <p>{{ t('図は入力から出力へ上から下に読む．丸いノードが演算ゲート，有向エッジがワイヤであり，ラベルにワイヤ名と値を記す．ゲートに入るワイヤの左右位置は入力を区別するためのもので，計算の流れは矢印で示す．', 'Read the diagram from top to bottom, from input to output. Circular nodes are operation gates, and directed edges are wires labeled with wire names and values. The left and right positions of wires entering a gate distinguish its inputs; arrows show the computation flow.') }}</p>

      <div class="circuit-visual" role="group" :aria-label="t('有向グラフとして描いた算術回路図．図全体を表示します．', 'Arithmetic circuit shown as a directed graph. The whole diagram is visible.')">

        <svg class="circuit-vertical" viewBox="0 0 420 680" role="img" :aria-label="t('縦向きの算術回路．入力x=3の有向ワイヤが分岐し，G₁，G₂，G₃に入る．G1からt=9，G2からs=27，定数c=5と加算するG3から公開出力y=35が出る．', 'Vertical arithmetic circuit. Directed wires branch from input x=3 into G₁, G₂, and G₃. G₁ outputs t=9; G₂ outputs s=27; G₃ adds constant c=5 and produces public output y=35.')">
          <defs>
            <marker id="arith-arrow-vertical-04-5" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
              <path d="M0 0 L8 4 L0 8 Z" class="arrow-head" />
            </marker>
          </defs>
          <g class="wires">
            <path d="M120 47 H48 V145" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 145 H110 L146 163" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 145 V195 H146" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 145 V340" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 340 H144" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 340 V505" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M48 505 H144" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M180 216 V304" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M180 376 V464" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M300 500 H216" marker-end="url(#arith-arrow-vertical-04-5)" />
            <path d="M180 536 V610" marker-end="url(#arith-arrow-vertical-04-5)" />
          </g>
          <g class="wire-junctions">
            <circle cx="48" cy="145" r="5" />
            <circle cx="48" cy="340" r="5" />
            <circle cx="48" cy="505" r="5" />
          </g>
          <g class="wire-labels">
            <text x="57" y="96">x=3</text>
            <text x="62" y="137">x=3</text>
            <text x="62" y="218">x=3</text>
            <text x="62" y="333">x=3</text>
            <text x="62" y="498">x=3</text>
            <text x="194" y="265">t=9</text>
            <text x="194" y="429">s=27</text>
            <text x="232" y="484">c=5</text>
            <text x="194" y="582">y=35</text>
          </g>
          <g class="input-node">
            <rect x="120" y="18" width="160" height="58" rx="10" />
            <text x="137" y="43">x=3</text>
            <text x="137" y="64">{{ t('秘密入力', 'private input') }}</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="180" r="31" />
            <text class="gate-id" x="180" y="169">G₁</text>
            <text class="gate-op" x="180" y="198">×</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="340" r="31" />
            <text class="gate-id" x="180" y="329">G₂</text>
            <text class="gate-op" x="180" y="358">×</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="500" r="31" />
            <text class="gate-id" x="180" y="489">G₃</text>
            <text class="gate-op" x="180" y="518">+</text>
          </g>
          <g class="constant-node">
            <rect x="300" y="475" width="100" height="50" rx="8" />
            <text x="337" y="506">5</text>
          </g>
          <g class="output-node">
            <rect x="110" y="610" width="140" height="58" rx="10" />
            <text x="128" y="635">y=35</text>
            <text x="128" y="656">{{ t('公開出力', 'public output') }}</text>
          </g>
        </svg>
      </div>

      <div class="translation-grid">
        <section class="translation-card">
          <h4>R1CS</h4>
          <p>{{ t('ゲートごとの関係を，有限体上の制約行として並べる．', 'Write each gate relation as a constraint row over the field.') }}</p>
          <table>
            <caption>{{ t('割当 (x,t,s,y)=(3,9,27,35) での検査', 'Checks for assignment (x,t,s,y)=(3,9,27,35)') }}</caption>
            <thead><tr><th>{{ t('行', 'Row') }}</th><th>{{ t('制約', 'Constraint') }}</th><th>{{ t('計算', 'Evaluation') }}</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>x·x=t</td><td>3·3=9</td></tr>
              <tr><td>2</td><td>t·x=s</td><td>9·3=27</td></tr>
              <tr><td>3</td><td>(s+x+5)·1=y</td><td>35·1=35</td></tr>
            </tbody>
          </table>
        </section>

        <section class="translation-card">
          <h4>QAP</h4>
          <p>{{ t('同じ3行を評価点 1，2，3 に対応させ，残差を一つの多項式条件にまとめる．', 'Assign evaluation points 1, 2, and 3 to the same rows, then combine their residuals into one polynomial condition.') }}</p>
          <table>
            <caption>{{ t('この割当が作る多項式の評価値', 'Polynomial evaluations for this assignment') }}</caption>
            <thead><tr><th>点 r</th><th>A(r)</th><th>B(r)</th><th>C(r)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>3</td><td>3</td><td>9</td></tr>
              <tr><td>2</td><td>9</td><td>3</td><td>27</td></tr>
              <tr><td>3</td><td>35</td><td>1</td><td>35</td></tr>
            </tbody>
          </table>
          <div class="formula">F(X)=A(X)B(X)−C(X)</div>
          <div class="formula">Z(X)=(X−1)(X−2)(X−3)</div>
          <div class="formula">F(X)=H(X)Z(X)</div>
          <p class="note">{{ t('各制約点で残差が0になることを，多項式の整除性で表す．', 'Zero residual at every constraint point becomes a polynomial divisibility condition.') }}</p>
        </section>
      </div>
    </section>

    <section class="worked-lane air-lane">
      <h3>{{ t('B. AIRの例：実行トレースから状態遷移を検査（別の計算例）', 'B. AIR: check state transitions from an execution trace (a separate example)') }}</h3>
      <p>{{ t('こちらは上の x³+x+5 の計算を別表現にしたものではない．遷移を見やすくするため，𝔽₁₇で二乗を繰り返す例を使う．', 'This is not another representation of the x³+x+5 computation above. To make the transition rule clear, this separate example repeatedly squares a value in 𝔽₁₇.') }}</p>
      <div class="air-layout">
        <table class="trace-table">
          <caption>{{ t('状態を時刻ごとに並べた実行トレース', 'Execution trace: state listed at each time') }}</caption>
          <thead><tr><th>i</th><th class="zk-math-label">rᵢ</th><th>{{ t('確認', 'Check') }}</th></tr></thead>
          <tbody>
            <tr><td>0</td><td class="zk-math-label">3</td><td>{{ t('初期境界 ', 'initial boundary ') }}<span class="zk-math-label">r₀=3</span></td></tr>
            <tr><td>1</td><td class="zk-math-label">9</td><td class="zk-math-label">9 ≡ 3² (mod 17)</td></tr>
            <tr><td>2</td><td class="zk-math-label">13</td><td class="zk-math-label">13 ≡ 9² (mod 17)</td></tr>
            <tr><td>3</td><td class="zk-math-label">16</td><td><span class="zk-math-label">16 ≡ 13² (mod 17)</span>{{ t('，最終境界 ', ', final boundary ') }}<span class="zk-math-label">r₃=16</span></td></tr>
          </tbody>
        </table>
        <div class="air-constraints">
          <h4>AIRの制約</h4>
          <div class="formula">{{ t('遷移：次の状態 = 現在の状態²', 'transition: next state = current state²') }}</div>
          <div class="formula">{{ t('初期境界：r₀=3', 'initial boundary: r₀=3') }}</div>
          <div class="formula">{{ t('最終境界：r₃=16', 'final boundary: r₃=16') }}</div>
          <p class="note">{{ t('R1CS/QAPは制約行を追い，AIRは実行トレースの行と状態遷移を追う．', 'R1CS/QAP organize constraint rows; AIR organizes trace rows and state transitions.') }}</p>
        </div>
      </div>
    </section>
  </figure>
</template>

<style scoped>
.arith-worked {
  --aw-bg: #f3f7fc;
  --aw-card: #fff;
  --aw-ink: #172d48;
  --aw-line: #91a7bf;
  --aw-accent: #07685f;
  margin: 28px 0;
  padding: 22px;
  border: 1px solid var(--aw-line);
  border-radius: 16px;
  background: var(--aw-bg);
  color: var(--aw-ink);
  scroll-margin-top: 100px;
}

:global(.dark) .arith-worked {
  --aw-bg: #19283b;
  --aw-card: #22364d;
  --aw-ink: #f1f6fc;
  --aw-line: #6f849d;
  --aw-accent: #99ebd8;
}

figcaption {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: baseline;
  margin-bottom: 18px;
  line-height: 1.6;
}

figcaption span {
  color: var(--aw-accent);
  font: 700 16px/1.5 monospace;
  white-space: nowrap;
}

.worked-lane {
  margin-top: 14px;
  padding: 16px;
  border: 1px solid var(--aw-line);
  border-radius: 12px;
  background: var(--aw-card);
}

.worked-lane h3 {
  margin: 0 0 8px;
  border: 0;
  font-size: 16px;
  line-height: 1.6;
}

.worked-lane p {
  margin: 8px 0;
  font-size: 15px;
  line-height: 1.7;
}

.circuit-visual {
  width: 100%;
  max-width: 100%;
}

.circuit-vertical {
  display: block;
  width: 100%;
  height: auto;
  max-width: 460px;
  margin: 8px auto;
}

.wires path {
  fill: none;
  stroke: var(--aw-accent);
  stroke-width: 2.5;
}

.arrow-head {
  fill: var(--aw-accent);
}

.wire-labels {
  fill: var(--aw-accent);
  font: 700 16px ui-monospace, monospace;
  paint-order: stroke;
  stroke: var(--aw-card);
  stroke-width: 6px;
  stroke-linejoin: round;
}

.input-node rect,
.output-node rect,
.constant-node rect {
  fill: var(--aw-bg);
  stroke: var(--aw-line);
  stroke-width: 2;
}

.input-node text,
.output-node text,
.constant-node text {
  fill: var(--aw-ink);
  font: 600 15px system-ui, sans-serif;
}

.gate-node circle {
  fill: var(--aw-bg);
  stroke: var(--aw-accent);
  stroke-width: 2.5;
}

.gate-node text {
  fill: var(--aw-ink);
  font: 14px system-ui, sans-serif;
  text-anchor: middle;
}

.gate-node .gate-id {
  fill: var(--aw-accent);
  font: 600 14px ui-monospace, monospace;
}

.gate-node .gate-op {
  fill: var(--aw-accent);
  font-size: 28px;
  font-weight: 700;
}

.wire-junctions circle {
  fill: var(--aw-accent);
}

.translation-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 14px;
  margin-top: 14px;
}

.translation-card,
.air-constraints {
  min-width: 0;
  padding: 10px 12px;
  border-left: 3px solid var(--aw-accent);
  border-radius: 5px;
  background: var(--aw-bg);
}

.translation-card h4,
.air-constraints h4 {
  margin: 0 0 6px;
  border: 0;
  color: var(--aw-accent);
  font-size: 15px;
}

.translation-card p,
.air-constraints p {
  margin: 6px 0;
  font-size: 15px;
  line-height: 1.65;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.55;
}

caption {
  padding: 4px 0 6px;
  color: var(--aw-accent);
  font-weight: 600;
  text-align: left;
}

th,
td {
  padding: 5px 7px;
  border: 1px solid var(--aw-line);
  text-align: left;
}

th {
  background: var(--aw-card);
}

.formula {
  margin: 6px 0;
  padding: 7px 9px;
  border-radius: 5px;
  background: var(--aw-card);
  font: 500 15px/1.55 ui-monospace, monospace;
  overflow-wrap: anywhere;
}

.note {
  font-size: 14px !important;
}

.air-lane {
  border-top: 3px solid var(--aw-accent);
}

.air-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 16px;
  align-items: start;
}

.trace-table {
  background: var(--aw-card);
}

@media (min-width: 761px) {
  .arith-worked {
    box-sizing: border-box;
    max-width: 760px;
    margin-inline: auto;
    padding: 18px;
  }

  .worked-lane {
    padding: 14px;
  }

  .circuit-vertical {
    max-width: 400px;
  }

  .translation-grid {
    gap: 10px;
  }

  .translation-card,
  .air-constraints {
    padding: 9px 10px;
  }
}

@media (max-width: 760px) {
  .translation-grid,
  .air-layout {
    grid-template-columns: 1fr;
  }

  .arith-worked {
    padding: 14px;
  }

  .worked-lane {
    padding: 12px;
  }

  .circuit-vertical .wire-labels {
    font-size: 19px;
    stroke-width: 7px;
  }

  .circuit-vertical .input-node text,
  .circuit-vertical .output-node text,
  .circuit-vertical .constant-node text {
    font-size: 18px;
  }

  .circuit-vertical .gate-node .gate-id {
    font-size: 18px;
  }

  .circuit-vertical .gate-node .gate-op {
    font-size: 32px;
  }
}
</style>
