<script setup>
import { computed } from 'vue';

const props = defineProps({
  stage: { type: String, required: true },
  number: { type: String, required: true },
  en: Boolean
});

const stages = {
  motivation: {
    n: 5,
    title: ['算術化した条件を評価表で読む', 'Read arithmetized conditions as evaluation tables'],
    lead: ['第4回で計算を多項式制約に翻訳した．ここでは，許された多項式から作られる表と，一部の値を変えた表を，同じ評価点上で比べる．', 'Session 4 translated computations into polynomial constraints. Here we compare a table produced by an allowed polynomial with one whose value has been changed, using the same evaluation points.'],
    xAxis: ['評価点 x ∈ F₇', 'Evaluation point x ∈ F₇'],
    note: ['点は有限体 F₇ の値を示す．有限体では連続曲線を描かず，評価点ごとの値だけを比べる．', 'Points show values in F₇. Over a finite field we compare values at evaluation points; there is no continuous curve.'],
    panels: [
      {
        title: ['低次数多項式が作る表', 'Table produced by a low-degree polynomial'],
        description: ['f(X)=X+1 を x=0,1,2,3,4 で評価すると，(1,2,3,4,5) になる．次数が2未満の多項式から作られた，許された表の例である．', 'Evaluating f(X)=X+1 at x=0,1,2,3,4 gives (1,2,3,4,5), an example of a valid table from a polynomial of degree less than 2.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['f(X)=X+1 の評価値', 'Evaluations of f(X)=X+1'], points: [[0,1],[1,2],[2,3],[3,4],[4,5]] }
        ]
      },
      {
        title: ['一か所を変えた受信表', 'Received table with one changed value'],
        description: ['x=2 の値を3から6に変えた表 r=(1,2,6,4,5) を重ねた．この値列は f の評価表ではない．後の最小距離の議論で，近い許容表が一つに定まる理由を示す．', 'Overlay r=(1,2,6,4,5), formed by changing the value at x=2 from 3 to 6. This vector is not the evaluation table of f. The minimum-distance section will explain why a nearby valid table can be unique.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['元の評価値', 'Original evaluations'], points: [[0,1],[1,2],[2,3],[3,4],[4,5]] },
          { kind: 'received', marker: 'square', label: ['変更後の受信値', 'Received values after the change'], points: [[0,1],[1,2],[2,6],[3,4],[4,5]] }
        ]
      }
    ]
  },
  encoding: {
    n: 5,
    title: ['多項式からReed–Solomon符号語へ', 'From a polynomial to a Reed–Solomon codeword'],
    lead: ['次数を制限した多項式を決め，固定した評価点で順に値を計算する．その並びが符号語であり，評価点と値の組がグラフ上の点になる．', 'Fix a degree bound, then evaluate the polynomial at an ordered set of points. The resulting sequence is a codeword, and each evaluation becomes a plotted point.'],
    xAxis: ['評価点 x ∈ F₇', 'Evaluation point x ∈ F₇'],
    note: ['どちらも次数3未満の多項式であり，F₇上の同じ評価点集合 D={0,1,2,3,4} で符号化した．点を線で結ばず，順序どおりに読むと符号語になる．', 'Both polynomials have degree less than 3 and are encoded on the same evaluation set D={0,1,2,3,4} over F₇. The points are not joined; read their values in order to obtain each codeword.'],
    panels: [
      {
        title: ['f(X)=X²+1 の評価', 'Evaluate f(X)=X²+1'],
        description: ['評価値は (1,2,5,3,3)．この順序付きの値列が f に対応する符号語である．', 'The evaluations are (1,2,5,3,3). This ordered sequence is the codeword for f.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['f の評価値', 'Evaluations of f'], points: [[0,1],[1,2],[2,5],[3,3],[4,3]] }
        ]
      },
      {
        title: ['g(X)=2X+1 の評価', 'Evaluate g(X)=2X+1'],
        description: ['評価値は (1,3,5,0,2)．異なる多項式は異なる符号語になり，次の図ではその違いを距離で測る．', 'The evaluations are (1,3,5,0,2). A different polynomial gives a different codeword; the next figure measures their separation.'],
        series: [
          { kind: 'candidate', marker: 'ring', label: ['g の評価値', 'Evaluations of g'], points: [[0,1],[1,3],[2,5],[3,0],[4,2]] }
        ]
      }
    ]
  },
  models: {
    n: 5,
    title: ['確率的な通信路と最悪ケースの誤り', 'Probabilistic channel errors and worst-case errors'],
    lead: ['横軸を同じ評価点にそろえ，正しい符号語と二つの受信例を示す．違いは誤りの見た目ではなく，どのような仮定で保証を述べるかにある．', 'The horizontal axis uses the same evaluation points for a codeword and two received examples. The distinction is not how errors look, but which assumptions support the guarantee.'],
    xAxis: ['評価点 x ∈ F₇', 'Evaluation point x ∈ F₇'],
    note: ['図の受信値はそれぞれ誤り例を一つ描いたものにすぎない．Shannonの議論は指定した通信路の確率法則に基づき，Hammingの距離保証は確率を置かず許容範囲内のすべての誤り位置・値を扱う．', 'Each received sequence is only one illustrative error pattern. Shannon’s analysis uses the probability law of a specified channel; Hamming-distance guarantees make no probability assumption and cover every error location and value within the allowed radius.'],
    panels: [
      {
        title: ['Shannon的モデル：通信路の一例', 'Shannon model: one channel outcome'],
        description: ['基準の符号語 (1,2,3,4,5) と，通信路の一回の利用で得た例 (1,5,3,4,0) を示す．容量はこのような結果の確率法則から定まる．', 'Compare the codeword (1,2,3,4,5) with one possible channel output (1,5,3,4,0). Capacity is defined from the channel’s probability law over such outcomes.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['送信した符号語', 'Transmitted codeword'], points: [[0,1],[1,2],[2,3],[3,4],[4,5]] },
          { kind: 'received', marker: 'square', label: ['受信例', 'Example received word'], points: [[0,1],[1,5],[2,3],[3,4],[4,0]] }
        ]
      },
      {
        title: ['Hamming的モデル：選ばれた誤り', 'Hamming model: an adversarial error pattern'],
        description: ['同じ符号語に対し，位置と値を選んで変更した例 (6,2,3,1,5) を示す．最悪ケースの保証では，確率平均ではなく距離の上限内にある全パターンを考える．', 'For the same codeword, show a deliberately chosen change (6,2,3,1,5). Worst-case guarantees consider every pattern within a distance bound, not an average over random errors.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['送信した符号語', 'Transmitted codeword'], points: [[0,1],[1,2],[2,3],[3,4],[4,5]] },
          { kind: 'received', marker: 'square', label: ['選ばれた誤りの例', 'Chosen error example'], points: [[0,6],[1,2],[2,3],[3,1],[4,5]] }
        ]
      }
    ]
  },
  list: {
    n: 5,
    title: ['一意に決まらない受信語と候補リスト', 'A received word with multiple nearby candidates'],
    lead: ['一意復号半径の外側では，受信語に近い符号語が複数あることがある．リスト復号は，一つに決め打ちせず条件を満たす候補を列挙する．', 'Outside the unique-decoding radius, more than one codeword may be near the received word. List decoding enumerates qualifying candidates instead of forcing a single answer.'],
    xAxis: ['評価点 x ∈ F₇', 'Evaluation point x ∈ F₇'],
    note: ['F₇で次数2未満，D={0,1,2,3,4} とする．二つの候補は距離4，受信語は各候補から距離2である．一意復号半径1を超えるが，Johnson半径 5−√5 より小さい．', 'Use degree less than 2 over F₇ on D={0,1,2,3,4}. The candidates are distance 4 apart, and the received word is distance 2 from each. This exceeds the unique-decoding radius 1 but is below the Johnson radius 5−√5.'],
    panels: [
      {
        title: ['二つの異なる符号語', 'Two distinct codewords'],
        description: ['f(X)=1 と g(X)=2X+1 の評価表は，x=0 以外の4点で異なる．最小距離は4である．', 'The evaluation tables for f(X)=1 and g(X)=2X+1 differ at four points other than x=0. Their distance is 4.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['f の評価値', 'Evaluations of f'], points: [[0,1],[1,1],[2,1],[3,1],[4,1]] },
          { kind: 'candidate', marker: 'ring', label: ['g の評価値', 'Evaluations of g'], points: [[0,1],[1,3],[2,5],[3,0],[4,2]] }
        ]
      },
      {
        title: ['同じ受信語に近い二つの候補', 'Two candidates near the same received word'],
        description: ['r=(1,3,5,1,1) は両方の符号語と2か所ずつ異なる．半径2の候補リストには，f と g の両方が入る．', 'The word r=(1,3,5,1,1) differs from each codeword in two positions. Both f and g belong to its radius-2 list.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['候補 f', 'Candidate f'], points: [[0,1],[1,1],[2,1],[3,1],[4,1]] },
          { kind: 'candidate', marker: 'ring', label: ['候補 g', 'Candidate g'], points: [[0,1],[1,3],[2,5],[3,0],[4,2]] },
          { kind: 'received', marker: 'square', label: ['受信語 r', 'Received word r'], points: [[0,1],[1,3],[2,5],[3,1],[4,1]] }
        ]
      }
    ]
  },
  exercise: {
    n: 7,
    title: ['二つの誤りを含む評価表を復元する', 'Recover an evaluation table with two errors'],
    lead: ['演習の有限体の例で，正しい符号語，受信語，復号後の再評価値を並べる．誤りは評価点 x=1 と x=4 にある．', 'For the exercise over a finite field, compare the codeword, received word, and evaluations after decoding. Errors occur at x=1 and x=4.'],
    xAxis: ['評価点 x ∈ F₇', 'Evaluation point x ∈ F₇'],
    note: ['f(X)=1+2X+X² を F₇ 上の全点で評価した．赤い四角が異なる2点を示す．Berlekamp–Welch法では誤り位置を表す多項式を求め，商から f を復元して再評価する．', 'Evaluate f(X)=1+2X+X² at all points of F₇. Red squares mark the two changed symbols. Berlekamp–Welch finds a polynomial locating the errors, recovers f by division, and re-evaluates it.'],
    panels: [
      {
        title: ['符号語と誤りを含む受信語', 'Codeword and corrupted received word'],
        description: ['正しい値は (1,4,2,2,4,1,0)，受信値は (1,5,2,2,6,1,0) である．距離は2．', 'The correct values are (1,4,2,2,4,1,0), while the received values are (1,5,2,2,6,1,0). Their distance is 2.'],
        series: [
          { kind: 'codeword', marker: 'circle', label: ['正しい符号語', 'Correct codeword'], points: [[0,1],[1,4],[2,2],[3,2],[4,4],[5,1],[6,0]] },
          { kind: 'received', marker: 'square', label: ['受信語', 'Received word'], points: [[0,1],[1,5],[2,2],[3,2],[4,6],[5,1],[6,0]] }
        ]
      },
      {
        title: ['復号後の多項式を再評価', 'Re-evaluate the recovered polynomial'],
        description: ['復元した f(X)=1+2X+X² の評価値が元の符号語に戻る．再評価して受信語と異なる位置が2か所であることも確かめる．', 'Re-evaluating the recovered f(X)=1+2X+X² returns the original codeword. Comparing again confirms two differences from the received word.'],
        series: [
          { kind: 'received', marker: 'square', label: ['受信語', 'Received word'], points: [[0,1],[1,5],[2,2],[3,2],[4,6],[5,1],[6,0]] },
          { kind: 'recovered', marker: 'ring', label: ['復号後の評価値', 'Evaluations after decoding'], points: [[0,1],[1,4],[2,2],[3,2],[4,4],[5,1],[6,0]] }
        ]
      }
    ]
  }
};

