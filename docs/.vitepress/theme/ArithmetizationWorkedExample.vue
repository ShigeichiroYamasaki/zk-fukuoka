<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-6" class="r1cs-figure" aria-labelledby="r1cs-figure-caption">
    <figcaption id="r1cs-figure-caption">
      <span>{{ en ? 'Figure 04-6' : '図 04-6' }}</span>
      <strong>{{ t('算術回路のワイヤとR1CSの制約行', 'Circuit wires and R1CS constraint rows') }}</strong>
    </figcaption>
    <p class="lead">{{ t('𝔽₁₀₁上で x=3 とする．同じ計算のワイヤを，R1CSでは一つの割当ベクトル z の座標として共有する．右の表は，回路の関係がどの制約行になるかを示す．', 'Work over 𝔽₁₀₁ with x=3. R1CS represents the same circuit wires as shared coordinates of one assignment vector z. The table maps each circuit relation to its constraint row.') }}</p>

    <div class="map-layout">
      <section class="circuit-panel" :aria-label="t('算術回路の図', 'Arithmetic circuit diagram')">
        <h3>{{ t('計算のワイヤと制約', 'Circuit wires and constraint') }}</h3>
        <svg class="circuit" viewBox="0 0 320 390" role="img" :aria-label="t('入力x=3から，乗算制約G1でt=9，G2でs=27を計算し，出力制約C3でs+x+5=y=35を確認する．', 'From input x=3, multiplication constraint G1 computes t=9, G2 computes s=27, and output constraint C3 checks s+x+5=y=35.')">
          <defs>
            <marker id="r1cs-arrow-04-5" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0 0 L7 3.5 L0 7 Z" class="arrow-head" />
            </marker>
          </defs>
          <g class="wires">
            <path d="M160 40 V56 H40 V90 H141" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M40 90 V110 H141" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M160 118 V166" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M40 56 V185 H141" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M160 203 V230" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M40 56 V274 H72" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M160 230 V246" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M260 274 H248" marker-end="url(#r1cs-arrow-04-5)" />
            <path d="M160 302 V336" marker-end="url(#r1cs-arrow-04-5)" />
          </g>
          <g class="wire-labels zk-math-label">
            <text x="48" y="84">x=3</text>
            <text x="48" y="179">x=3</text>
            <text x="48" y="267">x=3</text>
            <text x="171" y="151">t=9</text>
            <text x="171" y="225">s=27</text>
          </g>
          <g class="input-output">
            <rect x="110" y="6" width="100" height="34" rx="7" />
            <text x="160" y="28" text-anchor="middle" class="zk-math-label">x=3</text>
            <rect x="110" y="336" width="100" height="36" rx="7" />
            <text x="160" y="359" text-anchor="middle" class="zk-math-label">y=35</text>
          </g>
          <g class="gate">
            <circle cx="160" cy="100" r="18" />
            <text x="160" y="96" text-anchor="middle" class="gate-id zk-math-label">G₁</text>
            <text x="160" y="110" text-anchor="middle" class="gate-op">×</text>
            <circle cx="160" cy="185" r="18" />
            <text x="160" y="181" text-anchor="middle" class="gate-id zk-math-label">G₂</text>
            <text x="160" y="195" text-anchor="middle" class="gate-op">×</text>
          </g>
          <g class="constraint-node">
            <rect x="72" y="246" width="176" height="56" rx="7" />
            <text x="160" y="267" text-anchor="middle" class="constraint-id">{{ t('C₃：出力制約', 'C₃: output constraint') }}</text>
            <text x="160" y="287" text-anchor="middle" class="constraint-formula zk-math-label">(s+x+5)·1=y</text>
          </g>
          <g class="constant-node">
            <rect x="260" y="259" width="44" height="30" rx="5" />
            <text x="282" y="279" text-anchor="middle">5</text>
          </g>
        </svg>
      </section>

      <section class="rows-panel">
        <h3>{{ t('同じ計算をR1CSの3行で表す', 'Represent the same computation in three R1CS rows') }}</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>{{ t('回路上の関係', 'Circuit relation') }}</th><th>{{ t('対応する制約行', 'Constraint row') }}</th></tr></thead>
            <tbody>
              <tr><th>G₁：<span class="math zk-math-label">x·x=t</span></th><td><span class="math zk-math-label">(x)·(x)=t</span></td></tr>
              <tr><th>G₂：<span class="math zk-math-label">t·x=s</span></th><td><span class="math zk-math-label">(t)·(x)=s</span></td></tr>
              <tr><th>C₃：{{ t('出力 y を確認', 'check output y') }}</th><td><span class="math zk-math-label">(s+x+5)·1=y</span></td></tr>
            </tbody>
          </table>
        </div>
        <p>{{ t('同じ名前のワイヤは，すべての行で同じ z の座標を参照する．例えば x は第1・第2・第3行で同じ値である．', 'A wire with the same name refers to the same coordinate of z in every row. For example, x has one shared value across rows 1, 2, and 3.') }}</p>
        <p class="note">{{ t('R1CSの1行は，回路のゲート1個と常に一対一ではない．この例の第3行は，加算ゲートを別々の行にせず，線形結合 s+x+5 と定数1で出力条件をまとめている．', 'An R1CS row does not always correspond one-to-one with a circuit gate. Here, row 3 combines the output condition using the linear combination s+x+5 and the constant 1 instead of giving each addition a separate row.') }}</p>
      </section>
    </div>
  </figure>
</template>

<style scoped>
.r1cs-figure{--r1-bg:#f3f7fc;--r1-card:#fff;--r1-ink:#172d48;--r1-line:#91a7bf;--r1-accent:#07685f;box-sizing:border-box;max-width:760px;margin:24px auto;padding:16px;border:1px solid var(--r1-line);border-radius:14px;background:var(--r1-bg);color:var(--r1-ink)}
:global(.dark) .r1cs-figure{--r1-bg:#19283b;--r1-card:#22364d;--r1-ink:#f1f6fc;--r1-line:#6f849d;--r1-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:9px;align-items:baseline;margin:0 0 10px;line-height:1.55;font-size:16px}
figcaption span{color:var(--r1-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.lead,.rows-panel p{margin:7px 0;font-size:14px;line-height:1.65}
.map-layout{display:grid;grid-template-columns:minmax(300px,.95fr) minmax(0,1.15fr);gap:14px;align-items:start;margin-top:12px}
.circuit-panel,.rows-panel{min-width:0;padding:11px;border:1px solid var(--r1-line);border-radius:9px;background:var(--r1-card)}
h3{margin:0 0 8px;border:0;color:var(--r1-accent);font-size:15px;line-height:1.5}
.circuit{display:block;width:min(100%,320px);height:auto;margin:0 auto}
.wires path{fill:none;stroke:var(--r1-accent);stroke-width:1.8}
.arrow-head{fill:var(--r1-accent)}
.wire-labels{fill:var(--r1-accent);font:14px system-ui,sans-serif}
.input-output rect,.constraint-node rect,.constant-node rect{fill:var(--r1-bg);stroke:var(--r1-line);stroke-width:1.5}
.input-output text,.constant-node text{fill:var(--r1-ink);font:15px system-ui,sans-serif}
.gate circle{fill:var(--r1-bg);stroke:var(--r1-accent);stroke-width:1.6}
.gate-id{fill:var(--r1-accent);font:600 13px system-ui,sans-serif}
.gate-op{fill:var(--r1-accent);font:600 18px system-ui,sans-serif}
.constraint-id{fill:var(--r1-accent);font:600 13px system-ui,sans-serif}
.constraint-formula{fill:var(--r1-ink);font:14px system-ui,sans-serif}
.table-wrap{max-width:100%;overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.5}
th,td{padding:7px 6px;border:1px solid var(--r1-line);text-align:left;vertical-align:top}
thead th{background:var(--r1-bg)}
.math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic;white-space:nowrap;font-size:14px}
.note{padding:8px;border-left:3px solid var(--r1-accent);background:var(--r1-bg)}
@media(max-width:650px){.r1cs-figure{padding:12px}.map-layout{grid-template-columns:1fr}.circuit{width:min(100%,320px)}.circuit-panel,.rows-panel{padding:10px}}
</style>
