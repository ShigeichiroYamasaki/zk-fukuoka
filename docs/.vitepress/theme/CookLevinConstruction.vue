<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-6" class="cook-levin-figure" aria-labelledby="cook-levin-caption">
    <figcaption id="cook-levin-caption">
      <span>{{ t('図 04-6', 'Figure 04-6') }}</span>
      <strong>{{ t('固定入力と受理計算を，充足可能性へ移す', 'Encode a fixed input and accepting computation as satisfiability') }}</strong>
    </figcaption>

    <p class="intro">
      {{ t('入力 x を固定し，候補ウィットネス w と検証器 V の計算履歴を論理式に符号化する．', 'Fix input x and encode a candidate witness w and verifier V’s computation history in a Boolean formula.') }}
    </p>

    <div class="instance-row">
      <section class="instance fixed-input">
        <span class="eyebrow">{{ t('固定する入力', 'Fixed input') }}</span>
        <strong class="math">x</strong>
        <p>{{ t('論理式 φₓ の作成時に値を固定する', 'Its value is fixed when constructing φₓ') }}</p>
      </section>
      <span class="join" aria-hidden="true">+</span>
      <section class="instance witness-input">
        <span class="eyebrow">{{ t('候補となるウィットネス', 'Candidate witness') }}</span>
        <strong class="math">w</strong>
        <p>{{ t('ビット値を論理式の変数にする', 'Its bits become variables in the formula') }}</p>
      </section>
    </div>

    <div class="down" aria-hidden="true">↓</div>

    <section class="verifier">
      <strong>{{ t('多項式時間検証器 V', 'Polynomial-time verifier V') }}</strong>
      <span class="math">V(x, w)</span>
      <p>{{ t('固定入力 x と候補 w を使い，受理するかを計算する', 'Uses fixed input x and candidate w to decide whether to accept') }}</p>
    </section>

    <div class="down" aria-hidden="true">↓</div>

      <section class="tableau" :aria-label="t('検証器の計算履歴', 'Verifier computation tableau')">
      <h3>{{ t('計算履歴：各行が一つの構成を表す', 'Computation tableau: each row represents one configuration') }}</h3>
      <p class="tableau-note">{{ t('各構成には，テープの内容，読み取り位置，制御状態を記録する．', 'A configuration records the tape contents, head position, and control state.') }}</p>
      <div class="tableau-rows">
        <div class="tableau-row">
          <b class="math">C₀</b>
          <span>{{ t('初期構成：固定入力 x と候補 w を設定', 'Initial configuration: set fixed input x and candidate w') }}</span>
        </div>
        <div class="tableau-row">
          <b class="math">C₁</b>
          <span>{{ t('検証器の一ステップ後の構成', 'Configuration after one verifier step') }}</span>
        </div>
        <div class="tableau-ellipsis" aria-hidden="true">⋮</div>
        <div class="tableau-row accepting-row">
          <b class="math">Cₜ</b>
          <span>{{ t('最終構成：受理状態', 'Final configuration: accepting state') }}</span>
        </div>
      </div>
    </section>

    <div class="down" aria-hidden="true">↓</div>

    <div class="conditions" :aria-label="t('論理式に符号化する三つの条件', 'Three conditions encoded in the formula')">
      <section class="condition">
        <b><span>1</span>{{ t('初期条件', 'Initial condition') }}</b>
        <p>{{ t('最初の構成が x と w から始まる', 'The first configuration starts with x and w') }}</p>
      </section>
      <section class="condition">
        <b><span>2</span>{{ t('遷移条件', 'Transition condition') }}</b>
        <p>{{ t('隣り合う各構成が V の正しい一ステップでつながる', 'Every adjacent pair follows one valid step of V') }}</p>
      </section>
      <section class="condition">
        <b><span>3</span>{{ t('受理条件', 'Acceptance condition') }}</b>
        <p>{{ t('最後の構成が受理状態である', 'The last configuration is accepting') }}</p>
      </section>
    </div>

    <div class="formula-box">
      <span class="eyebrow">{{ t('三つの条件をすべて満たす式を作る', 'Conjoin all three conditions into one formula') }}</span>
      <strong class="math">φₓ = Initₓ ∧ Step ∧ Accept</strong>
      <p>{{ t('x は式の構成時に固定され，w と計算履歴を表すビットが変数として残る．', 'The value of x is fixed during construction; the bits for w and the computation history remain variables.') }}</p>
    </div>

    <div class="equivalence-wide" :aria-label="t('φₓが充足可能であること，受理するウィットネスの存在，xがLに属することは同値', 'φₓ is satisfiable exactly when an accepting witness exists and x belongs to L')">
      <span class="math">φₓ は充足可能</span>
      <span class="iff" aria-hidden="true">⇔</span>
      <span>{{ t('ある w で V(x,w) が受理する', 'V accepts for some witness w') }}</span>
      <span class="iff" aria-hidden="true">⇔</span>
      <span class="math">x ∈ L</span>
    </div>
    <div class="equivalence-mobile" :aria-label="t('同値関係を二つに分けて表示', 'The equivalence is shown as two pairwise steps')">
      <div class="equivalence-pair">
        <span class="math">φₓ は充足可能</span>
        <span class="iff" aria-hidden="true">⇔</span>
        <span>{{ t('ある w で V(x,w) が受理する', 'V accepts for some witness w') }}</span>
      </div>
      <div class="equivalence-pair">
        <span>{{ t('ある w で V(x,w) が受理する', 'V accepts for some witness w') }}</span>
        <span class="iff" aria-hidden="true">⇔</span>
        <span class="math">x ∈ L</span>
      </div>
    </div>

    <p class="note">
      {{ t('検証器の実行時間が入力長の多項式で抑えられるため，計算履歴の行数と論理式の大きさも多項式で抑えられる．この図は構成を模式的に示す．', 'Because the verifier runs in polynomial time, the tableau has polynomially many rows and the formula has polynomial size. This figure is schematic.') }}
    </p>
  </figure>
