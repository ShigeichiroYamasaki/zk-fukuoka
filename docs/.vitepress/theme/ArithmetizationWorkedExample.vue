<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-5" class="arith-worked" aria-labelledby="worked-caption">
    <figcaption id="worked-caption">
      <span>{{ en ? 'Figure 04-5' : '図 04-5' }}</span>
      <strong>{{ t('算術回路からR1CS・QAPへ，実行トレースからAIRへ', 'From an arithmetic circuit to R1CS and QAP; from a trace to AIR') }}</strong>
    </figcaption>

    <section class="worked-lane">
      <h3>{{ t('A. 算術回路の例：x³+x+5=35（𝔽₁₀₁）', 'A. Arithmetic circuit: x³+x+5=35 (𝔽₁₀₁)') }}</h3>
      <p>{{ t('秘密入力は x=3，公開出力は y=35 とする．上の線は各ゲートで再利用する x を表し，横の矢印は途中の値 t と s を次のゲートへ渡す．', 'Take x=3 as the private input and y=35 as the public output. The upper wire supplies the reused input x to each gate; horizontal arrows carry intermediate values t and s.') }}</p>

      <div class="circuit-scroll" tabindex="0" :aria-label="t('横にスクロールできる算術回路図', 'Scrollable arithmetic-circuit diagram')">
        <svg viewBox="0 0 1040 245" role="img" :aria-label="t('入力x=3を三つの演算ゲートで再利用する算術回路．x×xからt=9，t×xからs=27，s+x+5からy=35を計算する．', 'Arithmetic circuit reusing input x=3 across three operation gates: x times x gives t=9; t times x gives s=27; s plus x plus 5 gives y=35.')">
          <defs>
            <marker id="arith-arrow-04-5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" class="arrow-head" />
            </marker>
          </defs>
          <g class="wires">
            <path d="M125 91 H145 V44 H260 V79" marker-end="url(#arith-arrow-04-5)" />
            <path d="M260 44 H525 V79" marker-end="url(#arith-arrow-04-5)" />
            <path d="M525 44 H800 V79" marker-end="url(#arith-arrow-04-5)" />
            <path d="M350 145 H420" marker-end="url(#arith-arrow-04-5)" />
            <path d="M625 145 H690" marker-end="url(#arith-arrow-04-5)" />
            <path d="M910 145 H955" marker-end="url(#arith-arrow-04-5)" />
            <path d="M800 202 V187" marker-end="url(#arith-arrow-04-5)" />
          </g>
          <g class="wire-labels">
            <text x="18" y="25">{{ t('共有入力', 'shared input') }}</text>
            <text x="135" y="38">x=3</text>
            <text x="365" y="135">t=9</text>
            <text x="638" y="135">s=27</text>
            <text x="915" y="135">y=35</text>
            <text x="765" y="230">{{ t('定数 5', 'constant 5') }}</text>
          </g>
          <g class="input-node">
            <rect x="20" y="62" width="105" height="58" rx="10" />
            <text x="39" y="87">x=3</text>
            <text x="34" y="106">{{ t('秘密入力', 'private') }}</text>
          </g>
          <g class="gate-node">
            <rect x="170" y="80" width="180" height="105" rx="12" />
            <text x="188" y="104">{{ t('乗算ゲート 1', 'multiply gate 1') }}</text>
            <text class="gate-op" x="245" y="140">×</text>
            <text x="198" y="168">x × x → t = 9</text>
          </g>
          <g class="gate-node">
            <rect x="420" y="80" width="205" height="105" rx="12" />
            <text x="439" y="104">{{ t('乗算ゲート 2', 'multiply gate 2') }}</text>
            <text class="gate-op" x="505" y="140">×</text>
            <text x="445" y="168">t × x → s = 27</text>
          </g>
          <g class="gate-node">
            <rect x="690" y="80" width="220" height="105" rx="12" />
            <text x="709" y="104">{{ t('加算ゲート', 'addition gate') }}</text>
            <text class="gate-op" x="780" y="140">+</text>
            <text x="708" y="168">s + x + 5 → y = 35</text>
          </g>
          <g class="output-node">
            <rect x="955" y="112" width="78" height="58" rx="10" />
            <text x="970" y="137">y=35</text>
            <text x="969" y="156">{{ t('公開', 'public') }}</text>
          </g>
        </svg>
      </div>

      <div class="translation-grid">
        <section class="translation-card">
          <h4>R1CS</h4>
          <p>{{ t('ゲートごとの関係を，有限体上の制約行として並べる．', 'Write each gate relation as a constraint row over the field.') }}</p>
          <table>
            <caption>{{ t('割当 (x,t,s,y)=(3,9,27,35) での検査', 'Checks for assignment (x,t,s,y)=(3,9,27,35)') }}</caption>
            <thead><tr><th>{{ t('行', 'Row') }}</th><th>{{ t('制約', 'Constraint') }}</th><th>{{ t('計算', 'Evaluation') }}</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>x·x=t</td><td>3·3=9</td></tr>
              <tr><td>2</td><td>t·x=s</td><td>9·3=27</td></tr>
              <tr><td>3</td><td>(s+x+5)·1=y</td><td>35·1=35</td></tr>
            </tbody>
          </table>
        </section>

        <section class="translation-card">
          <h4>QAP</h4>
          <p>{{ t('同じ3行を評価点 1，2，3 に対応させ，残差を一つの多項式条件にまとめる．', 'Assign evaluation points 1, 2, and 3 to the same rows, then combine their residuals into one polynomial condition.') }}</p>
          <table>
            <caption>{{ t('この割当が作る多項式の評価値', 'Polynomial evaluations for this assignment') }}</caption>
            <thead><tr><th>点 r</th><th>A(r)</th><th>B(r)</th><th>C(r)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>3</td><td>3</td><td>9</td></tr>
              <tr><td>2</td><td>9</td><td>3</td><td>27</td></tr>
              <tr><td>3</td><td>35</td><td>1</td><td>35</td></tr>
            </tbody>
          </table>
          <div class="formula">F(X)=A(X)B(X)−C(X)</div>
          <div class="formula">Z(X)=(X−1)(X−2)(X−3)</div>
          <div class="formula">F(X)=H(X)Z(X)</div>
          <p class="note">{{ t('各制約点で残差が0になることを，多項式の整除性で表す．', 'Zero residual at every constraint point becomes a polynomial divisibility condition.') }}</p>
        </section>
      </div>
    </section>

    <section class="worked-lane air-lane">
      <h3>{{ t('B. AIRの例：実行トレースから状態遷移を検査（別の計算例）', 'B. AIR: check state transitions from an execution trace (a separate example)') }}</h3>
      <p>{{ t('こちらは上の x³+x+5 の計算を別表現にしたものではない．遷移を見やすくするため，𝔽₁₇で二乗を繰り返す例を使う．', 'This is not another representation of the x³+x+5 computation above. To make the transition rule clear, this separate example repeatedly squares a value in 𝔽₁₇.') }}</p>
      <div class="air-layout">
        <table class="trace-table">
          <caption>{{ t('状態を時刻ごとに並べた実行トレース', 'Execution trace: state listed at each time') }}</caption>
          <thead><tr><th>i</th><th>rᵢ</th><th>{{ t('確認', 'Check') }}</th></tr></thead>
          <tbody>
            <tr><td>0</td><td>3</td><td>{{ t('初期境界 r₀=3', 'initial boundary r₀=3') }}</td></tr>
            <tr><td>1</td><td>9</td><td>9 ≡ 3² (mod 17)</td></tr>
            <tr><td>2</td><td>13</td><td>13 ≡ 9² (mod 17)</td></tr>
            <tr><td>3</td><td>16</td><td>{{ t('16 ≡ 13² (mod 17)，最終境界 r₃=16', '16 ≡ 13² (mod 17), final boundary r₃=16') }}</td></tr>
          </tbody>
        </table>
        <div class="air-constraints">
          <h4>AIRの制約</h4>
          <div class="formula">{{ t('遷移：次の状態 = 現在の状態²', 'transition: next state = current state²') }}</div>
          <div class="formula">{{ t('初期境界：r₀=3', 'initial boundary: r₀=3') }}</div>
          <div class="formula">{{ t('最終境界：r₃=16', 'final boundary: r₃=16') }}</div>
          <p class="note">{{ t('R1CS/QAPは制約行を追い，AIRは実行トレースの行と状態遷移を追う．', 'R1CS/QAP organize constraint rows; AIR organizes trace rows and state transitions.') }}</p>
        </div>
      </div>
    </section>
  </figure>
