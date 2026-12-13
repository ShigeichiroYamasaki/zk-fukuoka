<script setup>
const props = defineProps({ en: Boolean });
const t = (english, japanese) => props.en ? english : japanese;
</script>

<template>
  <div class="arith-paths">
    <figure id="figure-04-4" class="path-figure" aria-labelledby="circuit-caption">
      <figcaption id="circuit-caption">
        <span>{{ t('Figure 04-4', '図 04-4') }}</span>
        <strong>{{ t('Arithmetic circuit → R1CS → a constraint satisfaction problem', '算術回路 → R1CS → 制約充足問題') }}</strong>
      </figcaption>

      <div class="input-grid">
        <section class="card public">
          <b>{{ t('Public input x', '公開入力 x') }}</b>
          <p>{{ t('Program P: y = a³ + a + 5', '計算規則 P：y = a³ + a + 5') }}</p>
          <p>{{ t('Expected output: y = 35', '期待する出力：y = 35') }}</p>
        </section>
        <section class="card private">
          <b>{{ t('Private witness and auxiliary values', '秘密のウィットネスと補助値') }}</b>
          <p><span class="math">a = 3</span> {{ t('(witness)', '（ウィットネス）') }}</p>
          <p><span class="math">t = 9, s = 27</span> {{ t('(intermediate values)', '（計算途中の値）') }}</p>
        </section>
      </div>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card circuit-card">
        <b>{{ t('Arithmetic circuit: gates compute and wires carry values', '算術回路：ゲートが計算し，ワイヤが値を運ぶ') }}</b>
        <div class="svg-scroll" :aria-label="t('Scrollable arithmetic-circuit diagram', '横にスクロールできる算術回路図')">
          <svg class="circuit-svg" viewBox="0 0 420 370" role="img" :aria-label="t('The private input a=3 feeds multiplication gates that compute t=9 and s=27, then an addition gate computes public output y=35.', '秘密入力 a=3 から乗算ゲートで t=9 と s=27 を計算し，加算ゲートで公開出力 y=35 を計算する．')">
            <defs>
              <marker id="path-arrow-circuit" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8 Z" class="arrow-head" />
              </marker>
            </defs>
            <g class="wires">
              <path d="M190 46 V62 H153 V80" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 46 V62 H227 V80" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 46 H355 V181 H213" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 46 H355 V267 H250" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 127 V158" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 205 V245" marker-end="url(#path-arrow-circuit)" />
              <path d="M51 267 H130" marker-end="url(#path-arrow-circuit)" />
              <path d="M190 290 V329" marker-end="url(#path-arrow-circuit)" />
            </g>
            <g class="wire-labels math">
              <text x="198" y="148">t = 9</text>
              <text x="198" y="237">s = 27</text>
              <text x="361" y="172">a = 3</text>
              <text x="361" y="226">a = 3</text>
              <text x="58" y="259">5</text>
            </g>
            <g class="nodes">
              <rect x="140" y="8" width="100" height="38" rx="8" class="input-node" />
              <text x="190" y="32" text-anchor="middle" class="math">a = 3</text>
              <circle cx="190" cy="104" r="23" class="gate-node" />
              <text x="190" y="110" text-anchor="middle" class="gate-symbol">×</text>
              <circle cx="190" cy="181" r="23" class="gate-node" />
              <text x="190" y="187" text-anchor="middle" class="gate-symbol">×</text>
              <rect x="130" y="245" width="120" height="45" rx="8" class="gate-node" />
              <text x="190" y="274" text-anchor="middle" class="gate-symbol">+</text>
              <rect x="140" y="329" width="100" height="34" rx="8" class="input-node" />
              <text x="190" y="351" text-anchor="middle" class="math">y = 35</text>
            </g>
          </svg>
        </div>
        <p class="note">{{ t('The same value a is reused on several wires. The prover supplies a satisfying assignment; the circuit description itself is public.', '同じ値 a を複数のワイヤで使う．回路の記述は公開し，証明者は制約を満たす割当を用意する．') }}</p>
      </section>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card">
        <b>{{ t('R1CS constraints: encode the gates and the public output', 'R1CS制約：ゲートの計算と公開出力を条件にする') }}</b>
        <div class="constraint-list math">
          <span>a · a = t</span><span>t · a = s</span>
          <span>(s + a + 5) · 1 = y</span><span>(y − 35) · 1 = 0</span>
        </div>
        <p class="note">{{ t('All equations are over 𝔽₁₀₁. The first three check the arithmetic circuit; the last binds its output to public y=35.', 'すべての式は𝔽₁₀₁上で考える．最初の三つの式は算術回路を検査し，最後の式は出力を公開入力 y=35 に結びつける．') }}</p>
      </section>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card csp">
        <b>{{ t('Constraint satisfaction problem (CSP)', '制約充足問題（CSP）') }}</b>
        <p>{{ t('Given public x = (P, y = 35), does there exist an assignment (a, t, s) satisfying every constraint?', '公開入力 x = (P, y = 35) に対して，すべての制約を満たす割当 (a, t, s) は存在するか．') }}</p>
        <div class="assignment math">(a, t, s, y) = (3, 9, 27, 35)　✓</div>
      </section>
    </figure>

    <figure id="figure-04-5" class="path-figure" aria-labelledby="trace-caption">
      <figcaption id="trace-caption">
        <span>{{ t('Figure 04-5', '図 04-5') }}</span>
        <strong>{{ t('Execution trace → AIR → a constraint satisfaction problem', '実行トレース → AIR → 制約充足問題') }}</strong>
      </figcaption>

      <div class="input-grid">
        <section class="card public">
          <b>{{ t('Public input x', '公開入力 x') }}</b>
          <p>{{ t('Program P: t ← a²; s ← t·a; y ← s+a+5', '計算規則 P：t ← a²；s ← t·a；y ← s+a+5') }}</p>
          <p>{{ t('Expected output: y = 35', '期待する出力：y = 35') }}</p>
        </section>
        <section class="card private">
          <b>{{ t('Private witness', '秘密のウィットネス') }}</b>
          <p class="math">a = 3</p>
          <p>{{ t('The trace also records intermediate values.', '実行トレースには計算途中の値も記録する．') }}</p>
        </section>
      </div>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card">
        <b>{{ t('Execution trace: record the state after each step', '実行トレース：各ステップ後の状態を記録する') }}</b>
        <div class="table-scroll">
          <table>
            <thead><tr><th>{{ t('Step', 'ステップ') }}</th><th>a</th><th>t</th><th>s</th><th>y</th><th>{{ t('State', '状態') }}</th></tr></thead>
            <tbody>
              <tr><th>0</th><td>3</td><td>—</td><td>—</td><td>—</td><td>{{ t('Start', '開始') }}</td></tr>
              <tr><th>1</th><td>3</td><td>9</td><td>—</td><td>—</td><td>t ← a²</td></tr>
              <tr><th>2</th><td>3</td><td>9</td><td>27</td><td>—</td><td>s ← t·a</td></tr>
              <tr><th>3</th><td>3</td><td>9</td><td>27</td><td>35</td><td>{{ t('Halt', '終了') }}</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">{{ t('The table shows one example execution. In the general constraint system, a, t, and s are variables; the public program and target output determine which traces are accepted.', 'この表は一つの実行例である．一般の制約系では a, t, s を変数とし，公開された計算規則と出力条件に合うトレースだけを受理する．') }}</p>
      </section>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card">
        <b>{{ t('AIR constraints: check transitions and boundary conditions', 'AIRの制約：状態遷移と境界条件を検査する') }}</b>
        <div class="constraint-list">
          <span>{{ t('Transition 0 → 1: compute t = a²', '遷移 0 → 1：t = a² を計算') }}</span>
          <span>{{ t('Transition 1 → 2: compute s = t·a', '遷移 1 → 2：s = t·a を計算') }}</span>
          <span>{{ t('Transition 2 → 3: compute y = s+a+5', '遷移 2 → 3：y = s+a+5 を計算') }}</span>
          <span>{{ t('Boundary: start at step 0; halt with y = 35', '境界条件：ステップ0から開始し，y = 35 で終了') }}</span>
        </div>
        <p class="note">{{ t('Over 𝔽₁₀₁, AIR expresses these checks as polynomial constraints over the trace.', '𝔽₁₀₁上で，AIRはこれらの検査条件を実行トレース上の多項式制約として表す．') }}</p>
      </section>

      <div class="down-arrow" aria-hidden="true">↓</div>
      <section class="card csp">
        <b>{{ t('Constraint satisfaction problem (CSP)', '制約充足問題（CSP）') }}</b>
        <p>{{ t('Given public x = (P, y = 35), does there exist a trace T satisfying the initial condition, every transition, and the final condition?', '公開入力 x = (P, y = 35) に対して，初期条件・すべての遷移・最終条件を満たすトレース T は存在するか．') }}</p>
        <div class="assignment math">∃ T　:　Initₚ(T) ∧ Transitionsₚ(T) ∧ Finalᵧ₌₃₅(T)</div>
      </section>
    </figure>
  </div>
</template>

<style scoped>
.arith-paths{--p-bg:#f3f7fc;--p-card:#fff;--p-ink:#172d48;--p-line:#91a7bf;--p-accent:#07685f;display:grid;gap:24px;max-width:760px;margin:24px auto;color:var(--p-ink)}
:global(.dark) .arith-paths{--p-bg:#19283b;--p-card:#22364d;--p-ink:#f1f6fc;--p-line:#6f849d;--p-accent:#99ebd8}
.path-figure{box-sizing:border-box;max-width:100%;margin:0;padding:18px;border:1px solid var(--p-line);border-radius:14px;background:var(--p-bg);scroll-margin-top:100px}
figcaption{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline;margin:0 0 14px;font-size:16px;line-height:1.55}
figcaption span{flex:none;color:var(--p-accent);font:700 15px/1.5 monospace;white-space:nowrap}
figcaption strong{font-size:16px}
.input-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.card{min-width:0;padding:13px;border:1px solid var(--p-line);border-radius:9px;background:var(--p-card);font-size:15px;line-height:1.65}
.card>b{display:block;color:var(--p-accent);font-size:15px;line-height:1.55}
.card p{margin:6px 0 0}
.public{border-top:3px solid var(--p-accent)}.private{border-top:3px solid #a66b16}
.down-arrow{height:28px;color:var(--p-accent);font-size:23px;line-height:28px;text-align:center}
.circuit-card{text-align:center}
.svg-scroll,.table-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-x:contain}
.circuit-svg{display:block;width:420px;min-width:380px;height:auto;margin:8px auto 0;overflow:visible}
.wires path{fill:none;stroke:var(--p-accent);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.arrow-head{fill:var(--p-accent)}
.input-node{fill:var(--p-bg);stroke:var(--p-accent);stroke-width:2}
.gate-node{fill:var(--p-card);stroke:var(--p-accent);stroke-width:2}
.math,.wire-labels{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-size:15px;font-style:italic}
.wire-labels{fill:var(--p-ink)}
.gate-symbol{fill:var(--p-ink);font-size:23px;font-weight:700}
.note{margin-top:9px!important;color:var(--p-ink);font-size:14px!important;line-height:1.65}
.constraint-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.constraint-list>span{display:flex;align-items:center;justify-content:center;min-height:40px;padding:7px;border:1px solid var(--p-line);border-radius:7px;background:var(--p-bg);font-size:15px;text-align:center}
.assignment{margin-top:10px;padding:9px;border-radius:7px;background:var(--p-bg);font-size:15px;text-align:center;overflow-wrap:anywhere}
table{width:100%;min-width:560px;margin-top:10px;border-collapse:collapse;background:var(--p-card);font-size:14px;line-height:1.5}
th,td{padding:7px 8px;border:1px solid var(--p-line);text-align:center;white-space:nowrap}
thead th{background:var(--p-bg);color:var(--p-ink)}
@media(max-width:600px){.path-figure{padding:12px}.input-grid,.constraint-list{grid-template-columns:1fr}.card{padding:11px}figcaption{gap:5px 8px}.circuit-svg{margin-left:0;margin-right:0}}
</style>