</template>

<style scoped>
.cook-levin-figure{--cl-bg:var(--vp-c-bg-soft,#f3f7fc);--cl-card:var(--vp-c-bg,#fff);--cl-ink:var(--vp-c-text-1,#172d48);--cl-muted:var(--vp-c-text-2,#405570);--cl-line:var(--vp-c-divider,#91a7bf);--cl-accent:#07685f;box-sizing:border-box;width:100%;max-width:760px;margin:24px auto;padding:18px;border:1px solid var(--cl-line);border-radius:14px;background:var(--cl-bg);color:var(--cl-ink);font-size:15px;line-height:1.6;scroll-margin-top:100px}
:global(.dark) .cook-levin-figure{--cl-accent:#99ebd8}
.cook-levin-figure figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 8px;font-size:16px;line-height:1.55}
.cook-levin-figure figcaption span{flex:none;color:var(--cl-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.cook-levin-figure figcaption strong{font-size:16px}
.intro{margin:6px 0 12px}
.instance-row{display:grid;grid-template-columns:minmax(0,1fr) 28px minmax(0,1fr);align-items:stretch;gap:8px}
.instance,.verifier,.condition,.formula-box{min-width:0;padding:11px;border:1px solid var(--cl-line);border-radius:9px;background:var(--cl-card)}
.instance{display:grid;justify-items:center;gap:3px;text-align:center}
.fixed-input{border-top:3px solid var(--cl-accent)}
.witness-input{border-top:3px solid #9a6a20}
.eyebrow{color:var(--cl-muted);font-size:13px;line-height:1.45}
.instance strong{font-size:20px;color:var(--cl-accent)}
.instance p,.verifier p,.condition p,.formula-box p{margin:2px 0 0;font-size:14px;line-height:1.55}
.join{align-self:center;text-align:center;color:var(--cl-muted);font-size:23px}
.down{text-align:center;color:var(--cl-accent);font-size:22px;line-height:1.4}
.verifier{display:grid;justify-items:center;gap:4px;text-align:center}
.verifier strong{color:var(--cl-accent)}
.verifier .math{font-size:18px}
.tableau{padding:12px;border:1px solid var(--cl-line);border-radius:9px;background:var(--cl-card)}
.tableau h3{margin:0;color:var(--cl-accent);font-size:15px;line-height:1.5}
.tableau-note{margin:3px 0 9px;color:var(--cl-muted);font-size:13px;line-height:1.5}
.tableau-rows{display:grid;gap:5px}
.tableau-row{display:grid;grid-template-columns:54px minmax(0,1fr);align-items:center;gap:9px;padding:7px 9px;border:1px solid var(--cl-line);border-radius:7px;background:var(--cl-bg);font-size:14px;line-height:1.45}
.tableau-row b{text-align:center;color:var(--cl-accent);font-size:16px}
.accepting-row{border-color:var(--cl-accent)}
.tableau-ellipsis{text-align:center;color:var(--cl-muted);line-height:1}
.conditions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.condition b{display:flex;align-items:center;gap:7px;color:var(--cl-accent);font-size:14px;line-height:1.45}
.condition b span{display:grid;place-items:center;flex:none;width:21px;height:21px;border:1px solid var(--cl-accent);border-radius:50%;font:700 12px/1 monospace}
.condition p{font-size:13px}
.formula-box{display:grid;justify-items:center;gap:4px;text-align:center}
.formula-box .math{font-size:15px;line-height:1.6}
.equivalence-wide,.equivalence-pair{display:flex;justify-content:center;align-items:center;gap:7px 12px;padding:10px;border:1px solid var(--cl-accent);border-radius:9px;background:var(--cl-card);text-align:center;font-weight:700}
.equivalence-wide{flex-wrap:nowrap;margin-top:10px}
.equivalence-mobile{display:none}
.equivalence-wide>span,.equivalence-pair>span{min-width:0}
.iff{color:var(--cl-accent);font-size:20px}
.math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic}
.note{margin:10px 0 0;color:var(--cl-muted);font-size:13px;line-height:1.55}
@media(max-width:560px){.cook-levin-figure{padding:12px}.conditions{grid-template-columns:1fr}.condition{padding:9px}.instance-row{gap:5px}.instance{padding:8px 5px}.instance p{font-size:13px}.join{font-size:20px}.tableau-row{grid-template-columns:40px 1fr;padding:7px}.equivalence-wide{display:none}.equivalence-mobile{display:grid;gap:7px;margin-top:10px}.equivalence-pair{display:grid;grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr);gap:5px;padding:8px 6px;font-size:13px;line-height:1.45;overflow-wrap:anywhere}.equivalence-pair .iff{font-size:18px}.formula-box .math{font-size:14px}}
</style>
