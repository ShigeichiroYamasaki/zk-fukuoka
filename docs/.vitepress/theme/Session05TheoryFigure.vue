<script setup>
const props = defineProps({
  stage: { type: String, required: true },
  number: { type: String, required: true },
  en: Boolean,
});

const figureText = {
  parameters: [
    ['符号率と相対距離のトレードオフ', 'The tradeoff between code rate and relative distance'],
    ['長さ n=5，有限体 F₇ のRS符号で比較する', 'Compare RS codes of length n=5 over F₇'],
    ['次数上限 d=2', 'Degree bound d=2'],
    ['次数上限 d=4', 'Degree bound d=4'],
    ['符号語の個数', 'Number of codewords'],
    ['符号率 R', 'Code rate R'],
    ['冗長度 n−d', 'Redundancy n−d'],
    ['最小距離 δ', 'Minimum distance δ'],
    ['相対最小距離 δ/n', 'Relative minimum distance δ/n'],
    ['保証できる誤り数 t', 'Guaranteed error count t'],
    ['棒はすべて0から1までの同じ目盛である．', 'All bars use the same scale from 0 to 1.'],
  ],
  errorsErasures: [
    ['誤りと消失では，復号器が得る情報が違う', 'Errors and erasures give the decoder different information'],
    ['誤り：値はあるが，どの位置が誤りか分からない', 'Error: a value is present, but its location is unknown'],
    ['消失：どの位置か分かるが，値が分からない', 'Erasure: the location is known, but its value is missing'],
    ['送信語 c（正解の比較用，復号器には見えない）', 'Sent word c (shown as ground truth, hidden from the decoder)'],
    ['受信語 r', 'Received word r'],
    ['位置 x=1 の値が変わった．復号器には誤り位置を知らせない．', 'The value at x=1 changed. The decoder is not told where the error is.'],
    ['位置 x=2 が消失した．復号器は欠けた位置を知っている．', 'Position x=2 is erased. The decoder knows which value is missing.'],
    ['誤り t 個は距離を最大 2t 使い，消失 e 個は最大 e 使う．', 't errors use up to 2t distance; e erasures use up to e.'],
    ['一意復号を保証する条件', 'Condition for guaranteed unique decoding'],
    ['δ=4 なら，t=1 と e=1 は 2+1=3<4 なので保証範囲に入る．', 'For δ=4, t=1 and e=1 give 2+1=3<4, within the guarantee.'],
  ],
  models: [
    ['通信路のモデルと証明系のモデルを区別する', 'Distinguishing a channel model from a proof-system model'],
    ['確率的な通信路', 'Probabilistic channel'],
    ['最悪ケースでの検証', 'Worst-case verification'],
    ['送信語 c ∈ C', 'Transmitted word c ∈ C'],
    ['通信路が確率法則に従って雑音を加える', 'The channel adds noise according to a probability law'],
    ['受信語 Y', 'Received word Y'],
    ['誤り確率を通信路の法則で評価する', 'Evaluate error probability under the channel law'],
    ['不正な証明者 P* が表 r を選ぶ', 'Dishonest prover P* chooses a table r'],
    ['検証者 V が乱数で問い合わせ Q を選ぶ', 'Verifier V chooses a random query Q'],
    ['偽の言明が受理される確率を評価する', 'Bound the probability that a false claim is accepted'],
    ['不正な証明者がデータを選び，検証者の乱数に対する受理確率を調べる．', 'The dishonest prover chooses data; acceptance is measured over verifier randomness.'],
    ['平均復号誤り確率', 'Average decoding error probability'],
    ['確率は通信路の雑音 N について取る', 'Probability is over channel noise N'],
    ['確率は検証者の乱数 Q について取る', 'Probability is over verifier randomness Q'],
    ['偽の言明 x に対する確率であり，不正な証明者のどの戦略でも上限を守る', 'Here x is false, and the bound holds for every dishonest prover strategy'],
  ],
  hamming: [
    ['Hamming球の数を数えて得る必要条件', 'A necessary condition from counting Hamming balls'],
    ['長さ n の全ての語：qⁿ 個', 'All length-n words: qⁿ'],
    ['中心 c₁ の半径 t の球', 'Radius-t ball around c₁'],
    ['中心 c₂ の半径 t の球', 'Radius-t ball around c₂'],
    ['最小距離 δ > 2t なら，二つの球は交わらない', 'If minimum distance δ > 2t, the two balls do not overlap'],
    ['一つの球に入る語の数', 'Words in one ball'],
    ['符号語ごとに球が一つ', 'One ball for each codeword'],
    ['球が重ならないため，全部合わせても qⁿ 個を超えない．', 'Because the balls are disjoint, their total size cannot exceed qⁿ.'],
  ],
  shannon: [
    ['誤りの確率分布から通信容量を求める', 'Channel capacity from the error probability law'],
    ['二元対称通信路，η=0.1', 'Binary symmetric channel, η=0.1'],
    ['入力 X', 'Input X'],
    ['出力 Y=0', 'Output Y=0'],
    ['出力 Y=1', 'Output Y=1'],
    ['容量のグラフ：C₂=1−h₂(η)', 'Capacity curve: C₂=1−h₂(η)'],
    ['通信路の誤り確率 η', 'Channel crossover probability η'],
    ['η=0 なら1ビットを伝えられ，η=0.5 では出力から入力を判別できない．', 'At η=0, one bit is transmitted. At η=0.5, the output gives no information about the input.'],
    ['η=0.1 では容量は約0.531ビット／回である．', 'At η=0.1, capacity is about 0.531 bits per use.'],
  ],
};

