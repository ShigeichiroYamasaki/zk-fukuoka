<script setup>
import { computed, ref } from 'vue';
import { basis, quadratic, difference, gridZeros } from './polynomialExamples.js';
const props = defineProps({ kind: String, number: String, en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
const showBasis = ref(false);
const interpolation = computed(() => props.kind === 'interpolation');
const cubic = x => x * x * x;
const quadraticPoints = [{ x: 0, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 5 }];
const cubicPoints = [{ x: -1, y: -1 }, { x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 8 }];
const xs = computed(() => interpolation.value ? [0, 1, 2] : [0, 1, 2, 3, 4, 5, 6]);
const xmin = computed(() => interpolation.value ? -0.4 : -0.3);
const xmax = computed(() => interpolation.value ? 2.4 : 6.3);
const ymax = computed(() => interpolation.value ? 9 : 17);
const px = x => 40 + (x - xmin.value) / (xmax.value - xmin.value) * 280;
const py = y => 258 - (y + 3) / (ymax.value + 3) * 220;
const path = fn => Array.from({ length: 181 }, (_, i) => {
 const x = xmin.value + (xmax.value - xmin.value) * i / 180;
 return `${i ? 'L' : 'M'}${px(x).toFixed(2)},${py(fn(x)).toFixed(2)}`;
}).join(' ');
const chartX = (x, min, max, left, width) => left + (x - min) / (max - min) * width;
const chartY = (y, min, max, top, height) => top + height - (y - min) / (max - min) * height;
const chartPath = (fn, xMin, xMax, yMin, yMax, left, top, width, height) => Array.from({ length: 121 }, (_, i) => {
 const x = xMin + (xMax - xMin) * i / 120;
 return `${i ? 'L' : 'M'}${chartX(x, xMin, xMax, left, width).toFixed(2)},${chartY(fn(x), yMin, yMax, top, height).toFixed(2)}`;
}).join(' ');
const value = x => interpolation.value ? quadratic(x) : difference(x);
const figureNumber = offset => {
 const fallback = interpolation.value ? 4 : 5;
 return String(Number(props.number || fallback) + offset);
};
</script>

<template>
 <figure v-if="interpolation" class="pv lagrange-compare" aria-labelledby="pv-interpolation">
  <figcaption id="pv-interpolation"><span>{{ tx('図', 'Figure') }} 03-{{ figureNumber(0) }}： </span>{{ tx('次数上限と補間点の数：2次は3点，3次は4点', 'Degree bound and interpolation points: 3 for quadratic, 4 for cubic') }}</figcaption>
  <p>{{ tx('次数の上限が分かっていれば，それより1つ多い相異なる点の値から多項式を一意に定められる．', 'When the degree bound is known, values at one more distinct point than the bound determine the polynomial uniquely.') }}</p>
  <div class="pv-scroll lagrange-scroll" :aria-label="tx('スマートフォンの画面幅に合わせた比較図', 'Comparison chart scaled to the screen width')">
   <svg class="lagrange-chart" viewBox="0 0 320 422" role="img" :aria-label="tx('上段は2次多項式を3点から，下段は3次多項式を4点から復元する例', 'Top: recover a quadratic from 3 points; bottom: recover a cubic from 4 points')">
   <rect class="chart-panel" x="10" y="8" width="300" height="198" rx="12"/>
   <rect class="chart-panel" x="10" y="216" width="300" height="198" rx="12"/>
   <text class="chart-title" x="160" y="30" text-anchor="middle">{{ tx('次数2以下：3点', 'Degree ≤ 2: 3 points') }}</text>
   <text class="chart-formula zk-math-label" x="160" y="50" text-anchor="middle">f(x) = x² + 1</text>
   <path class="mini-axis" :d="`M${chartX(0,-0.3,2.3,40,240)} 64V174 M40 ${chartY(0,0,6,64,110)}H280`"/>
   <path class="curve" :d="chartPath(quadratic,-0.3,2.3,0,6,40,64,240,110)"/>
   <g v-for="point in quadraticPoints" :key="point.x">
    <circle class="sample" :cx="chartX(point.x,-0.3,2.3,40,240)" :cy="chartY(point.y,0,6,64,110)" r="4.5"/>
    <text class="point-tick" :x="chartX(point.x,-0.3,2.3,40,240)" y="196" text-anchor="middle">{{ point.x }}</text>
   </g>
   <text class="chart-title" x="160" y="238" text-anchor="middle">{{ tx('次数3以下：4点', 'Degree ≤ 3: 4 points') }}</text>
   <text class="chart-formula zk-math-label" x="160" y="258" text-anchor="middle">g(x) = x³</text>
   <path class="mini-axis" :d="`M${chartX(0,-1.2,2.2,40,240)} 272V382 M40 ${chartY(0,-2,9,272,110)}H280`"/>
   <path class="curve" :d="chartPath(cubic,-1.2,2.2,-2,9,40,272,240,110)"/>
   <g v-for="point in cubicPoints" :key="point.x">
    <circle class="sample" :cx="chartX(point.x,-1.2,2.2,40,240)" :cy="chartY(point.y,-2,9,272,110)" r="4.5"/>
    <text class="point-tick" :x="chartX(point.x,-1.2,2.2,40,240)" y="405" text-anchor="middle">{{ point.x }}</text>
   </g>
   </svg>
  </div>
  <p class="note">{{ tx('左は f(x)=x²+1 の3点，右は g(x)=x³ の4点を示す．点の数は次数上限に対して必要な数であり，いずれも実数上の図である．有限体では点は離散的な値として扱う．', 'The left panel shows 3 points on f(x)=x²+1; the right shows 4 points on g(x)=x³. These counts are determined by the degree bounds. The curves are over the reals; finite-field points are discrete.') }}</p>
 </figure>
 <figure v-else class="pv" :aria-labelledby="`pv-${kind}`">
  <figcaption :id="`pv-${kind}`"><span>{{ tx('図', 'Figure') }} 03-{{ figureNumber(0) }}： </span>{{ interpolation ? tx('実数上の補間：3点から放物線を復元する', 'Interpolation over the reals: recover a parabola from three points') : tx('一変数：零点を引いたときだけ見逃す', 'One variable: a test misses the difference only at a root') }}</figcaption>
  <p v-if="interpolation"><i class="zk-math-label">f(x) = x² + 1</i>{{ tx('．指定した点は ', '. The prescribed points are ') }}<i class="zk-math-label">(0, 1)，(1, 2)，(2, 5)</i>{{ tx('．', '.') }}</p>
  <p v-else><i class="zk-math-label">h(x) = f(x) − g(x) = (x − 1)(x − 3)</i>{{ tx('．', '. ') }}<i class="zk-math-label">S = {0, 1, 2, 3, 4, 5, 6}</i>{{ tx(' から一様に選ぶ．', ' Sample uniformly.') }}</p>
  <label v-if="interpolation" class="pv-control"><input type="checkbox" v-model="showBasis"> {{ tx('重み付き基底 ℓ₀，2ℓ₁，5ℓ₂ を重ねる', 'Overlay weighted bases ℓ₀, 2ℓ₁, 5ℓ₂') }}</label>
  <div class="pv-scroll" :aria-label="tx('スマートフォンの画面幅に合わせたグラフ', 'Graph scaled to the screen width')">
   <svg viewBox="0 0 360 305" role="img" :aria-label="interpolation ? tx('放物線x二乗たす1が指定した3点を通る', 'The parabola x squared plus one passes through the three prescribed points') : tx('二次多項式の根は1と3．7個の候補点中2個で値が0になる', 'The quadratic has roots 1 and 3: two of seven candidate points give zero')">
    <g class="grid"><template v-for="y in (interpolation ? [-2,0,2,4,6,8] : [0,5,10,15])" :key="y"><line x1="40" x2="320" :y1="py(y)" :y2="py(y)"/><text x="32" :y="py(y)+5" text-anchor="end">{{ y }}</text></template></g>
    <path class="axis" :d="`M${px(0)} 28V258 M40 ${py(0)}H320`"/>
    <text class="zk-math-label" x="328" :y="py(0)+5">x</text><text class="zk-math-label" :x="px(0)-18" y="20">{{ interpolation ? 'f(x)' : 'h(x)' }}</text>
    <template v-if="interpolation && showBasis"><path v-for="(b,i) in basis" :key="i" :d="path(b)" :class="['basis', 'b'+i]"/></template>
    <path :d="path(value)" class="curve"/>
    <g v-for="x in xs" :key="x">
     <line :x1="px(x)" :x2="px(x)" :y1="py(0)" :y2="py(value(x))" class="guide"/>
     <circle :cx="px(x)" :cy="py(value(x))" r="6" :class="!interpolation && value(x)===0 ? 'root' : 'sample'"/>
     <text :x="px(x)" y="281" text-anchor="middle">{{ x }}</text>
     <text v-if="interpolation" class="zk-math-label" :x="px(x)+12" :y="py(value(x))-12">({{ x }}, {{ value(x) }})</text>
     <text v-else-if="value(x)===0" :x="px(x)" :y="py(0)-16" text-anchor="middle">0</text>
    </g>
   </svg>
  </div>
  <p v-if="interpolation && showBasis" class="legend zk-math-label">━━ f　<span class="c0">┄ ℓ₀</span>　<span class="c1">┄ 2ℓ₁</span>　<span class="c2">┄ 5ℓ₂</span></p>
   <p v-if="interpolation" class="note">{{ tx('曲線は実数上の例である．有限体でも同じ補間公式を使えるが，座標は離散的な元であり，滑らかな曲線では結ばない．', 'This continuous curve is over the reals. The same interpolation formula works over finite fields, but field elements are discrete and are not joined by a smooth curve.') }}</p>
   <p v-else class="note">{{ tx('見逃す確率は ', 'The miss probability is ') }}<i class="zk-math-label">2/7 = d/|S|</i>{{ tx('．それ以外の5点では違いを検出する．実数全体から選ぶのではなく，有限集合Sの7点から選ぶ例である．', '. The other five points detect a difference. Sampling is from the seven-point finite set S, not from all real numbers.') }}</p>
 </figure>
 <figure v-if="!interpolation" class="pv" aria-labelledby="pv-grid">
  <figcaption id="pv-grid"><span>{{ tx('図', 'Figure') }} 03-{{ figureNumber(1) }}： </span>{{ tx('二変数：49個の候補点のうち，零点は13個', 'Two variables: 13 zeros among 49 candidate points') }}</figcaption>
  <p>{{ tx('F₇ 上で ', 'Over F₇, ') }}<i class="zk-math-label">h(X, Y) = (X − 1)(Y − 3)</i>{{ tx('．全次数は2．', ' has total degree 2. ') }}<i class="zk-math-label">S = F₇</i>{{ tx(' として，XとYを独立かつ一様に選ぶ．', ' Choose X and Y independently and uniformly from S.') }}</p>
  <svg class="gridplot" viewBox="0 0 400 340" role="img" :aria-label="tx('7行7列の点．Xが1の列とYが3の行にある13点が零点', 'A seven by seven grid: the column X = 1 and row Y = 3 contain 13 zeros')">
   <template v-for="y in 7" :key="y"><template v-for="x in 7" :key="x"><circle :cx="70+(x-1)*40" :cy="275-(y-1)*40" r="11" :class="gridZeros(x-1,y-1) ? 'root' : 'sample'"/><text v-if="gridZeros(x-1,y-1)" :x="70+(x-1)*40" :y="280-(y-1)*40" text-anchor="middle" class="zero">0</text></template></template>
   <template v-for="t in 7" :key="t"><text :x="70+(t-1)*40" y="305" text-anchor="middle">{{ t-1 }}</text><text x="42" :y="280-(t-1)*40" text-anchor="end">{{ t-1 }}</text></template><text x="345" y="305">X</text><text x="33" y="18">Y</text>
  </svg>
  <p class="note">{{ tx('「0」と書いた点が見逃す点：7 + 7 − 1 = 13個．実際の確率13/49は，上界2/7 = 14/49以下になる．二変数では「根は2個」とは言えない．補題が抑えるのは，S × S全体での零点の割合である．', 'Points marked 0 are misses: 7 + 7 − 1 = 13. The actual probability 13/49 is below the bound 2/7 = 14/49. With two variables there can be more than two zeros: the lemma bounds the fraction of zeros in S × S.') }}</p>
 </figure>
</template>

<style scoped>
.pv{max-width:480px;margin:28px auto;padding:20px;border:1px solid var(--vp-c-divider);border-radius:16px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1)}
.pv.lagrange-compare{max-width:400px}
caption{text-align:left;font-weight:700;line-height:1.7;padding:12px 0;caption-side:top}figcaption{font-weight:700;font-size:1.1rem}.pv p{font-size:.95rem;line-height:1.8}.pv-scroll{overflow-x:hidden}.pv-scroll svg{display:block;width:100%;min-width:0;max-width:100%;height:auto}.pv svg text{fill:var(--vp-c-text-1);font-size:14px}.grid line{stroke:var(--vp-c-divider)}.axis{stroke:var(--vp-c-text-2);fill:none}.curve{stroke:var(--vp-c-brand-1);stroke-width:3;fill:none}.guide{stroke:var(--vp-c-text-3);stroke-dasharray:3 4}.sample{fill:var(--vp-c-brand-1)}.root{fill:#b94b08;stroke:var(--vp-c-text-1);stroke-width:1}.pv .zero{fill:white;font-size:13px}.basis{fill:none;stroke-width:2;stroke-dasharray:6 4}.b0{stroke:#a64dbe}.b1{stroke:#b94b08}.b2{stroke:#008577}.c0{color:#a64dbe}.c1{color:#b94b08}.c2{color:#008577}.pv-control{display:flex;align-items:center;gap:8px;cursor:pointer}.pv-control input{width:18px;height:18px}.note{border-top:1px solid var(--vp-c-divider);padding-top:12px}.gridplot{display:block;max-width:400px;width:100%;margin:auto}.pv table{font-size:.9rem}.dark .b0{stroke:#d995ef}.dark .b1{stroke:#ffab70}.dark .b2{stroke:#58cebf}.dark .c0{color:#d995ef}.dark .c1{color:#ffab70}.dark .c2{color:#58cebf}@media(max-width:640px){.pv{padding:14px}}
.lagrange-chart{display:block;width:100%;height:auto}.chart-panel{fill:var(--vp-c-bg);stroke:var(--vp-c-divider)}.mini-axis{stroke:var(--vp-c-text-3);fill:none;stroke-width:1}.chart-title{font-size:15px!important;font-weight:700}.chart-formula{font-size:14px!important}.point-tick{font-size:12px!important}
@media(max-width:640px){.pv svg text{font-size:16px}.pv .zero{font-size:14px}.chart-title{font-size:16px!important}.chart-formula{font-size:15px!important}.point-tick{font-size:15px!important}}
figcaption span{font-size:16px}
</style>
