<script setup>
const props = defineProps({ number: String, en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
const plot = { left: 48, top: 30, width: 320, height: 185, xMin: -0.35, xMax: 2.35, yMax: 6.7 };
const px = x => plot.left + (x - plot.xMin) / (plot.xMax - plot.xMin) * plot.width;
const py = y => plot.top + plot.height - y / plot.yMax * plot.height;
const curve = Array.from({ length: 81 }, (_, i) => {
 const x = plot.xMin + (plot.xMax - plot.xMin) * i / 80;
 return `${i ? 'L' : 'M'}${px(x).toFixed(2)},${py(x * x + 1).toFixed(2)}`;
}).join(' ');
const points = [0, 1, 2].map(x => ({ x, y: x * x + 1 }));
</script>

<template>
 <figure class="polynomial-representations" :id="`figure-${number}`" :aria-labelledby="`caption-${number}`">
  <figcaption :id="`caption-${number}`">
   <span class="pr-number">{{ tx('図', 'Figure') }} {{ number }}</span>
   <strong>{{ tx('係数・多項式・評価表・グラフの関係', 'How coefficients, a polynomial, an evaluation table, and a graph are related') }}</strong>
  </figcaption>
  <p class="pr-intro">{{ tx('実数上の ', 'Over the real numbers, ') }}<i class="zk-math-label">f(X)=X²+1</i>{{ tx(' を例に，同じ情報を異なる形で表す関係を見てみよう．', ' shows how the same information can be represented in different forms.') }}</p>
  <div class="pr-formula-row">
   <section class="pr-card">
    <strong>{{ tx('係数の列', 'Coefficient list') }}</strong>
    <code class="zk-math-label">(a₀, a₁, a₂) = (1, 0, 1)</code>
   </section>
   <span class="pr-equivalence" aria-hidden="true">⇄</span>
   <section class="pr-card">
    <strong>{{ tx('多項式', 'Polynomial') }}</strong>
    <code class="zk-math-label">f(X) = a₀ + a₁X + a₂X² = X² + 1</code>
   </section>
  </div>
  <p class="pr-evaluate"><span aria-hidden="true">↓</span> {{ tx('評価点 ', 'Substitute the evaluation points ') }}<i class="zk-math-label">x = 0, 1, 2</i>{{ tx(' を代入して値を求める', ' to obtain values') }}</p>
  <div class="pr-output-row">
   <section class="pr-card pr-table-card">
    <h3>{{ tx('評価表', 'Evaluation table') }}</h3>
    <table>
      <thead><tr><th>{{ tx('評価点 ', 'Point ') }}<i class="zk-math-label">x</i></th><th>{{ tx('評価値 ', 'Value ') }}<i class="zk-math-label">f(x)</i></th><th>{{ tx('点の座標', 'Graph point') }}</th></tr></thead>
      <tbody><tr v-for="point in points" :key="point.x"><th>{{ point.x }}</th><td>{{ point.y }}</td><td class="zk-math-label">({{ point.x }}, {{ point.y }})</td></tr></tbody>
    </table>
   </section>
   <section class="pr-card pr-graph-card">
    <h3>{{ tx('実数上のグラフ', 'Graph over the real numbers') }}</h3>
    <svg viewBox="0 0 400 248" role="img" :aria-label="tx('放物線 f(x)=x²+1 と，評価表に対応する点 (0,1)，(1,2)，(2,5)', 'The parabola f(x)=x²+1 and the evaluation-table points (0,1), (1,2), and (2,5)')">
     <g class="pr-grid">
      <template v-for="y in [0,1,2,3,4,5,6]" :key="`y-${y}`"><line :x1="plot.left" :x2="plot.left + plot.width" :y1="py(y)" :y2="py(y)"/><text :x="plot.left - 8" :y="py(y) + 4" text-anchor="end">{{ y }}</text></template>
      <template v-for="x in [0,1,2]" :key="`x-${x}`"><line :x1="px(x)" :x2="px(x)" :y1="plot.top" :y2="plot.top + plot.height"/><text :x="px(x)" :y="plot.top + plot.height + 20" text-anchor="middle">{{ x }}</text></template>
     </g>
     <path class="pr-axis" :d="`M${plot.left} ${py(0)}H${plot.left + plot.width} M${px(0)} ${plot.top}V${plot.top + plot.height}`"/>
     <path class="pr-curve" :d="curve"/>
     <g v-for="point in points" :key="`point-${point.x}`">
      <circle class="pr-point" :cx="px(point.x)" :cy="py(point.y)" r="5.5"/>
      <text class="pr-point-label zk-math-label" :x="px(point.x) + (point.x === 2 ? -8 : 9)" :y="py(point.y) - 9" :text-anchor="point.x === 2 ? 'end' : 'start'">({{ point.x }}, {{ point.y }})</text>
     </g>
     <text class="pr-axis-label zk-math-label" :x="plot.left + plot.width + 9" :y="py(0) + 4">x</text>
     <text class="pr-axis-label zk-math-label" :x="px(0) - 7" y="20" text-anchor="end">f(x)</text>
    </svg>
   </section>
  </div>
  <p class="pr-note">{{ tx('表の各行 ', 'Each table row ') }}<i class="zk-math-label">(x, f(x))</i>{{ tx(' がグラフ上の点に対応する．この図は実数上の例なので曲線を描く．有限体上では評価値は離散的であり，点を連続曲線で結ばない．', ' corresponds to a point on the graph. This real-number example uses a continuous curve. Over a finite field, evaluation values are discrete and are not joined by a continuous curve.') }}</p>
 </figure>
</template>

<style scoped>
.polynomial-representations{--pr-ink:var(--vp-c-text-1,#172d48);--pr-muted:var(--vp-c-text-2,#405570);--pr-line:var(--vp-c-divider,#91a7bf);--pr-card:var(--vp-c-bg-soft,#f3f7fc);--pr-accent:#07685f;margin:32px 0;padding:24px;border:1px solid var(--pr-line);border-radius:18px;background:var(--vp-c-bg,#fff);color:var(--pr-ink);scroll-margin-top:110px}
:global(.dark) .polynomial-representations{--pr-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;line-height:1.7;margin-bottom:16px;font-size:17px}.pr-number{font:700 16px/1.5 monospace;white-space:nowrap;color:var(--pr-accent)}.pr-intro,.pr-note{font-size:14px;line-height:1.8}.pr-intro{margin:0 0 16px}.pr-note{margin:16px 0 0;color:var(--pr-muted)}.pr-formula-row,.pr-output-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:12px;align-items:stretch}.pr-card{min-width:0;padding:14px;background:var(--pr-card);border:1px solid var(--pr-line);border-radius:10px}.pr-card>strong,.pr-card h3{display:block;margin:0 0 8px;font-size:15px}.pr-card code{display:block;font-size:14px;line-height:1.8;white-space:normal;overflow-wrap:anywhere}.pr-equivalence{align-self:center;font-size:24px;font-weight:700;color:var(--pr-accent)}.pr-evaluate{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0;font-size:14px;font-weight:650;color:var(--pr-accent)}.pr-evaluate span{font-size:23px}.pr-output-row{grid-template-columns:minmax(230px,.8fr) minmax(320px,1.2fr)}.pr-table-card table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.pr-table-card th,.pr-table-card td{padding:8px 5px;border:1px solid var(--pr-line);background:var(--vp-c-bg,#fff);color:var(--pr-ink)}.pr-table-card thead th{background:var(--pr-card);font-weight:700}.pr-graph-card svg{display:block;width:100%;min-width:340px;height:auto}.pr-grid line{stroke:var(--pr-line);stroke-width:.7;opacity:.7}.pr-grid text,.pr-axis-label{fill:var(--pr-ink);font:14px system-ui,sans-serif}.pr-axis{stroke:var(--pr-ink);stroke-width:1.4;fill:none}.pr-curve{stroke:var(--pr-accent);stroke-width:3;fill:none}.pr-point{fill:var(--pr-accent);stroke:var(--vp-c-bg,#fff);stroke-width:1.5}.pr-point-label{fill:var(--pr-ink);font:13px system-ui,sans-serif;font-weight:650}
@media(max-width:700px){.polynomial-representations{padding:18px 14px}.pr-formula-row{grid-template-columns:1fr}.pr-equivalence{transform:rotate(90deg);justify-self:center;line-height:1}.pr-output-row{grid-template-columns:1fr}.pr-graph-card svg{min-width:0}.pr-grid text,.pr-axis-label{font-size:18px}.pr-point-label{font-size:16px}}
@media print{.polynomial-representations{break-inside:avoid}}
</style>
