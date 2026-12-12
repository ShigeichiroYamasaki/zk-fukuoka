<script setup>
import { computed } from 'vue';
import { diagrams } from './studyDiagrams';
const props = defineProps({ id: String, number: String, en: Boolean });
const d = computed(() => diagrams[props.id]);
const tx = value => {
 if (Array.isArray(value) && value.length === 2 && value.every(item => typeof item === 'string')) return value[props.en ? 1 : 0];
 return Array.isArray(value) ? value.map(tx) : value;
};
const formatMathSubscripts = value => String(value ?? '')
 .replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
 .replace(/_([A-Za-z0-9]+)/g, '<sub>$1</sub>');
const isMathOnly = value => {
 const text = String(value ?? '').trim();
 return /[=<>∈∑]/u.test(text) && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text) && !/[A-Za-z]{5}/u.test(text);
};
const px = x => 48 + x / d.value.maxX * 520;
const py = y => 260 - y / d.value.maxY * 220;
const chartX = round => 76 + round / 4 * 480;
const chartY = count => 270 - Math.log2(count) / 6 * 220;
const chartPath = series => series.points.map(([round, count], index) => `${index ? 'L' : 'M'}${chartX(round)},${chartY(count)}`).join(' ');
const foldPanelTop = panel => panel === 'original' ? 72 : 370;
const foldPanelBottom = panel => foldPanelTop(panel) + 140;
const foldPlotX = (_panel, value) => 52 + value / 16 * 276;
const foldPlotY = (value, panel) => foldPanelBottom(panel) - value / 16 * 140;
const comparePlotX = value => 64 + (value + 1) / 6 * 496;
const comparePlotY = value => 280 - (value + 6) / 34 * 230;
const comparePath = points => points.map(([x,y], index) => `${index ? 'L' : 'M'}${comparePlotX(x)},${comparePlotY(y)}`).join(' ');
const crossingPlotX = x => 60 + (x - d.value.xDomain[0]) / (d.value.xDomain[1] - d.value.xDomain[0]) * 500;
const crossingPlotY = y => 275 - (y - d.value.yDomain[0]) / (d.value.yDomain[1] - d.value.yDomain[0]) * 240;
const polynomialValue = (coefficients, x) => coefficients.reduce((sum, coefficient, power) => sum + coefficient * x ** power, 0);
const polynomialDerivative = (coefficients, x) => coefficients.reduce((sum, coefficient, power) => power ? sum + power * coefficient * x ** (power - 1) : sum, 0);
// A cubic Bezier segment exactly represents a polynomial of degree at most 3 over this interval.
const polynomialCurvePath = coefficients => {
 const [x0, x1] = d.value.xDomain;
 const dx = x1 - x0;
 const y0 = polynomialValue(coefficients, x0);
 const y1 = polynomialValue(coefficients, x1);
 const c1y = y0 + dx * polynomialDerivative(coefficients, x0) / 3;
 const c2y = y1 - dx * polynomialDerivative(coefficients, x1) / 3;
 return `M${crossingPlotX(x0)},${crossingPlotY(y0)} C${crossingPlotX(x0 + dx / 3)},${crossingPlotY(c1y)} ${crossingPlotX(x1 - dx / 3)},${crossingPlotY(c2y)} ${crossingPlotX(x1)},${crossingPlotY(y1)}`;
};
const rsPanelTop = panelIndex => 78 + panelIndex * 260;
const rsPanelBottom = panelIndex => rsPanelTop(panelIndex) + 150;
const rsPointX = (_panelIndex, x, seriesIndex) => 72 + x * 60 + (seriesIndex === 0 ? -3 : 3);
const rsPointY = (value, panelIndex) => rsPanelBottom(panelIndex) - value * 25;
const oracleEventGap = (event, next) => {
 if (event.kind === 'fix' && next.kind === 'challenge') return 60;
 if (event.kind === 'query' && next.kind === 'challenge') return 82;
 if (event.kind === 'fix' && next.kind === 'query') return 54;
 if (event.kind === 'query' && next.kind === 'verify') return 80;
 if (event.kind === 'challenge' && next.kind === 'fix') return 52;
 return 48;
};
const oracleEventY = index => 88 + d.value.events.slice(0, index).reduce((position, event, eventIndex) => position + oracleEventGap(event, d.value.events[eventIndex + 1]), 0);
const oracleSequenceHeight = computed(() => {
 const events = d.value?.events ?? [];
 return events.length ? oracleEventY(events.length - 1) + 45 : 160;
});
</script>
<template>
 <figure class="study-diagram" :class="{'study-diagram-qap': d.type === 'qap-example'}" :id="`figure-${number || id}`" :aria-labelledby="`caption-${number || id}`">
  <figcaption :id="`caption-${number || id}`"><span class="sd-number">{{ en ? 'Figure' : '図' }} {{ number || id }}</span><strong>{{ tx(d.title) }}</strong></figcaption>
  <p v-if="d.lead" class="sd-lead">{{ tx(d.lead) }}</p>
  <template v-if="d.type === 'scatter'">
   <div class="sd-svg-scroll" :aria-label="en ? 'Graph scaled to the screen width' : '画面幅に合わせたグラフ'"><svg viewBox="0 0 620 310" role="img" :aria-label="tx(d.alt)">
    <g class="sd-grid"><template v-for="tick in d.ticksX" :key="'x'+tick"><line :x1="px(tick)" :x2="px(tick)" y1="40" y2="260"/><text :x="px(tick)" y="281" text-anchor="middle">{{ tick }}</text></template><template v-for="tick in d.ticksY" :key="'y'+tick"><line x1="48" x2="568" :y1="py(tick)" :y2="py(tick)"/><text x="35" :y="py(tick)+5" text-anchor="end">{{ tick }}</text></template></g>
    <path class="sd-axes" d="M48 30V260H580"/><text class="sd-axis-label zk-math-label" x="592" y="264">x</text><text class="sd-axis-label zk-math-label" x="44" y="20">y</text>
    <g v-for="(series,j) in d.series" :key="j" :class="['sd-series',`sd-series-${j}`]"><template v-for="([x,y],k) in series.points" :key="k"><circle v-if="j===0" :cx="px(x)" :cy="py(y)" r="5"/><rect v-else :x="px(x)-4" :y="py(y)-4" width="8" height="8"/></template></g>
   </svg></div>
   <div class="sd-legend"><span v-for="(s,j) in d.series" :key="j">{{ j === 0 ? '●' : '■' }} {{ tx(s.label) }}</span></div>
   <details><summary>{{ en ? 'Point coordinates (text version)' : '点の座標（テキスト版）' }}</summary><p v-for="(s,j) in d.series" :key="j">{{ tx(s.label) }}: {{ s.points.map(p=>`(${p.join(', ')})`).join(' · ') }}</p></details>
  </template>
  <template v-else-if="d.type === 'rs-correction'">
   <div class="sd-svg-scroll sd-rs-scroll" :aria-label="en ? 'Reed–Solomon correction graphs' : 'リード・ソロモン符号の訂正グラフ'">
    <svg class="sd-rs-svg" viewBox="0 0 380 550" role="img" :aria-label="tx(d.alt)">
     <g v-for="(panel, panelIndex) in d.panels" :key="panelIndex">
      <text class="sd-rs-title" x="190" :y="rsPanelTop(panelIndex)-50" text-anchor="middle">{{ tx(panel.title) }}</text>
      <g class="sd-rs-grid">
       <template v-for="value in [0,1,2,3,4,5,6]" :key="`y-${panelIndex}-${value}`">
        <line x1="48" x2="332" :y1="rsPointY(value,panelIndex)" :y2="rsPointY(value,panelIndex)" />
        <text x="40" :y="rsPointY(value,panelIndex) + 4" text-anchor="end">{{ value }}</text>
       </template>
       <template v-for="x in [0,1,2,3,4]" :key="`x-${panelIndex}-${x}`">
        <line :x1="72 + x * 60" :x2="72 + x * 60" :y1="rsPanelTop(panelIndex)" :y2="rsPanelBottom(panelIndex)" />
        <text :x="72 + x * 60" :y="rsPanelBottom(panelIndex)+22" text-anchor="middle">{{ x }}</text>
       </template>
      </g>
      <path class="sd-rs-axes" :d="`M48 ${rsPanelTop(panelIndex)}V${rsPanelBottom(panelIndex)}H332`" />
      <text class="sd-rs-axis-label zk-math-label" x="48" :y="rsPanelTop(panelIndex)-4">f(x)</text>
      <text class="sd-rs-axis-label" x="190" :y="rsPanelBottom(panelIndex)+48" text-anchor="middle">{{ tx(d.xAxis) }}</text>
      <line v-if="panel.errorAt" class="sd-rs-error-guide" :x1="72 + panel.errorAt.x * 60" :x2="72 + panel.errorAt.x * 60" :y1="rsPointY(panel.errorAt.from,panelIndex)" :y2="rsPointY(panel.errorAt.to,panelIndex)" />
      <g v-for="(series, seriesIndex) in panel.series" :key="series.kind" :class="`sd-rs-${series.kind}`">
       <template v-for="(point, pointIndex) in series.points" :key="pointIndex">
        <circle v-if="series.marker !== 'square'" :cx="rsPointX(panelIndex, point[0], seriesIndex)" :cy="rsPointY(point[1],panelIndex)" :r="series.marker === 'ring' ? 8 : 6" />
        <rect v-else :x="rsPointX(panelIndex, point[0], seriesIndex) - 5" :y="rsPointY(point[1],panelIndex) - 5" width="10" height="10" />
       </template>
      </g>
     </g>
     <line class="sd-rs-divider" x1="20" x2="360" y1="340" y2="340" />
    </svg>
   </div>
   <div class="sd-rs-descriptions">
    <section v-for="(panel, panelIndex) in d.panels" :key="panelIndex" class="sd-rs-description">
     <strong>{{ tx(panel.title) }}</strong>
     <p>{{ tx(panel.description) }}</p>
     <div class="sd-rs-legend">
      <span v-for="series in panel.series" :key="series.kind" :class="`sd-rs-legend-${series.kind}`">{{ series.marker === 'square' ? '■' : series.marker === 'ring' ? '◯' : '●' }} {{ tx(series.label) }}</span>
     </div>
    </section>
   </div>
   <section v-if="d.distance" class="sd-rs-distance" :aria-label="tx(d.distance.title)">
    <strong>{{ tx(d.distance.title) }}</strong>
    <p>{{ tx(d.distance.intro) }}</p>
    <div class="sd-table-wrap">
     <table class="sd-table sd-rs-distance-table">
      <thead>
       <tr>
        <th scope="col">{{ tx(d.distance.positionLabel) }}</th>
        <th v-for="(x, index) in d.distance.coordinates" :key="x" scope="col">x={{ x }}<small>{{ en ? `position ${index + 1}` : `第${index + 1}成分` }}</small></th>
       </tr>
      </thead>
      <tbody>
       <tr v-for="row in d.distance.rows" :key="tx(row.label)">
        <th scope="row">{{ tx(row.label) }}</th>
        <td v-for="(value, index) in row.values" :key="index" :class="d.distance.differences[index] ? 'sd-rs-distance-different' : 'sd-rs-distance-equal'">{{ value }}</td>
       </tr>
       <tr class="sd-rs-distance-compare">
        <th scope="row">{{ tx(d.distance.comparisonLabel) }}</th>
        <td v-for="(differs, index) in d.distance.differences" :key="index" :class="differs ? 'sd-rs-distance-different' : 'sd-rs-distance-equal'"><strong>{{ differs ? '≠' : '=' }}</strong><small>{{ differs ? tx(d.distance.differentLabel) : tx(d.distance.equalLabel) }}</small></td>
       </tr>
      </tbody>
     </table>
    </div>
    <p class="sd-rs-distance-result">{{ tx(d.distance.result) }}</p>
   </section>
  </template>
  <template v-else-if="d.type === 'line-chart'">
   <div class="sd-svg-scroll" :aria-label="en ? 'Line chart scaled to the screen width' : '画面幅に合わせた折れ線グラフ'">
    <svg viewBox="0 0 620 360" role="img" :aria-label="tx(d.alt)">
     <g class="sd-chart-grid">
      <template v-for="(count, index) in [1, 2, 4, 8, 16, 32, 64]" :key="`count-${count}`"><line x1="76" x2="556" :y1="chartY(count)" :y2="chartY(count)"/><text x="64" :y="chartY(count) + 5" text-anchor="end">{{ count }}</text></template>
      <template v-for="round in [0, 1, 2, 3, 4]" :key="`round-${round}`"><line :x1="chartX(round)" :x2="chartX(round)" y1="50" y2="270"/><text :x="chartX(round)" y="294" text-anchor="middle">{{ round }}</text></template>
     </g>
     <path class="sd-axes" d="M76 50V270H556"/>
     <text class="sd-chart-axis-label" x="316" y="322" text-anchor="middle">{{ tx(d.xAxis) }}</text>
     <text class="sd-chart-axis-label" x="80" y="30">{{ tx(d.yAxis) }}</text>
     <g v-for="(series, index) in d.series" :key="index" :class="['sd-chart-series', `sd-chart-series-${index}`]">
      <path :d="chartPath(series)"/>
      <circle v-for="([round, count], pointIndex) in series.points" :key="pointIndex" :cx="chartX(round)" :cy="chartY(count)" r="5"/>
     </g>
    </svg>
   </div>
   <div class="sd-legend"><span v-for="(series, index) in d.series" :key="index">{{ index === 0 ? '●' : '■' }} {{ tx(series.label) }}</span></div>
  </template>
  <template v-else-if="d.type === 'polynomial-crossings'">
   <div class="sd-svg-scroll" :aria-label="en ? 'Polynomial graph scaled to the screen width' : '画面幅に合わせた多項式のグラフ'">
    <svg viewBox="0 0 620 330" role="img" :aria-label="tx(d.alt)">
     <g class="sd-poly-grid">
      <template v-for="x in d.ticksX" :key="`x-${x}`"><line :x1="crossingPlotX(x)" :x2="crossingPlotX(x)" y1="35" y2="275"/><text :x="crossingPlotX(x)" y="298" text-anchor="middle">{{ x }}</text></template>
      <template v-for="y in d.ticksY" :key="`y-${y}`"><line x1="60" x2="560" :y1="crossingPlotY(y)" :y2="crossingPlotY(y)"/><text x="47" :y="crossingPlotY(y)+5" text-anchor="end">{{ y }}</text></template>
     </g>
     <path class="sd-axes" :d="`M60 ${crossingPlotY(0)}H560M${crossingPlotX(0)} 35V275`"/>
     <text class="sd-axis-label zk-math-label" x="570" :y="crossingPlotY(0)+5">x</text><text class="sd-axis-label zk-math-label" :x="crossingPlotX(0)+5" y="25">y</text>
     <path class="sd-poly-curve-a" :d="polynomialCurvePath(d.curveACoefficients)"/>
     <path class="sd-poly-curve-b" :d="polynomialCurvePath(d.curveBCoefficients)"/>
     <g class="sd-poly-crossings"><circle v-for="point in d.intersections" :key="point.x" :cx="crossingPlotX(point.x)" :cy="crossingPlotY(point.y)" r="6"/></g>
     <g class="sd-poly-crossing-labels"><text v-for="point in d.intersections" :key="`label-${point.x}`" class="sd-poly-crossing-label zk-math-label" :x="crossingPlotX(point.x)+8" :y="crossingPlotY(point.y)-8">{{ tx(point.label) }}</text></g>
     <g class="sd-poly-legend"><line x1="95" y1="52" x2="125" y2="52" class="sd-poly-curve-a"/><text class="zk-math-label" x="132" y="57">{{ tx(d.curveA) }}</text><line x1="300" y1="52" x2="330" y2="52" class="sd-poly-curve-b"/><text class="zk-math-label" x="337" y="57">{{ tx(d.curveB) }}</text></g>
    </svg>
   </div>
  </template>
  <template v-else-if="d.type === 'merkle'">
   <div class="sd-svg-scroll" :aria-label="en ? 'Tree diagram scaled to the screen width' : '画面幅に合わせた木構造図'"><svg viewBox="0 0 620 270" role="img" :aria-label="tx(d.alt)">
    <g class="sd-tree-edges"><path d="M80 210L165 120L310 40M250 210L165 120M395 210L460 120L310 40M565 210L460 120"/></g>
    <g class="sd-tree-nodes"><rect x="245" y="16" width="130" height="48" rx="10"/><rect x="100" y="96" width="130" height="48" rx="10"/><rect x="395" y="96" width="130" height="48" rx="10"/><rect v-for="x in [20,190,335,505]" :key="x" :x="x" y="186" width="115" height="48" rx="10"/></g>
    <g class="sd-tree-labels" text-anchor="middle"><text x="310" y="46">root</text><text class="zk-math-label" x="165" y="126">H(h₀ ∥ h₁)</text><text class="zk-math-label" x="460" y="126">H(h₂ ∥ h₃)</text><text class="zk-math-label" x="78" y="215">h₀ = H(v₀)</text><text class="zk-math-label" x="248" y="215">h₁ = H(v₁)</text><text class="zk-math-label" x="393" y="215">h₂ = H(v₂)</text><text class="zk-math-label" x="563" y="215">h₃ = H(v₃)</text></g>
   </svg></div>
   <div class="sd-shared">{{ tx(d.bottom) }}</div>
  </template>
  <template v-else-if="d.type === 'oracle-sequence'">
   <div class="sd-oracle-sequence-desktop">
    <svg class="sd-oracle-sequence-svg" :viewBox="`0 0 680 ${oracleSequenceHeight}`" role="img" :aria-label="tx(d.title)">
     <defs>
      <marker :id="`oracle-arrow-${id}`" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
       <path d="M0,0 L10,5 L0,10 z" />
      </marker>
      <marker :id="`oracle-result-arrow-${id}`" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
       <path class="sd-oracle-result-head" d="M0,0 L10,5 L0,10 z" />
      </marker>
     </defs>
     <g class="sd-oracle-participants">
      <rect x="20" y="18" width="140" height="42" rx="8" />
      <rect x="240" y="18" width="200" height="42" rx="8" />
      <rect x="520" y="18" width="140" height="42" rx="8" />
      <text x="90" y="45" text-anchor="middle">{{ tx(d.actors[0]) }}</text>
      <text x="340" y="45" text-anchor="middle">{{ tx(d.actors[1]) }}</text>
      <text x="590" y="45" text-anchor="middle">{{ tx(d.actors[2]) }}</text>
     </g>
     <g class="sd-oracle-lifelines">
      <line x1="90" x2="90" y1="60" :y2="oracleSequenceHeight - 8" />
      <line x1="340" x2="340" y1="60" :y2="oracleSequenceHeight - 8" />
      <line x1="590" x2="590" y1="60" :y2="oracleSequenceHeight - 8" />
     </g>
     <g v-for="(event, index) in d.events" :key="index" class="sd-oracle-event">
      <template v-if="event.kind === 'fix'">
       <text class="sd-oracle-event-label" x="340" :y="oracleEventY(index) - 8" text-anchor="middle">{{ tx(event.label) }}</text>
       <line class="sd-oracle-message" x1="160" x2="260" :y1="oracleEventY(index) + 26" :y2="oracleEventY(index) + 26" :marker-end="`url(#oracle-arrow-${id})`" />
      </template>
      <template v-else-if="event.kind === 'challenge'">
       <text class="sd-oracle-event-label" x="505" :y="oracleEventY(index) + 8" text-anchor="middle">{{ tx(event.label) }}</text>
       <line class="sd-oracle-message" x1="520" x2="160" :y1="oracleEventY(index) + 22" :y2="oracleEventY(index) + 22" :marker-end="`url(#oracle-arrow-${id})`" />
      </template>
      <template v-else-if="event.kind === 'query'">
       <line class="sd-oracle-query" x1="520" x2="420" :y1="oracleEventY(index) + 28" :y2="oracleEventY(index) + 28" :marker-end="`url(#oracle-arrow-${id})`" />
       <text class="sd-oracle-query-label" x="505" :y="oracleEventY(index) + 15" text-anchor="middle">{{ tx(event.query) }}</text>
       <line class="sd-oracle-result" x1="420" x2="520" :y1="oracleEventY(index) + 40" :y2="oracleEventY(index) + 40" :marker-end="`url(#oracle-result-arrow-${id})`" />
       <text class="sd-oracle-query-label" x="505" :y="oracleEventY(index) + 56" text-anchor="middle">{{ tx(event.result) }}</text>
      </template>
      <template v-else-if="event.kind === 'verify'">
       <rect class="sd-oracle-decision" x="520" :y="oracleEventY(index) - 13" width="140" height="50" rx="10" />
       <text class="sd-oracle-decision-label" x="590" :y="oracleEventY(index) + 17" text-anchor="middle">{{ tx(event.label) }}</text>
      </template>
      <g v-if="event.table" class="sd-oracle-table" :transform="`translate(260 ${oracleEventY(index) + 4})`">
       <rect width="160" height="42" rx="5" />
       <line x1="0" x2="160" y1="18" y2="18" />
       <line x1="0" x2="160" y1="30" y2="30" />
       <line x1="53" x2="53" y1="18" y2="42" />
       <line x1="106" x2="106" y1="18" y2="42" />
       <text x="80" y="14" text-anchor="middle">{{ tx(event.table) }}</text>
      </g>
     </g>
    </svg>
   </div>
   <div class="sd-oracle-sequence-mobile" :aria-label="tx(d.title)">
    <div class="sd-oracle-mobile-legend">
     <span><strong>P</strong> {{ tx(d.actors[0]) }}</span>
     <span><strong>表</strong> {{ tx(d.actors[1]) }}</span>
     <span><strong>V</strong> {{ tx(d.actors[2]) }}</span>
    </div>
    <ol class="sd-oracle-mobile-events">
     <li v-for="(event, index) in d.events" :key="index" class="sd-oracle-mobile-event">
      <span class="sd-oracle-mobile-step">{{ index + 1 }}</span>
      <div class="sd-oracle-mobile-route">
       <template v-if="event.kind === 'fix'">
        <span class="sd-oracle-mobile-actor">P</span><span class="sd-oracle-mobile-arrow">→</span>
        <span class="sd-oracle-mobile-table"><strong>{{ tx(event.table) }}</strong><i></i><i></i><i></i><i></i><i></i><i></i></span>
       </template>
       <template v-else-if="event.kind === 'challenge'">
        <span class="sd-oracle-mobile-actor">V</span><span class="sd-oracle-mobile-arrow">→</span><span class="sd-oracle-mobile-actor">P</span>
       </template>
       <template v-else-if="event.kind === 'query'">
        <span class="sd-oracle-mobile-actor">V</span><span class="sd-oracle-mobile-arrow">→</span>
        <span class="sd-oracle-mobile-table"><strong>{{ tx(event.table) }}</strong><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <span class="sd-oracle-mobile-arrow">↔</span><span class="sd-oracle-mobile-actor">V</span>
       </template>
       <template v-else>
        <span class="sd-oracle-mobile-actor">V</span><span class="sd-oracle-mobile-decision">{{ tx(event.label) }}</span>
       </template>
      </div>
      <p v-if="event.kind === 'query'">{{ tx(event.query) }}<br>{{ tx(event.result) }}</p>
      <p v-else-if="event.kind !== 'verify'">{{ tx(event.label) }}</p>
     </li>
    </ol>
   </div>
  </template>
  <template v-else-if="d.type === 'sequence'">
   <section v-for="panel in d.panels" :key="tx(panel.title)" class="sd-sequence">
    <h4>{{ tx(panel.title) }}</h4>
    <div class="sd-sequence-lanes">
     <strong>{{ en ? 'Prover P' : '証明者 P' }}</strong>
     <strong>{{ en ? 'Verifier V' : '検証者 V' }}</strong>
    </div>
    <ol class="sd-sequence-steps">
     <li v-for="([kind, label], index) in panel.steps" :key="index" :class="'sd-sequence-' + kind" :style="{ gridRow: index + 1 }">
      <span v-if="kind === 'right'">P → V · </span><span v-else-if="kind === 'left'">V → P · </span>
      <span v-else>{{ kind === 'p' ? 'P' : 'V' }} · </span>{{ tx(label) }}
     </li>
    </ol>
   </section>
  </template>
  <template v-else-if="d.type === 'flow'">
   <div v-if="d.top || d.lead" class="sd-shared sd-intro" v-html="formatMathSubscripts(tx(d.top || d.lead))"></div>
   <div class="sd-flow sd-flow-vertical" :aria-label="tx(d.title)">
    <template v-for="(node, index) in d.nodes" :key="index">
     <div class="sd-flow-item">
      <section class="sd-flow-node" role="group">
       <span class="sd-step-number">{{ index + 1 }}</span>
       <div><strong v-html="formatMathSubscripts(tx(node.title))"></strong><p v-if="node.body" v-html="formatMathSubscripts(tx(node.body))"></p><div v-if="node.formula" class="sd-formula" :class="{'zk-math-label': isMathOnly(tx(node.formula))}" v-html="formatMathSubscripts(node.formula)"></div><div v-if="node.formulaMath" class="sd-formula sd-math-formula" v-html="node.formulaMath"></div></div>
      </section>
      <div v-if="index < d.nodes.length - 1" class="sd-arrow" aria-hidden="true">↓</div>
     </div>
    </template>
   </div>
   <section v-if="d.evaluationChart" class="sd-fold-example" :aria-label="tx(d.evaluationChart.title)">
    <h4>{{ tx(d.evaluationChart.title) }}</h4>
    <p>{{ tx(d.evaluationChart.intro) }}</p>
    <div class="sd-fold-scale-summary"><strong>{{ tx(d.evaluationChart.countSummary) }}</strong><span>{{ tx(d.evaluationChart.degreeSummary) }}</span></div>
    <div class="sd-fold-chart-frame" :aria-label="tx(d.evaluationChart.chartLabel)">
     <svg class="sd-fold-svg" viewBox="0 0 380 575" role="img" :aria-label="tx(d.evaluationChart.alt)">
      <g class="sd-fold-chart-grid">
       <g v-for="panel in ['original','folded']" :key="panel">
        <text class="sd-fold-panel-title" x="190" :y="foldPanelTop(panel)-46" text-anchor="middle">{{ tx(panel === 'original' ? d.evaluationChart.originalPanelTitle : d.evaluationChart.foldedPanelTitle) }}</text>
        <text class="sd-fold-panel-y-label" x="52" :y="foldPanelTop(panel)-12">{{ tx(panel === 'original' ? d.evaluationChart.originalYLabel : d.evaluationChart.foldedYLabel) }}</text>
        <template v-for="tick in [0,4,8,12,16]" :key="`${panel}-y-${tick}`"><line x1="52" x2="328" :y1="foldPlotY(tick,panel)" :y2="foldPlotY(tick,panel)"/><text x="43" :y="foldPlotY(tick,panel)+4" text-anchor="end">{{ tick }}</text></template>
        <template v-for="tick in [0,4,8,12,16]" :key="`${panel}-x-${tick}`"><line :x1="foldPlotX(panel,tick)" :x2="foldPlotX(panel,tick)" :y1="foldPanelTop(panel)" :y2="foldPanelBottom(panel)"/><text :x="foldPlotX(panel,tick)" :y="foldPanelBottom(panel)+18" text-anchor="middle">{{ tick }}</text></template>
        <path class="sd-axes" :d="`M52 ${foldPanelTop(panel)}V${foldPanelBottom(panel)}H328`"/>
        <text class="sd-fold-axis-label" x="190" :y="foldPanelBottom(panel)+43" text-anchor="middle">{{ tx(panel === 'original' ? d.evaluationChart.originalXAxis : d.evaluationChart.foldedXAxis) }}</text>
       </g>
      </g>
      <g v-for="(pair,pairIndex) in d.evaluationChart.pairs" :key="pair.number">
       <circle v-for="([x,value],pointIndex) in pair.originalPoints" :key="`original-${pointIndex}`" class="sd-fold-point" :class="`sd-fold-pair-${pairIndex}`" :cx="foldPlotX('original',x)" :cy="foldPlotY(value,'original')" r="6"/>
       <text v-for="([x,value],pointIndex) in pair.originalPoints" :key="`original-label-${pointIndex}`" class="sd-fold-point-label" :class="`sd-fold-pair-${pairIndex}`" :x="foldPlotX('original',x)+8" :y="foldPlotY(value,'original')-7">{{ pair.number }}</text>
       <rect class="sd-fold-point" :class="`sd-fold-pair-${pairIndex}`" :x="foldPlotX('folded',pair.foldedPoint[0])-6" :y="foldPlotY(pair.foldedPoint[1],'folded')-6" width="12" height="12"/>
       <text class="sd-fold-point-label" :class="`sd-fold-pair-${pairIndex}`" :x="foldPlotX('folded',pair.foldedPoint[0])+9" :y="foldPlotY(pair.foldedPoint[1],'folded')-7">{{ pair.number }}</text>
      </g>
     </svg>
    </div>
    <div class="sd-fold-legend"><span><i class="sd-fold-original-marker">●</i> {{ tx(d.evaluationChart.originalLegend) }}</span><span><i class="sd-fold-folded-marker">■</i> {{ tx(d.evaluationChart.foldedLegend) }}</span></div>
    <div class="sd-fold-mappings" role="list" :aria-label="tx(d.evaluationChart.mappingTitle)">
     <div v-for="(pair,pairIndex) in d.evaluationChart.pairs" :key="pair.number" class="sd-fold-map-item" :class="[`sd-fold-pair-${pairIndex}`,{'is-example':pairIndex===1}]" role="listitem"><span class="sd-fold-map-id">{{ pair.number }}</span><span>{{ tx(pair.mapping) }}</span></div>
    </div>
    <p class="sd-fold-example-callout">{{ tx(d.evaluationChart.mappingExample) }}</p>
    <p class="sd-fold-chart-note">{{ tx(d.evaluationChart.note) }}</p>
   </section>
   <section v-if="d.polynomialGraph" class="sd-compare-example" :aria-label="tx(d.polynomialGraph.title)">
    <h4>{{ tx(d.polynomialGraph.title) }}</h4>
    <p>{{ tx(d.polynomialGraph.intro) }}</p>
     <div class="sd-svg-scroll" :aria-label="tx(d.polynomialGraph.chartLabel)">
     <svg class="sd-compare-svg" viewBox="0 0 620 360" role="img" :aria-label="tx(d.polynomialGraph.alt)">
      <g class="sd-compare-grid">
       <template v-for="tick in d.polynomialGraph.ticksY" :key="`compare-y-${tick}`"><line x1="64" x2="560" :y1="comparePlotY(tick)" :y2="comparePlotY(tick)"/><text x="56" :y="comparePlotY(tick)+5" text-anchor="end">{{ tick }}</text></template>
       <template v-for="tick in d.polynomialGraph.ticksX" :key="`compare-x-${tick}`"><line :x1="comparePlotX(tick)" :x2="comparePlotX(tick)" y1="50" y2="280"/><text :x="comparePlotX(tick)" y="302" text-anchor="middle">{{ tick }}</text></template>
      </g>
      <path class="sd-axes" :d="`M64 ${comparePlotY(0)}H560 M${comparePlotX(0)} 50V280`"/>
      <text class="sd-compare-axis-label" x="316" y="326" text-anchor="middle">{{ tx(d.polynomialGraph.xAxis) }}</text>
      <text class="sd-compare-axis-label" x="68" y="30">{{ tx(d.polynomialGraph.yAxis) }}</text>
      <path class="sd-compare-curve-f" :d="comparePath(d.polynomialGraph.fPoints)"/>
      <path class="sd-compare-curve-g" :d="comparePath(d.polynomialGraph.gPoints)"/>
      <g class="sd-compare-equalities"><template v-for="(point,index) in d.polynomialGraph.equalities" :key="index"><circle :cx="comparePlotX(point.x)" :cy="comparePlotY(point.y)" r="6"/><text class="zk-math-label" :x="comparePlotX(point.x)+8" :y="comparePlotY(point.y)-9">{{ tx(point.label) }}</text></template></g>
      <g class="sd-compare-sample"><line :x1="comparePlotX(d.polynomialGraph.sample.x)" :x2="comparePlotX(d.polynomialGraph.sample.x)" :y1="comparePlotY(d.polynomialGraph.sample.f)" :y2="comparePlotY(d.polynomialGraph.sample.g)"/><circle :cx="comparePlotX(d.polynomialGraph.sample.x)" :cy="comparePlotY(d.polynomialGraph.sample.f)" r="4"/><circle :cx="comparePlotX(d.polynomialGraph.sample.x)" :cy="comparePlotY(d.polynomialGraph.sample.g)" r="4"/></g>
     </svg>
    </div>
    <div class="sd-legend"><span>━ {{ tx(d.polynomialGraph.fLabel) }}</span><span>━ {{ tx(d.polynomialGraph.gLabel) }}</span></div>
    <p class="sd-compare-note">{{ tx(d.polynomialGraph.note) }}</p>
   </section>
   <div v-if="d.bottom" class="sd-shared sd-outro" v-html="formatMathSubscripts(tx(d.bottom))"></div>
  </template>
  <template v-else-if="d.type === 'extractor'">
   <section class="sd-extractor-setup" role="group">
    <span class="sd-step-number">1</span>
    <div><strong>{{ tx(d.setup.title) }}</strong><p>{{ tx(d.setup.body) }}</p></div>
   </section>
   <div class="sd-extractor-graphs sd-svg-scroll" tabindex="0">
    <svg viewBox="0 0 820 205" role="img" :aria-label="tx(d.graphAlt)">
     <defs>
      <marker :id="`extractor-arrow-${id}`" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" /></marker>
     </defs>
     <g v-for="(graph, graphIndex) in d.graphs" :key="graphIndex" class="sd-extractor-graph">
      <line v-for="([a,b], edgeIndex) in graph.edges" :key="`edge-${graphIndex}-${edgeIndex}`" :x1="graph.nodes[a].x" :y1="graph.nodes[a].y" :x2="graph.nodes[b].x" :y2="graph.nodes[b].y" />
      <g v-for="(node, nodeIndex) in graph.nodes" :key="`node-${graphIndex}-${nodeIndex}`">
       <circle :cx="node.x" :cy="node.y" r="15" />
       <text :x="node.x" :y="node.y + 5" text-anchor="middle">{{ tx(node.label) }}</text>
      </g>
      <text class="sd-extractor-graph-title" :x="graph.nodes[0].x" y="184" text-anchor="middle">{{ tx(graph.title) }}</text>
     </g>
     <g class="sd-extractor-maps">
      <line x1="210" y1="96" x2="312" y2="96" :marker-end="`url(#extractor-arrow-${id})`" />
      <text class="zk-math-label" x="261" y="84" text-anchor="middle">f₀</text>
      <line x1="610" y1="96" x2="508" y2="96" :marker-end="`url(#extractor-arrow-${id})`" />
      <text class="zk-math-label" x="559" y="84" text-anchor="middle">f₁</text>
     </g>
    </svg>
   </div>
   <div class="sd-extractor-fork">↓ {{ tx(d.forkLabel) }}</div>
   <div class="sd-extractor-branches" :aria-label="tx(d.forkLabel)">
    <section v-for="(branch, index) in d.branches" :key="index" class="sd-extractor-branch" role="group">
     <strong>{{ tx(branch.title) }}</strong>
     <p>{{ tx(branch.body) }}</p>
     <div class="sd-extractor-answer">{{ tx(branch.answer) }}</div>
    </section>
   </div>
   <div class="sd-extractor-join" aria-hidden="true">↓</div>
   <section class="sd-extractor-result" role="group">
    <strong>{{ tx(d.result.title) }}</strong>
    <div class="sd-extractor-formula zk-math-label">{{ d.result.formula }}</div>
    <p>{{ tx(d.result.body) }}</p>
   </section>
  </template>
  <template v-else-if="d.type === 'qap-example'">
   <section class="sd-qap-example" :aria-label="tx(d.assignmentTitle)">
    <section class="sd-qap-card sd-qap-assignment">
     <strong>{{ tx(d.assignmentTitle) }}</strong>
     <code class="zk-math-label">{{ tx(d.assignment) }}</code>
     <p>{{ tx(d.assignmentNote) }}</p>
    </section>
    <div class="sd-qap-arrow" aria-hidden="true">↓</div>
    <section class="sd-qap-card">
     <strong>{{ tx(d.constraintTitle) }}</strong>
     <p>{{ tx(d.constraintIntro) }}</p>
     <div class="sd-table-wrap sd-qap-table-wrap">
      <table class="sd-table sd-qap-table">
       <thead><tr><th v-for="(header, index) in d.headers" :key="index" class="zk-math-label" scope="col">{{ tx(header) }}</th></tr></thead>
       <tbody><tr v-for="(row, index) in d.rows" :key="index"><th class="zk-math-label" scope="row">{{ tx(row.constraint) }}</th><td v-for="(value, cellIndex) in row.values" :key="cellIndex" class="zk-math-label">{{ tx(value) }}</td></tr></tbody>
      </table>
      <div class="sd-qap-mobile-constraints" role="list" :aria-label="tx(d.constraintTitle)">
       <article v-for="(row, index) in d.rows" :key="index" class="sd-qap-mobile-constraint" role="listitem">
        <strong class="zk-math-label">{{ tx(row.constraint) }}</strong>
        <dl><div v-for="(value, cellIndex) in row.values" :key="cellIndex"><dt>{{ tx(d.headers[cellIndex + 1]) }}</dt><dd class="zk-math-label">{{ tx(value) }}</dd></div></dl>
       </article>
      </div>
     </div>
    </section>
    <div class="sd-qap-arrow" aria-hidden="true">↓</div>
    <section class="sd-qap-card">
     <strong>{{ tx(d.interpolationTitle) }}</strong>
     <p>{{ tx(d.interpolationIntro) }}</p>
     <div class="sd-qap-polynomials"><div v-for="(polynomial, index) in d.polynomials" :key="index"><strong class="zk-math-label">{{ polynomial.name }}</strong><code class="zk-math-label">{{ polynomial.value }}</code></div></div>
    </section>
    <div class="sd-qap-arrow" aria-hidden="true">↓</div>
    <section class="sd-qap-card sd-qap-conclusion">
     <strong>{{ tx(d.checkTitle) }}</strong>
     <div class="sd-qap-equations"><code class="zk-math-label" v-html="formatMathSubscripts(d.residual)"></code><code class="zk-math-label" v-html="formatMathSubscripts(d.vanishing)"></code><code class="zk-math-label" v-html="formatMathSubscripts(d.quotient)"></code></div>
     <p v-html="formatMathSubscripts(tx(d.conclusion))"></p>
    </section>
   </section>
  </template>
  <template v-else-if="d.type === 'overview'">
   <section class="sd-overview-core" role="group">
    <strong>{{ tx(d.core.title) }}</strong><p>{{ tx(d.core.body) }}</p>
   </section>
   <div class="sd-overview-branches" :aria-label="tx(d.title)">
    <section v-for="(branch, index) in d.branches" :key="index" class="sd-overview-card" role="group">
     <strong>{{ tx(branch.title) }}</strong><p>{{ tx(branch.body) }}</p>
    </section>
   </div>
   <h4 class="sd-overview-heading">{{ tx(d.pipelineTitle) }}</h4>
   <div class="sd-flow sd-flow-vertical sd-overview-pipeline">
    <template v-for="(node, index) in d.pipeline" :key="index">
     <div class="sd-flow-item"><section class="sd-flow-node" role="group"><span class="sd-step-number">{{ index + 1 }}</span><div><strong>{{ tx(node.title) }}</strong><p>{{ tx(node.body) }}</p></div></section><div v-if="index < d.pipeline.length - 1" class="sd-arrow" aria-hidden="true">↓</div></div>
    </template>
   </div>
   <h4 class="sd-overview-heading">{{ tx(d.examplesTitle) }}</h4>
   <div class="sd-overview-examples">
    <section v-for="(example, index) in d.examples" :key="index" class="sd-overview-card" role="group">
     <strong>{{ tx(example.title) }}</strong><p>{{ tx(example.body) }}</p>
    </section>
   </div>
  </template>
  <template v-else-if="d.type === 'compare'">
   <div v-if="d.top" class="sd-shared sd-intro" v-html="formatMathSubscripts(tx(d.top))"></div>
   <div class="sd-panels">
    <section v-for="(node, index) in d.nodes" :key="index" class="sd-panel" role="group">
     <strong v-html="formatMathSubscripts(tx(node.title))"></strong><p v-if="node.body" v-html="formatMathSubscripts(tx(node.body))"></p><div v-if="node.formula" class="sd-formula" :class="{'zk-math-label': isMathOnly(tx(node.formula))}" v-html="formatMathSubscripts(node.formula)"></div>
    </section>
   </div>
   <div v-if="d.bottom" class="sd-shared sd-outro" v-html="formatMathSubscripts(tx(d.bottom))"></div>
  </template>
  <template v-else-if="d.type === 'method-lanes'">
   <div v-if="d.top" class="sd-shared sd-intro">{{ tx(d.top) }}</div>
   <div class="sd-method-flow" role="table" :aria-label="tx(d.title)">
    <div class="sd-method-head" role="row">
     <span role="columnheader">{{ tx(d.methodHeader) }}</span>
     <span v-for="(stage, index) in d.stages" :key="index" role="columnheader">{{ tx(stage) }}</span>
    </div>
    <div v-for="(lane, laneIndex) in d.lanes" :key="laneIndex" class="sd-method-lane" role="row">
     <strong class="sd-method-name" role="rowheader">{{ tx(lane.title) }}</strong>
     <div v-for="(cell, cellIndex) in lane.cells" :key="cellIndex" class="sd-method-step" role="cell">
      <span class="sd-method-stage-label">{{ tx(d.stages[cellIndex]) }}</span>
      <strong>{{ tx(cell.title) }}</strong>
      <p>{{ tx(cell.body) }}</p>
     </div>
    </div>
   </div>
  </template>
  <template v-else-if="d.type === 'matrix'">
   <div class="sd-role-table" role="table" :aria-label="tx(d.title)">
    <div class="sd-role-row sd-role-head" role="row"><span v-for="(header, index) in d.headers" :key="index" role="columnheader" v-html="formatMathSubscripts(tx(header))"></span></div>
    <div v-for="(row, rowIndex) in d.rows" :key="rowIndex" class="sd-role-row" role="row">
     <span v-for="(cell, cellIndex) in row" :key="cellIndex" :role="cellIndex === 0 ? 'rowheader' : 'cell'" v-html="formatMathSubscripts(tx(cell))"></span>
    </div>
   </div>
  </template>
  <!-- Keep notes in this shared location so each diagram displays its note only once. -->
  <p v-if="d.note" class="sd-note" v-html="formatMathSubscripts(tx(d.note))"></p>
 </figure>
