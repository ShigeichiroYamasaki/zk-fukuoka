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
    <p>{{ tx('計算を乗算・加算の部品に分ける．', 'Break the computation into multiplication and addition gates.') }}</p>
    <div class="wp-circuit-scroll" role="group" tabindex="0" :aria-label="tx('算術回路．横方向にスクロールできます．', 'Arithmetic circuit. Scroll horizontally if needed.')">
     <div class="wp-circuit" role="img" :aria-label="tx('入力 r₀=3 を二乗して r₁=9 を得て，1を加え r₂=10 を得る回路', 'Circuit: square input r₀=3 to get r₁=9, then add 1 to get r₂=10')">
      <span class="wp-value">r₀ = 3</span><span class="wp-arrow" aria-hidden="true">→</span>
      <span class="wp-gate"><span>×</span><small>r₀ × r₀</small></span><span class="wp-arrow" aria-hidden="true">→</span>
      <span class="wp-value">r₁ = 9</span><span class="wp-arrow" aria-hidden="true">→</span>
      <span class="wp-gate"><span>+</span><small>1</small></span><span class="wp-arrow" aria-hidden="true">→</span>
      <span class="wp-value">r₂ = 10</span>
     </div>
    </div>
    <p class="wp-circuit-hint">{{ tx('回路は一列で表示します．狭い画面では横にスクロールできます．', 'The circuit stays on one line. Scroll horizontally on narrow screens.') }}</p>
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
.wp-circuit-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain}
.wp-circuit-scroll:focus-visible{outline:2px solid var(--wp-accent);outline-offset:3px;border-radius:4px}
.wp-circuit{display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-evenly;gap:8px;width:max-content;min-width:100%;margin:14px 0;padding:6px 4px 10px}
.wp-value,.wp-gate{display:inline-flex;flex:0 0 auto;min-height:42px;align-items:center;justify-content:center;padding:7px 9px;border:2px solid var(--wp-accent);border-radius:8px;background:var(--vp-c-bg,#fff);font:700 14px/1.3 ui-monospace,monospace;white-space:nowrap}
.wp-gate{width:60px;height:60px;min-height:60px;flex-direction:column;gap:1px;padding:4px;border-radius:50%;color:var(--wp-accent);font-size:18px}
.wp-gate small{position:static;font:600 9px/1.2 ui-monospace,monospace;color:var(--wp-muted);white-space:nowrap}
.wp-arrow{flex:0 0 auto;color:var(--wp-accent);font-size:17px}
.wp-circuit-hint{display:none;margin:0 0 10px;font-size:12px;color:var(--wp-muted)}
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
@media(max-width:700px){.witness-polynomial{padding:18px 14px}.wp-polynomial{grid-template-columns:1fr;gap:12px}.wp-circuit{justify-content:flex-start;gap:7px}.wp-value,.wp-gate{padding:6px;font-size:12px}.wp-circuit-hint{display:block}}
@media print{.witness-polynomial{break-inside:avoid}.wp-circuit-scroll{overflow:visible}.wp-circuit{width:100%;gap:6px}}
</style>