const text = index => figureText[props.stage][index];
const binaryCapacity = eta => {
  if (eta === 0) return 1;
  const entropy = -eta * Math.log2(eta) - (1 - eta) * Math.log2(1 - eta);
  return 1 - entropy;
};
const capacityCoordinate = eta => ({ x: 48 + eta / 0.5 * 352, y: 160 - binaryCapacity(eta) * 142 });
const capacityPoints = Array.from({ length: 51 }, (_, index) => {
  const point = capacityCoordinate(index / 100);
  return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
}).join(' ');
const capacityPoint = capacityCoordinate(0.1);
</script>

<template>
  <figure class="s05-theory-figure" :id="'figure-' + number" :aria-labelledby="'caption-' + number">
    <figcaption :id="'caption-' + number">
      <span class="s05-theory-number">{{ en ? 'Figure' : '図' }} {{ number }}</span>
      <strong>{{ text(0) }}</strong>
    </figcaption>

    <template v-if="stage === 'parameters'">
      <p class="s05-parameter-lead">{{ text(1) }}．{{ en ? 'There are 7⁵ possible length-5 words in total.' : '全体の長さ5の語は7⁵個ある．' }}</p>
      <div class="s05-parameter-grid">
        <section class="s05-parameter-card">
          <h4>{{ text(2) }}</h4>
          <dl>
            <div><dt>{{ text(4) }}</dt><dd>7² = 49</dd></div>
            <div><dt>{{ text(5) }}</dt><dd>2/5 = 0.4</dd></div>
            <div><dt>{{ text(6) }}</dt><dd>3</dd></div>
            <div><dt>{{ text(7) }}</dt><dd>4</dd></div>
            <div><dt>{{ text(8) }}</dt><dd>4/5 = 0.8</dd></div>
            <div><dt>{{ text(9) }}</dt><dd>⌊(4−1)/2⌋ = 1</dd></div>
          </dl>
          <div class="s05-parameter-bars">
            <span>{{ text(5) }}</span><div><i style="width:40%"></i></div>
            <span>{{ text(8) }}</span><div><i style="width:80%"></i></div>
          </div>
        </section>
        <section class="s05-parameter-card">
          <h4>{{ text(3) }}</h4>
          <dl>
            <div><dt>{{ text(4) }}</dt><dd>7⁴ = 2401</dd></div>
            <div><dt>{{ text(5) }}</dt><dd>4/5 = 0.8</dd></div>
            <div><dt>{{ text(6) }}</dt><dd>1</dd></div>
            <div><dt>{{ text(7) }}</dt><dd>2</dd></div>
            <div><dt>{{ text(8) }}</dt><dd>2/5 = 0.4</dd></div>
            <div><dt>{{ text(9) }}</dt><dd>⌊(2−1)/2⌋ = 0</dd></div>
          </dl>
          <div class="s05-parameter-bars">
            <span>{{ text(5) }}</span><div><i style="width:80%"></i></div>
            <span>{{ text(8) }}</span><div><i style="width:40%"></i></div>
          </div>
        </section>
      </div>
      <p class="s05-figure-note">{{ text(10) }}</p>
    </template>

    <template v-else-if="stage === 'errorsErasures'">
      <p class="s05-parameter-lead">{{ en ? 'An [5,2,4]₇ RS code has minimum distance δ=4. The sent word is shown only as ground truth; the decoder does not see it.' : '[5,2,4]₇ のRS符号であり，最小距離は δ=4 である．送信語は正解を示すために描き，復号器には見えない．' }}</p>
      <div class="s05-error-erasure-grid">
        <section class="s05-error-card">
          <h4>{{ text(1) }}</h4>
          <div class="s05-word-label">{{ text(3) }}</div>
          <div class="s05-symbol-row">
            <span v-for="(symbol, index) in ['1','3','5','0','2']" :key="'ec'+index"><small>x={{ index }}</small><b>{{ symbol }}</b></span>
          </div>
          <div class="s05-word-label">{{ text(4) }}</div>
          <div class="s05-symbol-row">
            <span v-for="(symbol, index) in ['1','4','5','0','2']" :key="'er'+index" :class="{ 's05-changed-symbol': index === 1 }"><small>x={{ index }}</small><b>{{ symbol }}</b></span>
          </div>
          <p>{{ text(5) }}</p>
        </section>
        <section class="s05-erasure-card">
          <h4>{{ text(2) }}</h4>
          <div class="s05-word-label">{{ text(3) }}</div>
          <div class="s05-symbol-row">
            <span v-for="(symbol, index) in ['1','3','5','0','2']" :key="'cc'+index"><small>x={{ index }}</small><b>{{ symbol }}</b></span>
          </div>
          <div class="s05-word-label">{{ text(4) }}</div>
          <div class="s05-symbol-row">
            <span v-for="(symbol, index) in ['1','3','?','0','2']" :key="'cr'+index" :class="{ 's05-erased-symbol': index === 2 }"><small>x={{ index }}</small><b>{{ symbol }}</b></span>
          </div>
          <p>{{ text(6) }}</p>
        </section>
      </div>
      <div class="s05-erasure-rule">
        <strong>{{ text(8) }}</strong>
        <b>2t + e &lt; δ</b>
      </div>
      <p class="s05-figure-note">{{ text(7) }}</p>
      <p class="s05-figure-note">{{ text(9) }}</p>
    </template>

    <template v-else-if="stage === 'models'">
      <div class="s05-model-grid">
      <section class="s05-model-card">
        <h4>{{ text(1) }}</h4>
        <div class="s05-flow-node">{{ text(3) }}</div>
        <div class="s05-flow-down" aria-hidden="true">↓</div>
        <div class="s05-flow-node">{{ text(4) }}</div>
        <div class="s05-flow-down" aria-hidden="true">↓</div>
        <div class="s05-flow-node">{{ text(5) }}</div>
        <p>{{ text(6) }}</p>
      </section>
      <section class="s05-model-card s05-adversarial">
        <h4>{{ text(2) }}</h4>
        <div class="s05-flow-node"><b>P*</b> {{ text(7) }}</div>
        <div class="s05-flow-down" aria-hidden="true">↓</div>
        <div class="s05-flow-node"><b>V</b> {{ text(8) }}</div>
        <div class="s05-flow-down" aria-hidden="true">↓</div>
        <div class="s05-flow-node">{{ text(9) }}</div>
        <p>{{ text(10) }}</p>
      </section>
      </div>
      <div class="s05-probability-row">
        <section><b>{{ text(11) }}</b><code>Pr[decoder fails | c]</code><small>{{ text(12) }}</small></section>
        <section><b>{{ en ? 'Soundness error bound' : '健全性誤差の上限' }}</b><code>max<sub>P*</sub> Pr<sub>Q</sub>[V<sup>P*</sup>(x)=accept] ≤ ε<sub>s</sub></code><small>{{ text(13) }}</small></section>
      </div>
    </template>

    <template v-else-if="stage === 'hamming'">
      <div class="s05-hamming-universe">
        <strong class="s05-universe-label">{{ text(1) }}</strong>
        <div class="s05-ball-layout">
          <div class="s05-hamming-ball">
            <b>B<sub>t</sub>(c₁)</b>
            <span class="s05-center">c₁</span>
            <small>{{ text(2) }}</small>
          </div>
          <div class="s05-distance-label"><b>d<sub>H</sub>(c₁,c₂)≥δ</b><br>{{ text(4) }}</div>
          <div class="s05-hamming-ball">
            <b>B<sub>t</sub>(c₂)</b>
            <span class="s05-center">c₂</span>
            <small>{{ text(3) }}</small>
          </div>
        </div>
      </div>
      <p class="s05-ball-definition"><b>B<sub>t</sub>(c)={u : d<sub>H</sub>(u,c)≤t}</b> — {{ en ? 'the words within Hamming distance t of c.' : 'c からHamming距離 t 以下にある語の集合である．' }}</p>
      <div class="s05-count-line">
        <span><b>|C|</b> {{ text(6) }}</span>
        <span aria-hidden="true">×</span>
        <span><b>V<sub>q</sub>(n,t)</b> {{ text(5) }}</span>
        <span aria-hidden="true">≤</span>
        <span><b>q<sup>n</sup></b></span>
      </div>
      <p class="s05-figure-note">{{ text(7) }}</p>
      <p class="s05-figure-note">{{ en ? 'The circles are schematic. A Hamming ball is defined by differing in at most t symbol positions, not by Euclidean distance.' : '円は配置を示す模式図である．Hamming球は，シンボルが異なる位置が高々 t 個という条件で定まり，ユークリッド距離で定義する球ではない．' }}</p>
    </template>

    <template v-else-if="stage === 'shannon'">
      <div class="s05-shannon-grid">
        <section class="s05-channel-card">
          <h4>{{ text(1) }}</h4>
          <table>
            <thead><tr><th>{{ text(2) }}</th><th>{{ text(3) }}</th><th>{{ text(4) }}</th></tr></thead>
            <tbody>
              <tr><th>X=0</th><td>0.9</td><td>0.1</td></tr>
              <tr><th>X=1</th><td>0.1</td><td>0.9</td></tr>
            </tbody>
          </table>
          <p>{{ en ? 'Each row lists the conditional output probabilities for a fixed input. The diagonal probability is 1−η, and the other output has probability η.' : '各行は入力を固定したときの出力確率である．対角の確率が 1−η，別の出力となる確率が η である．' }}</p>
        </section>
        <section class="s05-capacity-card">
          <h4>{{ text(5) }}</h4>
          <div class="s05-chart-y">{{ en ? 'Capacity (bits/use)' : '容量（ビット／回）' }}</div>
          <svg viewBox="0 0 420 190" role="img" :aria-label="text(5)">
            <g class="s05-chart-grid">
              <path d="M48 18H400M48 89H400M48 160H400" />
              <path d="M48 18V160H400" />
            </g>
            <text class="s05-y-tick" x="14" y="22">1</text>
            <text class="s05-y-tick" x="8" y="93">0.5</text>
            <text class="s05-y-tick" x="17" y="164">0</text>
            <polyline class="s05-capacity-curve" :points="capacityPoints" />
            <circle class="s05-capacity-point" :cx="capacityPoint.x" :cy="capacityPoint.y" r="5" />
          </svg>
          <div class="s05-chart-ticks"><span>0</span><span>0.1</span><span>0.2</span><span>0.3</span><span>0.4</span><span>0.5</span></div>
          <div class="s05-chart-x">η（誤り確率）</div>
          <p>{{ text(7) }} {{ text(8) }}</p>
        </section>
      </div>
    </template>
  </figure>