const figure = computed(() => stages[props.stage]);
const tx = value => Array.isArray(value) ? value[props.en ? 1 : 0] : value;
const panelLeft = index => 20 + index * 370;
const plotLeft = index => panelLeft(index) + 36;
const plotRight = index => panelLeft(index) + 342;
const pointX = (index, x, seriesIndex, seriesCount) =>
  plotLeft(index) + x / (figure.value.n - 1) * (plotRight(index) - plotLeft(index)) + (seriesIndex - (seriesCount - 1) / 2) * 5;
const pointY = y => 270 - y / 6 * 200;
const mobilePointX = (x, seriesIndex, seriesCount) =>
  48 + x / (figure.value.n - 1) * 312 + (seriesIndex - (seriesCount - 1) / 2) * 6;
const mobilePointY = y => 228 - y / 6 * 180;
const xTicks = computed(() => Array.from({ length: figure.value.n }, (_, index) => index));
</script>

<template>
  <figure class="session05-figure" :id="'figure-' + number" :aria-labelledby="'caption-' + number">
    <figcaption :id="'caption-' + number">
      <span class="s05-number">{{ en ? 'Figure' : '図' }} {{ number }}</span>
      <strong>{{ tx(figure.title) }}</strong>
    </figcaption>
    <p class="s05-lead">{{ tx(figure.lead) }}</p>
    <div class="s05-graph-scroll" :aria-label="en ? 'Finite-field evaluation-point graphs' : '有限体の評価点グラフ'">
      <svg viewBox="0 0 760 320" role="img" :aria-label="tx(figure.title) + ' — ' + tx(figure.xAxis)">
        <g v-for="(panel, panelIndex) in figure.panels" :key="panel.title[0]">
          <text class="s05-panel-title" :x="panelLeft(panelIndex) + 180" y="26" text-anchor="middle">{{ tx(panel.title) }}</text>
          <g class="s05-grid">
            <template v-for="tick in [0,1,2,3,4,5,6]" :key="'y-' + panelIndex + '-' + tick">
              <line :x1="plotLeft(panelIndex)" :x2="plotRight(panelIndex)" :y1="pointY(tick)" :y2="pointY(tick)" />
              <text :x="plotLeft(panelIndex) - 9" :y="pointY(tick) + 4" text-anchor="end">{{ tick }}</text>
            </template>
            <template v-for="tick in xTicks" :key="'x-' + panelIndex + '-' + tick">
              <line :x1="pointX(panelIndex, tick, 0, 1)" :x2="pointX(panelIndex, tick, 0, 1)" y1="70" y2="270" />
              <text :x="pointX(panelIndex, tick, 0, 1)" y="291" text-anchor="middle">{{ tick }}</text>
            </template>
          </g>
          <path class="s05-axes" :d="'M' + plotLeft(panelIndex) + ' 70V270H' + plotRight(panelIndex)" />
          <text class="s05-y-label zk-math-label" :x="plotLeft(panelIndex) - 1" y="58" text-anchor="start">f(x)</text>
          <text class="s05-x-label" :x="(plotLeft(panelIndex) + plotRight(panelIndex)) / 2" y="314" text-anchor="middle">{{ tx(figure.xAxis) }}</text>
          <g v-for="(series, seriesIndex) in panel.series" :key="series.label[0]" :class="'s05-series s05-' + series.kind">
            <template v-for="([x, y], pointIndex) in series.points" :key="pointIndex">
              <circle v-if="series.marker === 'circle' || series.marker === 'ring'" :cx="pointX(panelIndex, x, seriesIndex, panel.series.length)" :cy="pointY(y)" :r="series.marker === 'ring' ? 7 : 5.5" />
              <rect v-else :x="pointX(panelIndex, x, seriesIndex, panel.series.length) - 5" :y="pointY(y) - 5" width="10" height="10" />
            </template>
          </g>
        </g>
        <line class="s05-divider" x1="390" x2="390" y1="38" y2="305" />
      </svg>
    </div>
    <div class="s05-panels">
      <section v-for="(panel, panelIndex) in figure.panels" :key="panel.title[0]">
        <strong>{{ tx(panel.title) }}</strong>
        <svg class="s05-mobile-plot" viewBox="0 0 380 290" role="img" :aria-label="tx(panel.title) + ' — ' + tx(figure.xAxis)">
          <g class="s05-grid">
            <template v-for="tick in [0,1,2,3,4,5,6]" :key="'mobile-y-' + tick">
              <line x1="48" x2="360" :y1="mobilePointY(tick)" :y2="mobilePointY(tick)" />
              <text x="39" :y="mobilePointY(tick) + 5" text-anchor="end">{{ tick }}</text>
            </template>
            <template v-for="tick in xTicks" :key="'mobile-x-' + tick">
              <line :x1="mobilePointX(tick, 0, 1)" :x2="mobilePointX(tick, 0, 1)" y1="48" y2="228" />
              <text :x="mobilePointX(tick, 0, 1)" y="250" text-anchor="middle">{{ tick }}</text>
            </template>
          </g>
          <path class="s05-axes" d="M48 48V228H360" />
          <text class="s05-y-label zk-math-label" x="49" y="39">f(x)</text>
          <text class="s05-x-label" x="204" y="279" text-anchor="middle">{{ tx(figure.xAxis) }}</text>
          <g v-for="(series, seriesIndex) in panel.series" :key="series.label[0]" :class="'s05-series s05-' + series.kind">
            <template v-for="([x, y], pointIndex) in series.points" :key="pointIndex">
              <circle v-if="series.marker === 'circle' || series.marker === 'ring'" :cx="mobilePointX(x, seriesIndex, panel.series.length)" :cy="mobilePointY(y)" :r="series.marker === 'ring' ? 7 : 5.5" />
              <rect v-else :x="mobilePointX(x, seriesIndex, panel.series.length) - 5" :y="mobilePointY(y) - 5" width="10" height="10" />
            </template>
          </g>
        </svg>
        <p>{{ tx(panel.description) }}</p>
        <div class="s05-legend">
          <span v-for="series in panel.series" :key="series.label[0]" :class="'s05-key s05-key-' + series.kind">
            <i :class="'s05-marker s05-marker-' + series.marker"></i>{{ tx(series.label) }}
          </span>
        </div>
        <details>
          <summary>{{ en ? 'Evaluation points and values' : '評価点と値を確認する' }}</summary>
          <p v-for="series in panel.series" :key="series.label[0]">
            {{ tx(series.label) }}: <span class="zk-math-label">{{ series.points.map(point => '(' + point[0] + ', ' + point[1] + ')').join('， ') }}</span>
          </p>
        </details>
      </section>
    </div>
    <p class="s05-note">{{ tx(figure.note) }} {{ en ? 'Overlapping markers are offset slightly horizontally for visibility.' : '同じ評価点で重なる記号は，見分けやすいよう横に少しずらしている．' }}</p>
  </figure>
