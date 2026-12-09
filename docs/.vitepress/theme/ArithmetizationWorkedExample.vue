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
      <p>{{ t('丸いノードが演算ゲート，有向エッジがワイヤである．エッジのラベルにワイヤ名と値を記す．入力 x は複数のゲートへ分岐し，途中の値 t と s は次のゲートへ進む．', 'Circular nodes are operation gates, and directed edges are wires. Edge labels give each wire name and value. Input x branches to several gates, while intermediate values t and s flow to the next gate.') }}</p>

      <div class="circuit-visual" role="group" :aria-label="t('有向グラフとして描いた算術回路図．図全体を表示します．', 'Arithmetic circuit shown as a directed graph. The whole diagram is visible.')">
        <svg class="circuit-desktop" viewBox="0 0 1040 285" role="img" :aria-label="t('有向グラフとして描いた算術回路．入力ワイヤx=3が分岐し，乗算ゲートG1へ二度，G2と加算ゲートG3へそれぞれ入る．G1からt=9，G2からs=27，定数ワイヤc=5を加えるG3からy=35が出る．', 'Arithmetic circuit as a directed graph. Input wire x=3 branches to enter multiplication gate G1 twice, then G2, and addition gate G3. G1 outputs t=9, G2 outputs s=27, and G3 adds constant wire c=5 to produce y=35.')">
          <defs>
            <marker id="arith-arrow-desktop-04-5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" class="arrow-head" />
            </marker>
          </defs>
          <g class="wires">
            <path d="M145 150 C190 150 215 123 258 131" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M145 160 C190 160 215 185 258 169" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M145 135 C205 100 265 88 481 127" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M145 130 C260 68 530 72 701 127" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M326 150 H474" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M548 150 H694" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M768 150 H914" marker-end="url(#arith-arrow-desktop-04-5)" />
            <path d="M735 220 V188" marker-end="url(#arith-arrow-desktop-04-5)" />
          </g>
          <g class="wire-labels">
            <text x="169" y="137">x=3</text>
            <text x="169" y="174">x=3</text>
            <text x="390" y="83">x=3</text>
            <text x="606" y="76">x=3</text>
            <text x="372" y="137">t=9</text>
            <text x="594" y="137">s=27</text>
            <text x="827" y="137">y=35</text>
            <text x="746" y="211">c=5</text>
          </g>
          <g class="input-node">
            <rect x="20" y="125" width="125" height="58" rx="10" />
            <text x="39" y="150">x=3</text>
            <text x="34" y="169">{{ t('秘密入力', 'private input') }}</text>
          </g>
          <g class="gate-node">
            <circle cx="290" cy="150" r="37" />
            <text class="gate-id" x="290" y="129">G₁</text>
            <text class="gate-op" x="290" y="169">×</text>
          </g>
          <g class="gate-node">
            <circle cx="511" cy="150" r="37" />
            <text class="gate-id" x="511" y="129">G₂</text>
            <text class="gate-op" x="511" y="169">×</text>
          </g>
          <g class="gate-node">
            <circle cx="731" cy="150" r="37" />
            <text class="gate-id" x="731" y="129">G₃</text>
            <text class="gate-op" x="731" y="169">+</text>
          </g>
          <g class="constant-node">
            <rect x="695" y="220" width="80" height="38" rx="8" />
            <text x="715" y="244">5</text>
          </g>
          <g class="output-node">
            <rect x="914" y="121" width="105" height="58" rx="10" />
            <text x="922" y="146">y=35</text>
            <text x="922" y="165">{{ t('公開出力', 'public output') }}</text>
          </g>
        </svg>
        <svg class="circuit-mobile" viewBox="0 0 420 680" role="img" :aria-label="t('縦向きの算術回路．入力x=3の有向ワイヤが分岐し，G1，G2，G3に入る．G1からt=9，G2からs=27，定数c=5と加算するG3から公開出力y=35が出る．', 'Vertical arithmetic circuit. Directed wires branch from input x=3 into G1, G2, and G3. G1 outputs t=9; G2 outputs s=27; G3 adds constant c=5 and produces public output y=35.')">
          <defs>
            <marker id="arith-arrow-mobile-04-5" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
              <path d="M0 0 L8 4 L0 8 Z" class="arrow-head" />
            </marker>
          </defs>
          <g class="wires">
            <path d="M120 47 H48 V145" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 145 H110 L146 163" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 145 V195 H146" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 145 V340" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 340 H144" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 340 V505" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M48 505 H144" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M180 216 V304" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M180 376 V464" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M300 500 H216" marker-end="url(#arith-arrow-mobile-04-5)" />
            <path d="M180 536 V610" marker-end="url(#arith-arrow-mobile-04-5)" />
          </g>
          <g class="wire-junctions">
            <circle cx="48" cy="145" r="5" />
            <circle cx="48" cy="340" r="5" />
            <circle cx="48" cy="505" r="5" />
          </g>
          <g class="wire-labels">
            <text x="57" y="96">x=3</text>
            <text x="62" y="137">x=3</text>
            <text x="62" y="218">x=3</text>
            <text x="62" y="333">x=3</text>
            <text x="62" y="498">x=3</text>
            <text x="194" y="265">t=9</text>
            <text x="194" y="429">s=27</text>
            <text x="232" y="484">c=5</text>
            <text x="194" y="582">y=35</text>
          </g>
          <g class="input-node">
            <rect x="120" y="18" width="160" height="58" rx="10" />
            <text x="137" y="43">x=3</text>
            <text x="137" y="64">{{ t('秘密入力', 'private input') }}</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="180" r="36" />
            <text class="gate-id" x="180" y="169">G₁</text>
            <text class="gate-op" x="180" y="198">×</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="340" r="36" />
            <text class="gate-id" x="180" y="329">G₂</text>
            <text class="gate-op" x="180" y="358">×</text>
          </g>
          <g class="gate-node">
            <circle cx="180" cy="500" r="36" />
            <text class="gate-id" x="180" y="489">G₃</text>
            <text class="gate-op" x="180" y="518">+</text>
          </g>
          <g class="constant-node">
            <rect x="300" y="475" width="100" height="50" rx="8" />
            <text x="337" y="506">5</text>
          </g>
          <g class="output-node">
            <rect x="110" y="610" width="140" height="58" rx="10" />
            <text x="128" y="635">y=35</text>
            <text x="128" y="656">{{ t('公開出力', 'public output') }}</text>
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
figcaption{display:flex;flex-wrap:wrap;gap:10px;align-items:baseline;margin-bottom:18px;line-height:1.6}figcaption span{white-space:nowrap;color:var(--aw-accent);font:700 16px/1.5 monospace}.worked-lane{padding:16px;border:1px solid var(--aw-line);border-radius:12px;background:var(--aw-card);margin-top:14px}.worked-lane h3{margin:0 0 8px;border:0;font-size:16px;line-height:1.6}.worked-lane p{font-size:14px;line-height:1.75;margin:8px 0}.circuit-visual{width:100%;max-width:100%}.circuit-desktop,.circuit-mobile{display:block;width:100%;height:auto}.circuit-mobile{display:none;max-width:460px;margin:8px auto}.wires path{fill:none;stroke:var(--aw-accent);stroke-width:2.5}.arrow-head{fill:var(--aw-accent)}.wire-labels{fill:var(--aw-accent);font:700 19px ui-monospace,monospace;paint-order:stroke;stroke:var(--aw-card);stroke-width:7px;stroke-linejoin:round}.input-node rect,.output-node rect,.constant-node rect{fill:var(--aw-bg);stroke:var(--aw-line);stroke-width:2}.input-node text,.output-node text,.constant-node text{fill:var(--aw-ink);font:600 17px system-ui,sans-serif}.gate-node circle{fill:var(--aw-bg);stroke:var(--aw-accent);stroke-width:2.5}.gate-node text{fill:var(--aw-ink);font:15px system-ui,sans-serif;text-anchor:middle}.gate-node .gate-id{fill:var(--aw-accent);font:600 15px ui-monospace,monospace}.gate-node .gate-op{fill:var(--aw-accent);font-size:34px;font-weight:700}.wire-junctions circle{fill:var(--aw-accent)}.translation-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:14px;margin-top:14px}.translation-card,.air-constraints{border-left:3px solid var(--aw-accent);padding:10px 12px;background:var(--aw-bg);border-radius:5px;min-width:0}.translation-card h4,.air-constraints h4{margin:0 0 6px;border:0;color:var(--aw-accent);font-size:15px}.translation-card p,.air-constraints p{margin:6px 0;font-size:14px;line-height:1.65}table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.55}caption{text-align:left;font-weight:600;color:var(--aw-accent);padding:4px 0 6px}th,td{border:1px solid var(--aw-line);padding:5px 7px;text-align:left}th{background:var(--aw-card)}.formula{margin:6px 0;padding:7px 9px;border-radius:5px;background:var(--aw-card);font:600 14px/1.55 ui-monospace,monospace;overflow-wrap:anywhere}.note{font-size:13px!important}.air-lane{border-top:3px solid var(--aw-accent)}.air-layout{display:grid;grid-template-columns:1.2fr 1fr;gap:16px;align-items:start}.trace-table{background:var(--aw-card)}
@media(min-width:768px){.wire-labels{font-size:28px}.input-node text,.output-node text,.constant-node text,.gate-node text{font-size:24px}.gate-node .gate-id{font-size:24px}.gate-node .gate-op{font-size:26px}}
@media(max-width:760px){.translation-grid,.air-layout{grid-template-columns:1fr}.arith-worked{padding:14px}.worked-lane{padding:12px}.circuit-desktop{display:none}.circuit-mobile{display:block}.circuit-mobile .wire-labels{font-size:22px;stroke-width:8px}.circuit-mobile .input-node text,.circuit-mobile .output-node text,.circuit-mobile .constant-node text{font-size:20px}.circuit-mobile .gate-node .gate-id{font-size:16px}.circuit-mobile .gate-node .gate-op{font-size:38px}}
</style>
