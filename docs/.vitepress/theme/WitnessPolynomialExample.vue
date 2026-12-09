<script setup>
const props = defineProps({ number: String, en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
</script>

<template>
 <figure class="witness-polynomial" :id="`figure-${number}`" :aria-labelledby="`caption-${number}`">
  <figcaption :id="`caption-${number}`">
   <span class="wp-number">{{ tx('図', 'Figure') }} {{ number }}</span>
   <strong>{{ tx('計算のウィットネスを多項式で表して検査する', 'Representing a computation witness with a polynomial and checking it') }}</strong>
  </figcaption>
  <p class="wp-intro">
   {{ tx('有限体 F₁₇ 上で，次の計算を考える．入力は秘密にし，出力が10になることを確かめる．', 'Consider this computation over F₁₇. Keep the input private and check that the output is 10.') }}
   <code>r ← r × r;　r ← r + 1</code>
  </p>
  <div class="wp-views">
   <section class="wp-card wp-circuit-card">
    <h3>{{ tx('算術回路', 'Arithmetic circuit') }}</h3>
    <p>{{ tx('丸いノードが演算ゲート，有向エッジがワイヤである．エッジのラベルにはワイヤ名と値を記す．', 'Circular nodes are operation gates, and directed edges are wires. Each edge label gives the wire name and value.') }}</p>
    <div class="wp-circuit-wrap" role="group" :aria-label="tx('有向グラフとして示した算術回路．図全体を表示します．', 'Arithmetic circuit shown as a directed graph. The whole diagram is visible.')">
     <svg class="wp-circuit-desktop" viewBox="0 0 860 250" role="img" :aria-label="tx('秘密入力 r₀=3 から二本のワイヤが乗算ゲートへ入り，出力ワイヤ r₁=9 が加算ゲートへ進む．定数ワイヤ c=1 と加算され，出力ワイヤ r₂=10 になる有向グラフ．', 'A directed graph: two wires from private input r₀=3 enter a multiplication gate; output wire r₁=9 enters an addition gate, where it is added to constant wire c=1 to produce output wire r₂=10.')">
      <defs>
       <marker id="wp-arrow-head-desktop" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" />
       </marker>
      </defs>
      <g class="wp-edges">
       <path d="M150 110 C196 110 222 102 275 112" marker-end="url(#wp-arrow-head-desktop)" />
       <path d="M150 140 C196 140 222 150 275 140" marker-end="url(#wp-arrow-head-desktop)" />
       <path d="M356 125 H504" marker-end="url(#wp-arrow-head-desktop)" />
       <path d="M475 195 L529 158" marker-end="url(#wp-arrow-head-desktop)" />
       <path d="M596 125 H720" marker-end="url(#wp-arrow-head-desktop)" />
      </g>
      <g class="wp-wire-labels">
       <text x="178" y="94">r₀ = 3</text>
       <text x="178" y="157">r₀ = 3</text>
       <text x="394" y="113">r₁ = 9</text>
       <text x="486" y="183">c = 1</text>
       <text x="636" y="113">r₂ = 10</text>
      </g>
      <g class="wp-source">
       <rect x="25" y="95" width="125" height="60" rx="10" />
       <text x="42" y="121">r₀ = 3</text>
       <text class="wp-node-note" x="42" y="142">{{ tx('秘密入力', 'private input') }}</text>
      </g>
      <g class="wp-gate-node">
       <circle cx="314" cy="125" r="42" />
       <text class="wp-gate-id" x="314" y="108">G₁</text>
       <text class="wp-gate-op" x="314" y="151">×</text>
      </g>
      <g class="wp-gate-node">
       <circle cx="554" cy="125" r="42" />
       <text class="wp-gate-id" x="554" y="108">G₂</text>
       <text class="wp-gate-op" x="554" y="151">+</text>
      </g>
      <g class="wp-source wp-constant">
       <rect x="430" y="195" width="90" height="40" rx="8" />
       <text x="445" y="220">c = 1</text>
      </g>
      <g class="wp-output">
       <rect x="720" y="95" width="115" height="60" rx="10" />
       <text x="737" y="121">r₂ = 10</text>
       <text class="wp-node-note" x="737" y="142">{{ tx('公開出力', 'public output') }}</text>
      </g>
     </svg>
     <svg class="wp-circuit-mobile" viewBox="0 0 380 520" role="img" :aria-label="tx('縦向きの有向グラフ．秘密入力 r₀=3 が二本のワイヤで乗算ゲート G₁ に入り，r₁=9 を出す．加算ゲート G₂ は r₁ と定数 c=1 を受け取り，公開出力 r₂=10 を出す．', 'Vertical directed graph. Private input r₀=3 enters multiplication gate G₁ on two wires and produces r₁=9. Addition gate G₂ receives r₁ and constant c=1, then produces public output r₂=10.')">
      <defs>
       <marker id="wp-arrow-head-mobile" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
        <path d="M0 0 L8 4 L0 8 Z" />
       </marker>
      </defs>
      <g class="wp-edges">
       <path d="M137 80 C143 103 153 115 162 131" marker-end="url(#wp-arrow-head-mobile)" />
       <path d="M243 80 C237 103 227 115 218 131" marker-end="url(#wp-arrow-head-mobile)" />
       <path d="M190 202 V313" marker-end="url(#wp-arrow-head-mobile)" />
       <path d="M260 358 H232" marker-end="url(#wp-arrow-head-mobile)" />
       <path d="M190 397 V445" marker-end="url(#wp-arrow-head-mobile)" />
      </g>
      <g class="wp-wire-labels">
       <text x="45" y="111">r₀ = 3</text>
       <text x="245" y="111">r₀ = 3</text>
       <text x="202" y="273">r₁ = 9</text>
       <text x="235" y="329">c = 1</text>
       <text x="202" y="431">r₂ = 10</text>
      </g>
      <g class="wp-source">
       <rect x="105" y="18" width="170" height="62" rx="10" />
       <text x="123" y="44">r₀ = 3</text>
       <text class="wp-node-note" x="123" y="66">{{ tx('秘密入力', 'private input') }}</text>
      </g>
      <g class="wp-gate-node">
       <circle cx="190" cy="160" r="42" />
       <text class="wp-gate-id" x="190" y="146">G₁</text>
       <text class="wp-gate-op" x="190" y="183">×</text>
      </g>
      <g class="wp-gate-node">
       <circle cx="190" cy="355" r="42" />
       <text class="wp-gate-id" x="190" y="341">G₂</text>
       <text class="wp-gate-op" x="190" y="378">+</text>
      </g>
      <g class="wp-source wp-constant">
       <rect x="260" y="336" width="100" height="44" rx="8" />
       <text x="275" y="365">c = 1</text>
      </g>
      <g class="wp-output">
       <rect x="105" y="445" width="170" height="56" rx="10" />
       <text x="123" y="470">r₂ = 10</text>
       <text class="wp-node-note" x="123" y="491">{{ tx('公開出力', 'public output') }}</text>
      </g>
     </svg>
    </div>
    <p class="wp-circuit-hint">{{ tx('矢印は値の流れる向きを示す．同じ入力 r₀ は二本のワイヤとして乗算ゲートに入る．各ゲートの入力と出力の関係を表す等式が算術制約で，計算の確認欄ではその残差が0かを調べる．', 'Arrows show the direction of value flow. The same input r₀ enters the multiplication gate on two wires. An equation expressing a gate’s input-output relation is an arithmetic constraint; the check panel shows whether its residual is zero.') }}</p>
    <p class="wp-small">{{ tx('秘密入力と中間値 r₀=3，r₁=9 がウィットネス．公開する出力は r₂=10．', 'The witness contains the private input and intermediate value r₀=3, r₁=9. The public output is r₂=10.') }}</p>
   </section>
   <section class="wp-card">
    <h3>{{ tx('実行トレース', 'Execution trace') }}</h3>
    <p>{{ tx('各計算段階の状態を順に並べた記録．', 'A record listing the state at each computation step.') }}</p>
    <table class="wp-trace">
     <thead><tr><th>{{ tx('段階 i', 'Step i') }}</th><th>0</th><th>1</th><th>2</th></tr></thead>
     <tbody><tr><th>rᵢ</th><td>3</td><td>9</td><td>10</td></tr></tbody>
    </table>
    <div class="wp-checks">
     <span>9 − 3² = 0</span>
     <span>10 − 9 − 1 = 0</span>
     <small>{{ tx('どちらも F₁₇ で成り立つ', 'Both hold in F₁₇') }}</small>
    </div>
   </section>
  </div>
  <div class="wp-down"><span aria-hidden="true">↓</span> {{ tx('同じ実行記録を，評価表と多項式で表す', 'Represent the same execution record as a table and a polynomial') }}</div>
  <section class="wp-polynomial">
   <div>
    <h3>{{ tx('実行トレースの評価表', 'Evaluation table for the execution trace') }}</h3>
    <table class="wp-trace">
     <thead><tr><th>{{ tx('段階 i', 'Step i') }}</th><th>0</th><th>1</th><th>2</th></tr></thead>
     <tbody><tr><th>R(i)</th><td>3</td><td>9</td><td>10</td></tr></tbody>
    </table>
   </div>
   <div class="wp-formula">
    <span>{{ tx('F₁₇ 上の補間多項式', 'Interpolating polynomial over F₁₇') }}</span>
    <strong>R(X) = 6X² + 3</strong>
    <small>R(0)=3， R(1)=9， R(2)=10</small>
   </div>
  </section>
  <p class="wp-conclusion">
   <strong>{{ tx('何を確認しているか', 'What is being checked') }}</strong>
   {{ tx('多項式 R はトレースの値を符号化する．各ステップの制約も確かめる必要があり，R が低次数であるだけでは計算の正しさは保証されない．大きな計算では，制約を多項式関係にまとめ，低次数検査などを使う．', 'Polynomial R encodes the trace values. The step constraints must also be checked; low degree alone does not prove that the computation is correct. For large computations, constraints are combined into polynomial relations and checked with techniques such as low-degree testing.') }}
  </p>
 </figure>
</template>

<style scoped>
.witness-polynomial{--wp-ink:var(--vp-c-text-1,#172d48);--wp-muted:var(--vp-c-text-2,#405570);--wp-line:var(--vp-c-divider,#91a7bf);--wp-card:var(--vp-c-bg-soft,#f3f7fc);--wp-accent:#07685f;margin:32px 0;padding:24px;border:1px solid var(--wp-line);border-radius:18px;background:var(--vp-c-bg,#fff);color:var(--wp-ink);scroll-margin-top:110px}
:global(.dark) .witness-polynomial{--wp-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;line-height:1.7;margin-bottom:16px;font-size:17px}
.wp-number{font:700 16px/1.5 monospace;white-space:nowrap;color:var(--wp-accent)}
.wp-intro,.wp-card>p,.wp-conclusion{font-size:14px;line-height:1.75}
.wp-intro{margin:0 0 16px}
.wp-intro code{display:inline-block;margin-left:6px;padding:2px 7px;background:var(--wp-card);border:1px solid var(--wp-line);border-radius:5px;color:var(--wp-ink);white-space:normal}
.wp-views{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.wp-card,.wp-polynomial{min-width:0;padding:16px;background:var(--wp-card);border:1px solid var(--wp-line);border-radius:10px}
.wp-card h3,.wp-polynomial h3{margin:0 0 6px;font-size:16px}
.wp-card>p{margin:0 0 12px;color:var(--wp-muted)}
.wp-circuit-wrap{width:100%;max-width:100%}
.wp-circuit-desktop,.wp-circuit-mobile{display:block;width:100%;height:auto;margin:12px 0}
.wp-circuit-mobile{display:none;max-width:440px;margin:12px auto}
.wp-edges path{fill:none;stroke:var(--wp-accent);stroke-width:2.5}
.wp-edges marker path{fill:var(--wp-accent)}
.wp-wire-labels{fill:var(--wp-accent);font:700 18px ui-monospace,monospace;paint-order:stroke;stroke:var(--wp-card);stroke-width:6px;stroke-linejoin:round}
.wp-source rect,.wp-output rect{fill:var(--vp-c-bg,#fff);stroke:var(--wp-line);stroke-width:2}
.wp-source text,.wp-output text{fill:var(--wp-ink);font:700 17px ui-monospace,monospace}
.wp-source .wp-node-note,.wp-output .wp-node-note{font:14px system-ui,sans-serif;fill:var(--wp-muted)}
.wp-gate-node circle{fill:var(--vp-c-bg,#fff);stroke:var(--wp-accent);stroke-width:2.5}
.wp-gate-id{fill:var(--wp-muted);font:600 14px ui-monospace,monospace;text-anchor:middle}
.wp-gate-op{fill:var(--wp-accent);font:700 32px system-ui,sans-serif;text-anchor:middle}
.wp-circuit-hint{margin:0 0 10px;font-size:12px;color:var(--wp-muted)}
.wp-small{margin:12px 0 0!important;font-size:12px!important;color:var(--wp-muted)}
.wp-trace{width:100%;border-collapse:collapse;font-size:14px;text-align:center}
.wp-trace th,.wp-trace td{padding:7px 8px;border:1px solid var(--wp-line);background:var(--vp-c-bg,#fff);color:var(--wp-ink)}
.wp-trace thead th{background:var(--wp-card);font-weight:700}
.wp-checks{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px;margin-top:12px;font:600 13px/1.5 ui-monospace,monospace;color:var(--wp-accent)}
.wp-checks small{flex-basis:100%;text-align:center;font:12px system-ui,sans-serif;color:var(--wp-muted)}
.wp-down{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0;color:var(--wp-accent);font-size:14px;font-weight:700}
.wp-down span{font-size:22px}
.wp-polynomial{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,.85fr);gap:18px;align-items:center;border-color:var(--wp-accent)}
.wp-polynomial h3{margin-bottom:10px}
.wp-formula{display:grid;justify-items:center;gap:7px;text-align:center}
.wp-formula span,.wp-formula small{font-size:13px;color:var(--wp-muted)}
.wp-formula strong{font:700 20px/1.5 ui-monospace,monospace;color:var(--wp-accent);overflow-wrap:anywhere}
.wp-conclusion{margin:14px 0 0;padding:12px 14px;border-left:4px solid var(--wp-accent);background:var(--wp-card)}
.wp-conclusion strong{display:block;margin-bottom:4px;color:var(--wp-accent)}
@media(min-width:768px){.wp-wire-labels{font-size:23px}.wp-source text,.wp-output text{font-size:21px}.wp-source .wp-node-note,.wp-output .wp-node-note{font-size:17px}.wp-gate-id{font-size:19px}.wp-gate-op{font-size:26px}.wp-circuit-hint,.wp-small{font-size:14px}.wp-checks{font-size:14px}.wp-checks small{font-size:13px}.wp-formula span,.wp-formula small{font-size:14px}}
@media(max-width:700px){.witness-polynomial{padding:18px 14px}.wp-polynomial{grid-template-columns:1fr;gap:12px}.wp-circuit-desktop{display:none}.wp-circuit-mobile{display:block}}
@media print{.witness-polynomial{break-inside:avoid}.wp-circuit-desktop{display:block}.wp-circuit-mobile{display:none}}
</style>
