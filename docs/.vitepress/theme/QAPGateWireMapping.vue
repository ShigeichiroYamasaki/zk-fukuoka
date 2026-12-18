<script setup>
const props = defineProps({ number: String, en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
</script>

<template>
 <figure class="qap-gate-wire" :id="`figure-${number}`" :aria-labelledby="`caption-${number}`">
  <figcaption :id="`caption-${number}`">
   <span>{{ tx('図', 'Figure') }} {{ number }}</span>
   <strong>{{ tx('一般の乗算ゲートから係数行列の一行を作る', 'From a general multiplication gate to one row of the coefficient matrices') }}</strong>
  </figcaption>
  <p class="qgw-lead">
   {{ tx('異なる二つの入力ワイヤ x，y の値を掛け，出力ワイヤ t に結果を出すゲートを考える．', 'Consider a gate that multiplies values on two distinct input wires, x and y, and puts the result on output wire t.') }}
  </p>

  <section class="qgw-circuit" :aria-label="tx('乗算ゲートとワイヤ', 'Multiplication gate and wires')">
   <h3>{{ tx('左入力・右入力・出力を持つ乗算ゲート', 'A multiplication gate with left input, right input, and output') }}</h3>
   <svg viewBox="0 0 360 270" role="img" :aria-label="tx('入力ワイヤ x と y が乗算ゲート G₁ に入り，出力ワイヤ t が下へ出る図', 'Input wires x and y enter multiplication gate G₁, which outputs wire t below')">
    <defs>
     <marker id="qgw-arrow-ja" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
      <path d="M0 0 L8 4 L0 8 Z" />
     </marker>
    </defs>
    <rect class="qgw-source" x="20" y="12" width="135" height="44" rx="9" />
    <text class="qgw-math" x="87.5" y="40" text-anchor="middle">x = 3</text>
    <rect class="qgw-source" x="205" y="12" width="135" height="44" rx="9" />
    <text class="qgw-math" x="272.5" y="40" text-anchor="middle">y = 5</text>
    <path class="qgw-wire" d="M87.5 56 C105 79 135 83 166 108" marker-end="url(#qgw-arrow-ja)" />
    <path class="qgw-wire" d="M272.5 56 C255 79 225 83 194 108" marker-end="url(#qgw-arrow-ja)" />
    <text class="qgw-wire-label qgw-math" x="127" y="89" text-anchor="middle">x</text>
    <text class="qgw-wire-label qgw-math" x="233" y="89" text-anchor="middle">y</text>
    <circle class="qgw-gate" cx="180" cy="139" r="34" />
    <text class="qgw-gate-id qgw-math" x="180" y="130" text-anchor="middle">G₁</text>
    <text class="qgw-gate-op" x="180" y="158" text-anchor="middle">×</text>
    <path class="qgw-wire" d="M180 173 V222" marker-end="url(#qgw-arrow-ja)" />
    <text class="qgw-math qgw-wire-label" x="197" y="201">t</text>
    <rect class="qgw-output" x="105" y="222" width="150" height="42" rx="9" />
    <text class="qgw-math" x="180" y="249" text-anchor="middle">t = 15</text>
   </svg>
  </section>

  <section class="qgw-assignment" :aria-label="tx('割当ベクトルの座標とワイヤの対応', 'Assignment-vector coordinates and their wires')">
   <h3>{{ tx('ワイヤ値を割当ベクトルの座標に並べる', 'Place wire values in assignment-vector coordinates') }}</h3>
   <p>{{ tx('定数1と三つのワイヤ値を次の順に並べる．行列の列は，この座標順に対応する．', 'List the constant 1 and the three wire values in this order. The matrix columns follow these coordinates.') }}</p>
   <p class="qgw-formula qgw-math">z = (z₀, z₁, z₂, z₃)ᵀ = (1, x, y, t)ᵀ = (1, 3, 5, 15)ᵀ</p>
   <div class="qgw-table-wrap">
    <table>
     <thead><tr><th>{{ tx('座標', 'Coordinate') }}</th><th>z₀</th><th>z₁</th><th>z₂</th><th>z₃</th></tr></thead>
     <tbody>
      <tr><th>{{ tx('値・ワイヤ', 'Value / wire') }}</th><td>1</td><td>x = 3</td><td>y = 5</td><td>t = 15</td></tr>
      <tr><th>{{ tx('ゲートでの役割', 'Gate role') }}</th><td>{{ tx('定数', 'constant') }}</td><td>{{ tx('左入力', 'left input') }}</td><td>{{ tx('右入力', 'right input') }}</td><td>{{ tx('出力', 'output') }}</td></tr>
     </tbody>
    </table>
   </div>
  </section>

  <section class="qgw-rows" :aria-label="tx('三つの係数行と乗算制約', 'Three coefficient rows and the multiplication constraint')">
   <h3>{{ tx('A，B，C の係数行がゲートの三つの役割に対応する', 'The coefficient rows of A, B, and C match the gate’s three roles') }}</h3>
   <p>{{ tx('A の行が左入力 x，B の行が右入力 y，C の行が出力 t の座標を選ぶ．係数1は使う座標を選び，係数0は使わない座標を示す．', 'The row of A selects the left input x, the row of B selects the right input y, and the row of C selects output t. A coefficient of 1 selects a coordinate; 0 leaves it unused.') }}</p>
   <div class="qgw-table-wrap">
    <table class="qgw-coefficients">
     <thead><tr><th>{{ tx('係数行', 'Coefficient row') }}</th><th>z₀</th><th>z₁</th><th>z₂</th><th>z₃</th><th>{{ tx('選ぶワイヤ', 'Selected wire') }}</th></tr></thead>
     <tbody>
      <tr><th class="qgw-math">a₁ᵀ</th><td>0</td><td class="selected">1</td><td>0</td><td>0</td><td>x</td></tr>
      <tr><th class="qgw-math">b₁ᵀ</th><td>0</td><td>0</td><td class="selected">1</td><td>0</td><td>y</td></tr>
      <tr><th class="qgw-math">c₁ᵀ</th><td>0</td><td>0</td><td>0</td><td class="selected">1</td><td>t</td></tr>
     </tbody>
    </table>
   </div>
   <p class="qgw-formula qgw-math">a₁ᵀz = x = 3，　b₁ᵀz = y = 5，　c₁ᵀz = t = 15</p>
   <p class="qgw-equation qgw-math">(a₁ᵀz)(b₁ᵀz) = c₁ᵀz　⟺　3 × 5 = 15</p>
  </section>

  <p class="qgw-note">
   {{ tx('この制約では，Aの第1行が左入力 x，Bの第1行が右入力 y，Cの第1行が出力 t を選ぶ．他の座標の係数は0である．このように各制約の係数行を積み重ねると，三つの行列 A，B，C ができる．', 'For this constraint, the first row of A selects left input x, the first row of B selects right input y, and the first row of C selects output t. The other coordinates have coefficient 0. Stacking the coefficient rows for all constraints forms the three matrices A, B, and C.') }}
  </p>
 </figure>
</template>

<style scoped>
.qap-gate-wire{--qgw-ink:var(--vp-c-text-1,#172d48);--qgw-muted:var(--vp-c-text-2,#405570);--qgw-line:var(--vp-c-divider,#91a7bf);--qgw-card:var(--vp-c-bg-soft,#f3f7fc);--qgw-accent:#08766b;box-sizing:border-box;max-width:760px;margin:32px auto;padding:22px;border:1px solid var(--qgw-line);border-radius:16px;background:var(--vp-c-bg,#fff);color:var(--qgw-ink);scroll-margin-top:110px}
:global(.dark) .qap-gate-wire{--qgw-accent:#8ddfd2}
.qap-gate-wire figcaption{display:flex;flex-wrap:wrap;gap:10px;align-items:baseline;margin:0 0 12px;font-size:17px;line-height:1.65}
.qap-gate-wire figcaption span{font-size:16px;font-weight:700;white-space:nowrap}
.qgw-lead,.qgw-assignment>p,.qgw-rows>p,.qgw-note{font-size:14px;line-height:1.75}
.qgw-circuit,.qgw-assignment,.qgw-rows{min-width:0;margin-top:12px;padding:14px;background:var(--qgw-card);border:1px solid var(--qgw-line);border-radius:10px}
.qgw-circuit h3,.qgw-assignment h3,.qgw-rows h3{margin:0 0 6px;font-size:16px}
.qgw-circuit svg{display:block;width:min(100%,320px);height:auto;margin:4px auto 0}
.qgw-source,.qgw-output{fill:var(--vp-c-bg,#fff);stroke:var(--qgw-line);stroke-width:2}
.qgw-wire{fill:none;stroke:var(--qgw-accent);stroke-width:2.4;stroke-linecap:round}
.qgw-wire marker path{fill:var(--qgw-accent)}
.qgw-junction{fill:var(--qgw-accent)}
.qgw-gate{fill:var(--vp-c-bg,#fff);stroke:var(--qgw-accent);stroke-width:2.4}
.qgw-circuit svg text{fill:var(--qgw-ink);font-size:15px}
.qgw-circuit svg .qgw-math,.qgw-math{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",serif;font-style:italic}
.qgw-circuit svg .qgw-gate-id{font-size:13px;fill:var(--qgw-muted)}
.qgw-circuit svg .qgw-gate-op{font-size:23px;font-weight:700;fill:var(--qgw-accent)}
.qgw-circuit svg .qgw-wire-label{paint-order:stroke;stroke:var(--qgw-card);stroke-width:5px;stroke-linejoin:round}
.qgw-assignment>p,.qgw-rows>p{margin:6px 0}
.qgw-formula,.qgw-equation{padding:9px 10px;border-radius:7px;background:var(--vp-c-bg,#fff);text-align:center;overflow-wrap:anywhere}
.qgw-formula{font-size:15px;font-weight:600}
.qgw-equation{margin:8px 0 0;font-size:17px;font-weight:700;color:var(--qgw-accent)}
.qgw-table-wrap{max-width:100%;overflow-x:auto}
.qgw-table-wrap table{width:100%;margin:8px 0 0;border-collapse:collapse;font-size:13px;text-align:center}
.qgw-table-wrap th,.qgw-table-wrap td{padding:6px 7px;border:1px solid var(--qgw-line);background:var(--vp-c-bg,#fff);white-space:nowrap}
.qgw-table-wrap th{font-weight:700}
.qgw-table-wrap tbody th{text-align:left}
.qgw-coefficients .selected{background:color-mix(in srgb,var(--qgw-accent) 17%,var(--vp-c-bg,#fff));font-weight:800}
.qgw-note{margin:12px 0 0;padding:11px 13px;border-left:4px solid var(--qgw-accent);background:var(--qgw-card)}
@media(max-width:640px){.qap-gate-wire{padding:15px 12px}.qgw-circuit,.qgw-assignment,.qgw-rows{padding:11px 9px}.qgw-table-wrap table{font-size:12px}.qgw-formula{font-size:14px}.qgw-equation{font-size:15px}}
@media print{.qap-gate-wire{break-inside:avoid}}
</style>