</template>

<style scoped>
.session05-figure{margin:30px 0;padding:22px;border:1px solid var(--vp-c-divider);border-radius:14px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);scroll-margin-top:100px}
figcaption{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;margin-bottom:14px;line-height:1.7;font-size:17px}
.s05-number{font:700 16px/1.5 ui-monospace,monospace;color:var(--vp-c-brand-1);white-space:nowrap}
.s05-lead,.s05-note{line-height:1.8;font-size:14px}
.s05-graph-scroll{max-width:100%;overflow:hidden}
.s05-graph-scroll>svg{display:block;width:100%;max-width:760px;height:auto;margin-inline:auto}
.s05-mobile-plot{display:none;width:100%;height:auto;margin:10px 0}
.s05-grid line{stroke:var(--vp-c-divider);stroke-width:1}
.s05-grid text,.s05-x-label,.s05-y-label{fill:var(--vp-c-text-2);font:16px system-ui,sans-serif}
.s05-panel-title{fill:var(--vp-c-text-1);font:700 17px system-ui,sans-serif}
.s05-axes,.s05-divider{stroke:var(--vp-c-text-2);stroke-width:1.2;fill:none}
.s05-mobile-plot .s05-axes{stroke:var(--vp-c-text-2);stroke-width:1.2;fill:none}
.s05-divider{stroke:var(--vp-c-divider);stroke-dasharray:4 5}
.s05-series circle{stroke-width:2.2}
.s05-codeword circle{fill:var(--vp-c-brand-1);stroke:var(--vp-c-brand-1)}
.s05-candidate circle{fill:var(--vp-c-bg-soft);stroke:#8756b3}
.s05-received rect{fill:#c53e3e;stroke:#c53e3e}
.s05-recovered circle{fill:var(--vp-c-bg-soft);stroke:#7650a7;stroke-width:3}
.s05-panels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:8px}
.s05-panels section{min-width:0;padding:14px;border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg)}
.s05-panels strong{font-size:15px}
.s05-panels p{font-size:14px;line-height:1.75}
.s05-legend{display:flex;flex-wrap:wrap;gap:8px 14px;margin:8px 0;font-size:13px}
.s05-key{display:inline-flex;align-items:center;gap:6px}
.s05-key-codeword{color:var(--vp-c-brand-1)}.s05-key-candidate,.s05-key-recovered{color:#7650a7}.s05-key-received{color:#b73535}
.s05-marker{display:inline-block;width:10px;height:10px;border:2px solid currentColor}
.s05-marker-circle{border-radius:50%;background:currentColor}
.s05-marker-ring{border-radius:50%}
.s05-marker-square{background:currentColor}
.s05-panels details{font-size:13px}
.s05-panels details p{overflow-wrap:anywhere;font-family:ui-monospace,monospace;font-size:12px}
.s05-note{padding-top:10px;border-top:1px solid var(--vp-c-divider)}
@media(max-width:700px){.s05-panels{grid-template-columns:1fr}.session05-figure{padding:16px 12px}.s05-graph-scroll{display:none}.s05-mobile-plot{display:block}.s05-grid text,.s05-mobile-plot .s05-x-label,.s05-mobile-plot .s05-y-label{font-size:15px}}
@media print{.session05-figure{break-inside:avoid}.s05-graph-scroll{overflow:visible}.s05-graph-scroll svg{min-width:0}.s05-mobile-plot{display:none}}
</style>
