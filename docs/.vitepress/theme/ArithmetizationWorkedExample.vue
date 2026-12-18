<script setup>
import ArithmeticCircuitGraph from './ArithmeticCircuitGraph.vue';

const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-12" class="r1cs-figure" aria-labelledby="r1cs-figure-caption">
    <figcaption id="r1cs-figure-caption">
      <span>{{ en ? 'Figure 04-12' : '図 04-12' }}</span>
      <strong>{{ t('算術回路のワイヤとR1CSの制約行', 'Circuit wires and R1CS constraint rows') }}</strong>
    </figcaption>
    <p class="lead">{{ t('𝔽₁₀₁上で x=3 とする．同じ計算のワイヤを，R1CSでは一つの割当ベクトル z の座標として共有する．右の表は，回路の関係がどの制約行になるかを示す．', 'Work over 𝔽₁₀₁ with x=3. R1CS represents the same circuit wires as shared coordinates of one assignment vector z. The table maps each circuit relation to its constraint row.') }}</p>

    <div class="map-layout">
      <section class="circuit-panel" :aria-label="t('算術回路の図', 'Arithmetic circuit diagram')">
        <h3>{{ t('計算のワイヤと制約', 'Circuit wires and constraint') }}</h3>
        <ArithmeticCircuitGraph :en="en" input-name="x" />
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
.map-layout{display:grid;grid-template-columns:1fr;gap:14px;align-items:start;margin-top:12px}
.circuit-panel,.rows-panel{min-width:0;padding:11px;border:1px solid var(--r1-line);border-radius:9px;background:var(--r1-card)}
h3{margin:0 0 8px;border:0;color:var(--r1-accent);font-size:15px;line-height:1.5}
.table-wrap{max-width:100%;overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.5}
th,td{padding:7px 6px;border:1px solid var(--r1-line);text-align:left;vertical-align:top}
thead th{background:var(--r1-bg)}
.math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic;white-space:nowrap;font-size:14px}
.note{padding:8px;border-left:3px solid var(--r1-accent);background:var(--r1-bg)}
@media(max-width:650px){.r1cs-figure{padding:12px}.circuit-panel,.rows-panel{padding:10px}}
</style>