</template>
<style scoped>
.study-diagram{--sd-ink:#172d48;--sd-muted:#405570;--sd-line:#91a7bf;--sd-paper:#f3f7fc;--sd-card:#fff;--sd-accent:#07685f;--sd-tint:#e2f3ee;--sd-second:#6a43a5;box-sizing:border-box;max-width:760px;margin:32px auto;padding:24px;border:1px solid var(--sd-line);border-radius:18px;background:var(--sd-paper);color:var(--sd-ink);scroll-margin-top:110px}
.study-diagram-qap{box-sizing:border-box;max-width:760px;margin:32px auto}
:global(.dark) .study-diagram{--sd-ink:#f1f6fc;--sd-muted:#d0deec;--sd-line:#6f849d;--sd-paper:#19283b;--sd-card:#22364d;--sd-accent:#99ebd8;--sd-tint:#163d39;--sd-second:#d8b8ff}
figcaption,caption{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;line-height:1.7;margin-bottom:20px;font-size:17px}.sd-number{font:700 16px/1.5 monospace;white-space:nowrap;color:var(--sd-accent)}.sd-lead{margin:0 0 18px!important;font-size:14px;white-space:pre-line;overflow-wrap:anywhere}.sd-note{margin:18px 0 0!important;color:var(--sd-muted);font-size:13px!important;line-height:1.85!important}.sd-step{display:flex;align-items:flex-start;gap:14px;background:var(--sd-card);padding:14px 16px;border:1px solid var(--sd-line);border-radius:10px}.sd-step p,.sd-panel p{margin:6px 0 0!important;font-size:14px;white-space:pre-line;line-height:1.7}.sd-step-number{color:var(--sd-accent);font:700 18px/1.5 monospace}.sd-arrow{font-size:24px;text-align:center;line-height:1.4;color:var(--sd-accent)}.sd-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.sd-panel{background:var(--sd-card);border:1px solid var(--sd-line);border-radius:10px;padding:18px 14px}.sd-panel:nth-child(even){background:var(--sd-tint)}.sd-panel strong{font-size:16px}.sd-formula{font-family:ui-monospace,monospace;font-size:13px;margin-top:12px;overflow-wrap:anywhere}.sd-shared{padding:12px 14px;text-align:center;border:1px dashed var(--sd-line);border-radius:10px;font-size:14px;white-space:pre-line}.sd-bottom{margin-top:16px}.sd-connector{text-align:center;font-size:26px;margin:10px}.sd-table-wrap{overflow-x:auto;border-radius:10px}.sd-table{display:table!important;width:100%;margin:0!important;font-size:16px;line-height:1.7;border-collapse:collapse}.sd-table th,.sd-table td{color:var(--sd-ink)!important;background:var(--sd-card)!important;border:1px solid var(--sd-line)!important;padding:10px!important;white-space:pre-line}caption{display:table-caption;text-align:left;caption-side:top;scroll-margin-top:110px}caption .sd-number{margin-right:12px}.sd-table thead th{background:var(--sd-tint)!important}.sd-table tbody th{font-weight:600}.sd-table tr{background:transparent!important}
.sd-svg-scroll{overflow-x:auto}svg{display:block;width:100%;min-width:520px;height:auto}.sd-step>div{min-width:0}.sd-step p,.sd-panel p,.sd-shared{overflow-wrap:anywhere}.sd-grid line{stroke:var(--sd-line);stroke-width:.5;opacity:.65}.sd-grid text,.sd-axis-label{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-axes{stroke:var(--sd-ink);fill:none;stroke-width:1.5}.sd-series-0{fill:var(--sd-accent)}.sd-series-1{fill:var(--sd-second)}.sd-legend{display:flex;flex-wrap:wrap;gap:12px;font-size:13px}.sd-legend span:first-child{color:var(--sd-accent)}.sd-legend span:nth-child(2){color:var(--sd-second)}details{margin-top:12px;font-size:13px}summary{cursor:pointer}details p{font-size:12px!important;overflow-wrap:anywhere}.sd-bar-scale{font-size:12px;color:var(--sd-muted);margin-bottom:16px}.sd-bar-row{margin-bottom:16px}.sd-bar-label{display:flex;justify-content:space-between;gap:12px;font-size:13px;margin-bottom:6px}.sd-track{height:16px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:4px;overflow:hidden}.sd-bar{height:100%;background:var(--sd-accent)}.sd-tree-edges{stroke:var(--sd-line);stroke-width:2;fill:none}.sd-tree-nodes{fill:var(--sd-card);stroke:var(--sd-accent)}.sd-tree-labels{fill:var(--sd-ink);font:14px system-ui,sans-serif}
.sd-poly-grid line{stroke:var(--sd-line);stroke-width:.6;opacity:.65}.sd-poly-grid text,.sd-poly-legend text,.sd-poly-crossing-label{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-poly-curve-a{stroke:var(--sd-accent);stroke-width:3;fill:none}.sd-poly-curve-b{stroke:var(--sd-second);stroke-width:3;fill:none}.sd-poly-crossings circle{fill:var(--sd-card);stroke:var(--sd-ink);stroke-width:2}.sd-poly-crossing-label{font-size:11px;font-weight:700}.sd-poly-legend line{stroke-width:3}
.sd-chart-grid line{stroke:var(--sd-line);stroke-width:.6;opacity:.65}.sd-chart-grid text,.sd-chart-axis-label{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-chart-series{fill:none}.sd-chart-series path{stroke-width:3;fill:none}.sd-chart-series-0{stroke:var(--sd-accent)}.sd-chart-series-0 circle{fill:var(--sd-accent)}.sd-chart-series-1{stroke:var(--sd-second)}.sd-chart-series-1 circle{fill:var(--sd-second)}
.sd-fold-example{margin-top:22px;padding:16px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:12px;--sd-fold-pair-0:#2368a0;--sd-fold-pair-1:#b44d13;--sd-fold-pair-2:#08765a;--sd-fold-pair-3:#91458b}.sd-fold-example h4{margin:0 0 8px;color:var(--sd-ink);font-size:16px}.sd-fold-example>p{margin:6px 0 12px;font-size:14px;line-height:1.7}.sd-fold-svg{min-width:760px}.sd-fold-chart-grid line{stroke:var(--sd-line);stroke-width:.6;opacity:.65}.sd-fold-chart-grid text,.sd-fold-axis-label{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-fold-panel-title{fill:var(--sd-ink);font:700 15px system-ui,sans-serif}.sd-fold-panel-y-label{fill:var(--sd-muted);font:12px system-ui,sans-serif}.sd-fold-point{stroke:var(--sd-card);stroke-width:1.5}.sd-fold-point-label{font:700 12px system-ui,sans-serif}.sd-fold-pair-0.sd-fold-point{fill:var(--sd-fold-pair-0)}.sd-fold-pair-1.sd-fold-point{fill:var(--sd-fold-pair-1)}.sd-fold-pair-2.sd-fold-point{fill:var(--sd-fold-pair-2)}.sd-fold-pair-3.sd-fold-point{fill:var(--sd-fold-pair-3)}.sd-fold-pair-0.sd-fold-point-label{fill:var(--sd-fold-pair-0)}.sd-fold-pair-1.sd-fold-point-label{fill:var(--sd-fold-pair-1)}.sd-fold-pair-2.sd-fold-point-label{fill:var(--sd-fold-pair-2)}.sd-fold-pair-3.sd-fold-point-label{fill:var(--sd-fold-pair-3)}.sd-fold-scale-summary{display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center;margin:10px 0 8px;padding:10px 12px;border-radius:8px;background:var(--sd-tint);font-size:14px}.sd-fold-scale-summary strong{color:var(--sd-accent)}.sd-fold-legend{display:flex;flex-wrap:wrap;gap:8px 18px;margin:6px 0 10px;color:var(--sd-muted);font-size:13px}.sd-fold-original-marker,.sd-fold-folded-marker{font-style:normal;color:var(--sd-ink);font-size:15px}.sd-fold-mappings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sd-fold-map-item{display:flex;align-items:center;gap:9px;min-width:0;padding:9px 10px;border:1px solid var(--sd-line);border-radius:8px;background:var(--sd-paper);font-size:14px;line-height:1.5}.sd-fold-map-id{display:inline-grid;flex:0 0 24px;width:24px;height:24px;place-items:center;border-radius:50%;color:#fff;font-weight:700}.sd-fold-map-item.sd-fold-pair-0 .sd-fold-map-id{background:var(--sd-fold-pair-0)}.sd-fold-map-item.sd-fold-pair-1 .sd-fold-map-id{background:var(--sd-fold-pair-1)}.sd-fold-map-item.sd-fold-pair-2 .sd-fold-map-id{background:var(--sd-fold-pair-2)}.sd-fold-map-item.sd-fold-pair-3 .sd-fold-map-id{background:var(--sd-fold-pair-3)}.sd-fold-map-item.is-example{border-width:2px;border-color:var(--sd-accent)}.sd-fold-example .sd-fold-example-callout{margin:12px 0 6px;padding:10px 12px;border-left:4px solid var(--sd-accent);background:var(--sd-tint)}.sd-fold-chart-note{color:var(--sd-muted)}:global(.dark) .sd-fold-example{--sd-fold-pair-0:#70b8ff;--sd-fold-pair-1:#ffad68;--sd-fold-pair-2:#62d4a4;--sd-fold-pair-3:#e6a0e2}:global(.dark) .sd-fold-map-id{color:#142235}
.sd-compare-example{margin-top:22px;padding:16px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:12px}.sd-compare-example h4{margin:0 0 8px;color:var(--sd-ink);font-size:16px}.sd-compare-example>p{margin:6px 0 12px;font-size:14px;line-height:1.7}.sd-compare-svg{min-width:580px}.sd-compare-grid line{stroke:var(--sd-line);stroke-width:.6;opacity:.65}.sd-compare-grid text,.sd-compare-axis-label,.sd-compare-equalities text{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-compare-curve-f,.sd-compare-curve-g{fill:none;stroke-width:3}.sd-compare-curve-f{stroke:var(--sd-accent)}.sd-compare-curve-g{stroke:var(--sd-second)}.sd-compare-equalities circle{fill:var(--sd-card);stroke:var(--sd-ink);stroke-width:2}.sd-compare-sample line{stroke:#c5413c;stroke-width:2.5;stroke-dasharray:5 4}.sd-compare-sample circle{fill:#c5413c;stroke:var(--sd-card);stroke-width:1}.sd-compare-note{color:var(--sd-muted)}
.sd-rs-svg{min-width:760px}.sd-rs-grid line{stroke:var(--sd-line);stroke-width:.6;opacity:.65}.sd-rs-grid text,.sd-rs-axis-label{fill:var(--sd-ink);font:13px system-ui,sans-serif}.sd-rs-title{fill:var(--sd-ink);font:700 15px system-ui,sans-serif}.sd-rs-axes,.sd-rs-divider{stroke:var(--sd-ink);stroke-width:1.3;fill:none}.sd-rs-divider{stroke:var(--sd-line);stroke-dasharray:4 5}.sd-rs-original circle,.sd-rs-known circle{fill:var(--sd-accent);stroke:var(--sd-accent);stroke-width:2}.sd-rs-received rect{fill:#c5413c;stroke:#c5413c}.sd-rs-recovered circle{fill:var(--sd-card);stroke:var(--sd-second);stroke-width:3}.sd-rs-error-guide{stroke:#c5413c;stroke-width:2;stroke-dasharray:5 4}.sd-rs-descriptions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:6px}.sd-rs-description{min-width:0;padding:14px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:10px}.sd-rs-description p{margin:6px 0 10px!important;font-size:14px;line-height:1.7}.sd-rs-legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:13px}.sd-rs-legend-original,.sd-rs-legend-known{color:var(--sd-accent)}.sd-rs-legend-received{color:#a62b27}.sd-rs-legend-recovered{color:var(--sd-second)}:global(.dark) .sd-rs-received rect,:global(.dark) .sd-rs-error-guide{fill:#ff918a;stroke:#ff918a}:global(.dark) .sd-rs-legend-received{color:#ffaaa5}
.sd-rs-scroll{max-width:520px;margin-inline:auto}
.sd-rs-svg,.sd-fold-svg,.sd-compare-svg{min-width:0}
.sd-fold-chart-frame{max-width:520px;margin-inline:auto}
.sd-compare-example .sd-svg-scroll{max-width:760px;margin-inline:auto}
.sd-rs-scroll .sd-rs-svg,.sd-fold-chart-frame .sd-fold-svg{min-width:0!important;max-width:456px}
.sd-extractor-graphs svg{max-width:960px}
.sd-flow{display:grid;align-items:stretch;gap:10px}.sd-flow-item{display:flex;gap:6px;align-items:center;min-width:0}.sd-flow-node{display:flex;gap:12px;align-items:flex-start;flex:1;min-width:0;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:10px;padding:16px 12px}.sd-flow-node>div{min-width:0}.sd-flow .sd-arrow{flex:0 0 24px}.sd-intro{margin-bottom:16px}.sd-outro{margin-top:16px}.sd-math-formula{overflow-x:auto}.sd-math-formula math{font-size:1.08em}.sd-extractor-setup,.sd-extractor-result{display:flex;gap:12px;align-items:flex-start;background:var(--sd-card);border:2px solid var(--sd-accent);border-radius:12px;padding:16px}.sd-extractor-setup>div{min-width:0}.sd-extractor-setup p,.sd-extractor-branch p,.sd-extractor-result p{margin:6px 0 0!important;font-size:14px;line-height:1.7;overflow-wrap:anywhere}.sd-extractor-graphs{margin:14px 0}.sd-extractor-graph line{stroke:var(--sd-line);stroke-width:2.5}.sd-extractor-graph circle{fill:var(--sd-card);stroke:var(--sd-accent);stroke-width:2}.sd-extractor-graph text{fill:var(--sd-ink);font:600 14px system-ui,sans-serif}.sd-extractor-graph .sd-extractor-graph-title{fill:var(--sd-accent);font-weight:700;font-size:16px}.sd-extractor-maps line{stroke:var(--sd-accent);stroke-width:2;fill:none}.sd-extractor-maps marker path{fill:var(--sd-accent)}.sd-extractor-maps text{fill:var(--sd-accent);font:700 15px ui-monospace,monospace}.sd-extractor-fork{text-align:center;padding:12px 8px;color:var(--sd-accent);font-weight:700}.sd-extractor-branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;position:relative}.sd-extractor-branch{position:relative;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:10px;padding:16px}.sd-extractor-branch:after{content:'↓';display:block;text-align:center;position:absolute;left:0;right:0;bottom:-29px;color:var(--sd-accent);font-size:22px;font-weight:700}.sd-extractor-answer{margin-top:12px;padding:10px;border-radius:8px;background:var(--sd-tint);font-size:14px;font-weight:650;overflow-wrap:anywhere}.sd-extractor-join{text-align:center;color:var(--sd-accent);font-size:22px;margin-top:26px}.sd-extractor-result{display:block;background:var(--sd-tint)}.sd-extractor-formula{margin-top:10px;font:700 18px/1.5 ui-monospace,monospace;text-align:center;overflow-wrap:anywhere}.sd-role-table{overflow-x:auto;border:1px solid var(--sd-line);border-radius:10px}.sd-role-row{display:grid;grid-auto-columns:minmax(100px,1fr);grid-auto-flow:column;min-width:max-content}.sd-role-row>span{padding:10px 12px;border-right:1px solid var(--sd-line);border-top:1px solid var(--sd-line);background:var(--sd-card);white-space:pre-line;overflow-wrap:anywhere}.sd-role-row>span:last-child{border-right:0}.sd-role-head>span{border-top:0;background:var(--sd-tint);font-weight:700}.sd-role-row:not(.sd-role-head):nth-child(odd)>span{background:var(--sd-tint)}
.sd-method-flow{display:grid;gap:12px}.sd-method-head,.sd-method-lane{display:grid;grid-template-columns:minmax(100px,.6fr) repeat(3,minmax(0,1fr));gap:22px;align-items:stretch}.sd-method-head{color:var(--sd-muted);font-size:13px;font-weight:700}.sd-method-head span{text-align:center;padding:0 8px}.sd-method-name{display:flex;align-items:center;justify-content:center;padding:12px;background:var(--sd-tint);border:1px solid var(--sd-line);border-radius:10px;text-align:center}.sd-method-step{position:relative;min-width:0;padding:14px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:10px}.sd-method-step:not(:last-child):after{content:'→';position:absolute;right:-21px;top:50%;transform:translateY(-50%);color:var(--sd-accent);font-size:21px;font-weight:700}.sd-method-step>strong{display:block;font-size:15px;line-height:1.5}.sd-method-step p{margin:6px 0 0!important;font-size:13px;line-height:1.65;overflow-wrap:anywhere}.sd-method-stage-label{display:none}
.sd-overview-core,.sd-overview-card{background:var(--sd-card);border:1px solid var(--sd-line);border-radius:12px;padding:16px}.sd-overview-core{max-width:760px;margin:0 auto;text-align:center;border-color:var(--sd-accent);border-width:2px}.sd-overview-core strong,.sd-overview-card strong{font-size:16px}.sd-overview-core p,.sd-overview-card p{margin:6px 0 0!important;font-size:14px;line-height:1.7}.sd-overview-branches,.sd-overview-examples{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}.sd-overview-branches:before{content:'↓';grid-column:1/-1;text-align:center;color:var(--sd-accent);font-size:22px;line-height:1}.sd-overview-card:nth-child(even){background:var(--sd-tint)}.sd-overview-heading{margin:22px 0 10px;font-size:16px;color:var(--sd-ink)}.sd-overview-pipeline .sd-flow-node{padding:12px 10px}.sd-overview-examples .sd-overview-card:first-child{border-color:var(--sd-accent)}
@media(max-width:700px){.sd-flow{grid-template-columns:1fr!important}.sd-flow-item{flex-direction:column}.sd-flow .sd-arrow{transform:rotate(90deg);font-size:20px}.sd-panels,.sd-extractor-branches,.sd-rs-descriptions,.sd-fold-mappings{grid-template-columns:1fr}.sd-extractor-branch:after{position:static;margin-bottom:-22px}.sd-extractor-join{margin-top:0}}
@media(max-width:700px){.sd-method-head{display:none}.sd-method-lane{grid-template-columns:1fr;gap:8px;padding:12px;background:var(--sd-tint);border-radius:12px}.sd-method-name{justify-content:flex-start;border:0;background:transparent;padding:2px 4px}.sd-method-step{padding:12px}.sd-method-stage-label{display:block;margin-bottom:4px;color:var(--sd-muted);font-size:12px;font-weight:700}.sd-method-step:not(:last-child):after{content:'↓';right:0;left:0;top:auto;bottom:-27px;transform:none;text-align:center}.sd-method-step:not(:last-child){margin-bottom:18px}.sd-overview-branches,.sd-overview-examples{grid-template-columns:1fr}.sd-overview-branches:before{grid-column:auto}.sd-overview-branches:before{content:'↓'}}
@media(max-width:520px){.study-diagram{padding:16px 12px}figcaption,caption{font-size:16px;gap:8px}.sd-step{padding:12px;gap:10px}.sd-table{min-width:440px}.sd-note{font-size:13px!important}}
@media print{.study-diagram{break-inside:avoid}.sd-table-wrap{overflow:visible}.sd-table{min-width:0}}
.sd-flow-vertical{grid-template-columns:minmax(0,1fr)}
.sd-flow-vertical .sd-flow-item{flex-direction:column;align-items:stretch}
.sd-flow-vertical .sd-arrow{transform:none}
.sd-flow-vertical .sd-formula{white-space:nowrap;overflow-x:auto;overflow-wrap:normal}
.sd-sequence{margin:20px 0}
.sd-sequence h4{margin:0 0 12px}
.sd-sequence-lanes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));text-align:center}
.sd-sequence .sd-sequence-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0 0;padding:0;list-style:none;background:linear-gradient(var(--sd-line),var(--sd-line)) 25%/1px 100% no-repeat,linear-gradient(var(--sd-line),var(--sd-line)) 75%/1px 100% no-repeat}
.sd-sequence-steps li{grid-column:1/-1;margin:0;padding:6px 8px;text-align:center;background:var(--sd-tint);border:1px solid var(--sd-line);border-radius:8px;overflow-wrap:anywhere}
.sd-sequence-steps .sd-sequence-p,.sd-sequence-steps .sd-sequence-v{grid-column:1;background:var(--sd-card)}
.sd-sequence-steps .sd-sequence-v{grid-column:2}
.sd-sequence-steps span{white-space:nowrap;color:var(--sd-accent);font-weight:700}
.sd-oracle-sequence-desktop{margin:12px 0 4px}
.sd-oracle-sequence-svg{display:block;width:100%;height:auto;color:var(--sd-ink);font:15px/1.4 var(--vp-font-family-base)}
.sd-oracle-participants rect{fill:var(--sd-tint);stroke:var(--sd-line);stroke-width:1.5}
.sd-oracle-participants text{fill:var(--sd-ink);font-size:15px;font-weight:700}
.sd-oracle-lifelines line{stroke:var(--sd-line);stroke-width:1.5;stroke-dasharray:5 6}
.sd-oracle-message,.sd-oracle-query,.sd-oracle-result{fill:none;stroke-width:2}
.sd-oracle-message{stroke:var(--sd-accent)}
.sd-oracle-query{stroke:var(--sd-accent);stroke-dasharray:5 4}
.sd-oracle-result{stroke:var(--sd-muted)}
.sd-oracle-sequence-svg marker path{fill:var(--sd-accent)}
.sd-oracle-sequence-svg marker .sd-oracle-result-head{fill:var(--sd-muted)}
.sd-oracle-event-label,.sd-oracle-decision-label{fill:var(--sd-ink);font-size:15px}
.sd-oracle-query-label{fill:var(--sd-ink);font-size:13px}
.sd-oracle-decision{fill:var(--sd-tint);stroke:var(--sd-accent);stroke-width:1.5}
.sd-oracle-decision-label{font-weight:700}
.sd-oracle-table rect{fill:var(--sd-card);stroke:var(--sd-accent);stroke-width:1.5}
.sd-oracle-table line{stroke:var(--sd-line);stroke-width:1}
.sd-oracle-table text{fill:var(--sd-ink);font-size:13px;font-weight:700}
.sd-oracle-sequence-mobile{display:none}
.sd-oracle-mobile-legend{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:12px 0;text-align:center;font-size:12px}
.sd-oracle-mobile-legend span{padding:7px 4px;border:1px solid var(--sd-line);border-radius:8px;background:var(--sd-tint)}
.sd-oracle-mobile-legend strong{display:inline-block;margin-right:4px;color:var(--sd-accent)}
.sd-oracle-mobile-events{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.sd-oracle-mobile-event{position:relative;padding:10px 12px 10px 42px;border:1px solid var(--sd-line);border-radius:10px;background:var(--sd-card)}
.sd-oracle-mobile-step{position:absolute;top:10px;left:10px;display:grid;width:24px;height:24px;place-items:center;border-radius:50%;background:var(--sd-tint);color:var(--sd-accent);font-weight:700}
.sd-oracle-mobile-route{display:flex;min-height:38px;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.sd-oracle-mobile-actor{display:inline-grid;min-width:32px;height:30px;place-items:center;border:1px solid var(--sd-line);border-radius:7px;background:var(--sd-tint);font-weight:700}
.sd-oracle-mobile-arrow{color:var(--sd-accent);font-size:20px;font-weight:700}
.sd-oracle-mobile-table{display:grid;grid-template-columns:repeat(3,12px);gap:2px;padding:5px 7px;border:1px solid var(--sd-accent);border-radius:5px;background:var(--sd-card)}
.sd-oracle-mobile-table strong{grid-column:1/-1;max-width:210px;overflow-wrap:anywhere;text-align:center;font-size:12px}
.sd-oracle-mobile-table i{width:12px;height:5px;border:1px solid var(--sd-line);border-radius:1px}
.sd-oracle-mobile-event p{margin:7px 0 0!important;text-align:center;font-size:14px;line-height:1.55}
.sd-oracle-mobile-decision{padding:7px 10px;border:1px solid var(--sd-accent);border-radius:8px;background:var(--sd-tint);font-size:14px;font-weight:700}
@media(max-width:700px){.sd-oracle-sequence-desktop{display:none}.sd-oracle-sequence-mobile{display:block}}
.sd-rs-distance{margin-top:18px;padding:16px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:12px}.sd-rs-distance>strong{display:block;margin-bottom:6px;font-size:16px}.sd-rs-distance>p{margin:0 0 12px!important;font-size:14px;line-height:1.65}.sd-rs-distance-table{min-width:640px}.sd-rs-distance-table th:first-child{min-width:180px}.sd-rs-distance-table th,.sd-rs-distance-table td{text-align:center}.sd-rs-distance-table tbody th{text-align:left}.sd-rs-distance-table small{display:block;color:var(--sd-muted);font-size:11px;line-height:1.35}.sd-rs-distance-equal{background:var(--sd-tint)!important}.sd-rs-distance-different{background:#fff0d9!important}.sd-rs-distance-compare strong{font-size:18px}.sd-rs-distance-result{margin:12px 0 0!important;padding:10px 12px;border-left:4px solid var(--sd-accent);background:var(--sd-tint);font-weight:600}:global(.dark) .sd-rs-distance-different{background:#503a22!important}
.sd-qap-example{display:grid;gap:0}.sd-qap-card{padding:15px 17px;background:var(--sd-card);border:1px solid var(--sd-line);border-radius:12px}.sd-qap-card>strong{display:block;font-size:16px}.sd-qap-card>p{margin:6px 0 0!important;font-size:14px;line-height:1.65}.sd-qap-assignment{border:2px solid var(--sd-accent)}.sd-qap-assignment code{display:block;margin-top:8px;font-size:16px;font-weight:700}.sd-qap-arrow{text-align:center;color:var(--sd-accent);font-size:22px;line-height:1.5}.sd-qap-table-wrap{margin-top:10px;overflow-x:auto}.sd-qap-table{min-width:620px}.sd-qap-table th,.sd-qap-table td{text-align:center;white-space:nowrap}.sd-qap-table tbody th{text-align:left}.sd-qap-polynomials{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}.sd-qap-polynomials>div{display:grid;gap:5px;justify-items:center;padding:10px;background:var(--sd-tint);border-radius:8px}.sd-qap-polynomials code{font-size:15px;font-weight:700}.sd-qap-equations{display:grid;gap:7px;margin-top:10px}.sd-qap-equations code{padding:8px 10px;background:var(--sd-tint);border-radius:7px;text-align:center;font-size:18px;overflow-wrap:anywhere}.sd-qap-conclusion{border-color:var(--sd-accent);border-width:2px}.sd-qap-conclusion>strong{font-size:18px}.sd-qap-conclusion>p{font-weight:650}:deep(.sd-qap-equations code sub){font-size:.72em;vertical-align:sub}@media(max-width:700px){.sd-qap-polynomials{grid-template-columns:1fr}.sd-qap-equations code{font-size:16px}}
.sd-qap-mobile-constraints{display:none}
.sd-qap-mobile-constraint{padding:12px;border:1px solid var(--sd-line);border-radius:9px;background:var(--sd-tint)}
.sd-qap-mobile-constraint>strong{display:block;margin-bottom:9px;line-height:1.55}
.sd-qap-mobile-constraint dl{display:grid;gap:6px;margin:0}
.sd-qap-mobile-constraint dl>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:8px;padding-top:6px;border-top:1px solid var(--sd-line)}
.sd-qap-mobile-constraint dt{color:var(--sd-muted);font-size:13px}
.sd-qap-mobile-constraint dd{margin:0;text-align:right;font-weight:600;overflow-wrap:anywhere}
.study-diagram-qap .sd-qap-table th[scope=row],.study-diagram-qap .sd-qap-table td,.study-diagram-qap .sd-qap-mobile-constraint>strong,.study-diagram-qap .sd-qap-mobile-constraint dd,.study-diagram-qap .sd-qap-polynomials>div>strong,.study-diagram-qap .sd-qap-polynomials code,.study-diagram-qap .sd-qap-equations code{font-family:"Cambria Math","STIX Two Math","Latin Modern Math",serif;font-style:italic}
@media(max-width:700px){.study-diagram-qap{padding:16px 12px}.sd-qap-table{display:none!important}.sd-qap-mobile-constraints{display:grid;gap:8px}.sd-qap-mobile-constraint dd{text-align:left}}
@media(max-width:700px){
 .sd-svg-scroll{overflow-x:hidden}
 .sd-svg-scroll>svg{min-width:0!important;max-width:100%;width:100%}
 .sd-fold-chart-frame{max-width:380px;margin:0 auto}
 .sd-fold-svg,.sd-rs-svg,.sd-compare-svg{min-width:0!important}
 .sd-grid text,.sd-axis-label,.sd-poly-grid text,.sd-poly-legend text,.sd-poly-crossing-label,.sd-chart-grid text,.sd-chart-axis-label,.sd-compare-grid text,.sd-compare-axis-label,.sd-compare-equalities text{font-size:22px}
 .sd-tree-labels{font-size:18px}
 .sd-fold-chart-grid text,.sd-fold-axis-label{font-size:16px}
 .sd-fold-panel-title,.sd-fold-point-label{font-size:16px}
 .sd-fold-panel-y-label{font-size:15px}
 .sd-rs-grid text,.sd-rs-axis-label{font-size:17px}
 .sd-rs-title{font-size:17px}
}
@media(min-width:768px){
 .sd-grid text,.sd-axis-label,.sd-poly-grid text,.sd-poly-legend text,.sd-poly-crossing-label,.sd-chart-grid text,.sd-chart-axis-label,.sd-compare-grid text,.sd-compare-axis-label,.sd-compare-equalities text{font-size:15px}
 .sd-extractor-graph text{font-size:18px}
 .sd-extractor-graph .sd-extractor-graph-title{font-size:20px}
 .sd-note,.sd-fold-legend,.sd-rs-legend{font-size:14px!important}
}
</style>