</template>

<style scoped>
.arith-worked{--aw-bg:#f3f7fc;--aw-card:#fff;--aw-ink:#172d48;--aw-line:#91a7bf;--aw-accent:#07685f;margin:28px 0;padding:22px;border:1px solid var(--aw-line);border-radius:16px;background:var(--aw-bg);color:var(--aw-ink);scroll-margin-top:100px}
:global(.dark) .arith-worked{--aw-bg:#19283b;--aw-card:#22364d;--aw-ink:#f1f6fc;--aw-line:#6f849d;--aw-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:10px;align-items:baseline;margin-bottom:18px;line-height:1.6}figcaption span{white-space:nowrap;color:var(--aw-accent);font:700 16px/1.5 monospace}.worked-lane{padding:16px;border:1px solid var(--aw-line);border-radius:12px;background:var(--aw-card);margin-top:14px}.worked-lane h3{margin:0 0 8px;border:0;font-size:16px;line-height:1.6}.worked-lane p{font-size:14px;line-height:1.75;margin:8px 0}.circuit-scroll{overflow-x:auto}.circuit-scroll svg{display:block;width:100%;min-width:780px;height:auto}.wires path{fill:none;stroke:var(--aw-accent);stroke-width:2.5}.arrow-head{fill:var(--aw-accent)}.wire-labels{fill:var(--aw-accent);font:600 14px system-ui,sans-serif}.input-node rect,.output-node rect{fill:var(--aw-bg);stroke:var(--aw-line);stroke-width:2}.input-node text,.output-node text{fill:var(--aw-ink);font:600 14px system-ui,sans-serif}.gate-node rect{fill:var(--aw-bg);stroke:var(--aw-accent);stroke-width:2}.gate-node text{fill:var(--aw-ink);font:14px system-ui,sans-serif}.gate-node .gate-op{fill:var(--aw-accent);font-size:28px;font-weight:700}.translation-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;margin-top:14px}.translation-card,.air-constraints{border-left:3px solid var(--aw-accent);padding:10px 12px;background:var(--aw-bg);border-radius:5px;min-width:0}.translation-card h4,.air-constraints h4{margin:0 0 6px;border:0;color:var(--aw-accent);font-size:15px}.translation-card p,.air-constraints p{margin:6px 0;font-size:13px;line-height:1.65}table{width:100%;border-collapse:collapse;font-size:13px;line-height:1.55}caption{text-align:left;font-weight:600;color:var(--aw-accent);padding:4px 0 6px}th,td{border:1px solid var(--aw-line);padding:5px 7px;text-align:left}th{background:var(--aw-card)}.formula{margin:6px 0;padding:7px 9px;border-radius:5px;background:var(--aw-card);font:600 13px/1.55 ui-monospace,monospace;overflow-wrap:anywhere}.note{font-size:12px!important}.air-lane{border-top:3px solid var(--aw-accent)}.air-layout{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;align-items:start}.trace-table{background:var(--aw-card)}
@media(max-width:780px){.translation-grid,.air-layout{grid-template-columns:1fr}.arith-worked{padding:14px}.worked-lane{padding:12px}}
</style>