</template>

<style scoped>
.s05-theory-figure{--s05-ink:#1b2f49;--s05-muted:#40566e;--s05-line:#9bb0c6;--s05-paper:#f2f7fc;--s05-card:#fff;--s05-accent:#086b62;--s05-tint:#e1f2ed;box-sizing:border-box;max-width:760px;margin:26px auto;padding:20px;border:1px solid var(--s05-line);border-radius:14px;background:var(--s05-paper);color:var(--s05-ink)}
:global(.dark) .s05-theory-figure{--s05-ink:#eff5fc;--s05-muted:#c9d8e8;--s05-line:#6c829b;--s05-paper:#19283b;--s05-card:#22364d;--s05-accent:#9debd9;--s05-tint:#173e3a}
.s05-theory-figure figcaption{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px;margin-bottom:16px;font-size:17px;line-height:1.6}.s05-theory-number{color:var(--s05-accent);font:700 15px/1.5 ui-monospace,monospace;white-space:nowrap}
.s05-model-grid,.s05-shannon-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.s05-model-card,.s05-channel-card,.s05-capacity-card{min-width:0;padding:14px;border:1px solid var(--s05-line);border-radius:10px;background:var(--s05-card)}.s05-model-card h4,.s05-channel-card h4,.s05-capacity-card h4{margin:0 0 10px;font-size:15px;line-height:1.45}.s05-flow-node{padding:9px 10px;border:1px solid var(--s05-line);border-radius:8px;background:var(--s05-paper);text-align:center;font-size:14px;line-height:1.5;overflow-wrap:anywhere}.s05-flow-down{text-align:center;color:var(--s05-accent);font-weight:800;line-height:1.4}.s05-model-card p,.s05-channel-card p,.s05-capacity-card p,.s05-figure-note{margin:10px 0 0;color:var(--s05-muted);font-size:13px;line-height:1.65}.s05-adversarial{border-color:var(--s05-accent)}.s05-adversarial .s05-flow-node:first-of-type{background:var(--s05-tint)}
.s05-parameter-lead{margin:0 0 12px;text-align:center;color:var(--s05-muted);font-size:14px}.s05-parameter-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.s05-parameter-card{min-width:0;padding:12px;border:1px solid var(--s05-line);border-radius:10px;background:var(--s05-card)}.s05-parameter-card h4{margin:0 0 9px;text-align:center;font-size:15px}.s05-parameter-card dl{margin:0}.s05-parameter-card dl>div{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;padding:5px 2px;border-bottom:1px solid var(--s05-line);font-size:13px;line-height:1.45}.s05-parameter-card dt{color:var(--s05-muted)}.s05-parameter-card dd{margin:0;font-weight:700;text-align:right}.s05-parameter-bars{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:7px 9px;margin-top:11px;font-size:12px}.s05-parameter-bars>div{height:10px;overflow:hidden;border-radius:6px;background:var(--s05-paper)}.s05-parameter-bars i{display:block;height:100%;border-radius:6px;background:var(--s05-accent)}
.s05-error-erasure-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.s05-error-card,.s05-erasure-card{min-width:0;padding:12px;border:1px solid var(--s05-line);border-radius:10px;background:var(--s05-card)}.s05-error-card h4,.s05-erasure-card h4{min-height:2.8em;margin:0 0 8px;text-align:center;font-size:14px;line-height:1.4}.s05-word-label{margin:8px 0 4px;color:var(--s05-muted);font-size:12px;text-align:center}.s05-symbol-row{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px}.s05-symbol-row>span{display:grid;min-width:0;gap:3px;justify-items:center;padding:5px 2px;border:1px solid var(--s05-line);border-radius:6px;background:var(--s05-paper)}.s05-symbol-row small{font-size:10px;color:var(--s05-muted)}.s05-symbol-row b{font-size:16px}.s05-symbol-row .s05-changed-symbol{border:2px solid var(--s05-accent);background:var(--s05-tint)}.s05-symbol-row .s05-erased-symbol{border:2px dashed var(--s05-accent);background:var(--s05-tint)}.s05-error-card p,.s05-erasure-card p{margin:8px 0 0;color:var(--s05-muted);font-size:12px;line-height:1.55}.s05-erasure-rule{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:12px;padding:10px;border-radius:9px;background:var(--s05-tint);text-align:center}.s05-erasure-rule b{font-size:18px}
.s05-probability-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:12px}.s05-probability-row section{display:grid;gap:5px;min-width:0;padding:10px;border-radius:9px;background:var(--s05-card);text-align:center}.s05-probability-row b{font-size:13px}.s05-probability-row code{display:block;overflow-wrap:anywhere;color:var(--s05-ink);font-size:13px}.s05-probability-row small{color:var(--s05-muted);font-size:12px;line-height:1.5}
.s05-hamming-universe{padding:12px;border:2px solid var(--s05-line);border-radius:12px;background:var(--s05-card)}.s05-universe-label{display:block;text-align:center;font-size:14px}.s05-ball-layout{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;max-width:600px;margin:14px auto 4px}.s05-hamming-ball{display:flex;aspect-ratio:1.2/1;max-width:190px;min-width:0;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:8px;border:2px solid var(--s05-accent);border-radius:50%;background:var(--s05-tint);text-align:center}.s05-hamming-ball b{font-size:14px}.s05-center{display:grid;width:30px;height:30px;place-items:center;border-radius:50%;background:var(--s05-accent);color:var(--s05-card);font-weight:800}.s05-hamming-ball small{color:var(--s05-muted);font-size:12px}.s05-distance-label{max-width:120px;color:var(--s05-accent);font-size:13px;font-weight:700;text-align:center}.s05-ball-definition{margin:12px 0;padding:9px 11px;border-left:3px solid var(--s05-accent);background:var(--s05-card);font-size:14px;line-height:1.6;overflow-wrap:anywhere}.s05-count-line{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:14px;padding:11px;border-radius:9px;background:var(--s05-tint);text-align:center;font-size:13px;line-height:1.5}.s05-count-line span{display:inline-flex;align-items:center;gap:4px}.s05-count-line b{font-size:15px}.s05-figure-note{text-align:center}
.s05-channel-card table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}.s05-channel-card th,.s05-channel-card td{padding:7px 5px;border:1px solid var(--s05-line)}.s05-channel-card thead th{background:var(--s05-tint)}.s05-chart-y{color:var(--s05-muted);font-size:12px}.s05-capacity-card svg{display:block;width:100%;height:auto}.s05-chart-grid{fill:none;stroke:var(--s05-line);stroke-width:1.3}.s05-capacity-curve{fill:none;stroke:var(--s05-accent);stroke-width:4;stroke-linecap:round}.s05-capacity-point{fill:var(--s05-card);stroke:var(--s05-accent);stroke-width:3}.s05-chart-ticks{display:flex;justify-content:space-between;margin:-3px 4px 0 34px;color:var(--s05-muted);font-size:12px}.s05-chart-x{text-align:center;color:var(--s05-muted);font-size:12px}
.s05-capacity-card svg{overflow:visible}.s05-y-tick{fill:var(--s05-muted);font:12px ui-sans-serif,system-ui,sans-serif}.s05-capacity-curve{stroke-linejoin:round}
@media(max-width:620px){.s05-theory-figure{padding:15px 12px}.s05-model-grid,.s05-shannon-grid,.s05-probability-row,.s05-parameter-grid,.s05-error-erasure-grid{grid-template-columns:1fr;gap:10px}.s05-error-card h4,.s05-erasure-card h4{min-height:0}.s05-ball-layout{gap:6px}.s05-hamming-ball{aspect-ratio:1/1;max-width:132px;padding:5px}.s05-hamming-ball b{font-size:13px}.s05-hamming-ball small{font-size:11px}.s05-distance-label{font-size:12px}.s05-count-line{gap:5px;padding:9px 6px}.s05-count-line b{font-size:14px}}
@media(max-width:380px){.s05-ball-layout{grid-template-columns:1fr auto 1fr;gap:3px}.s05-hamming-ball{max-width:105px}.s05-distance-label{max-width:84px;font-size:11px}}
@media print{.s05-theory-figure{break-inside:avoid}}
</style>
