<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-6" class="cook-levin-figure" aria-labelledby="cook-levin-caption">
    <figcaption id="cook-levin-caption">
      <span>{{ t('図 04-6', 'Figure 04-6') }}</span>
      <strong>{{ t('非決定性チューリング機械の計算履歴', 'A computation tableau of a nondeterministic Turing machine') }}</strong>
    </figcaption>

    <p class="intro">
      {{ t('NPの検証器は，ウィットネス w を非決定的に選んでから V(x,w) を実行する機械として表せる．Cook–Levin定理では，固定した入力 x に対するその機械の受理計算を，ブール論理式の変数で表す．', 'An NP verifier can be represented by a machine that nondeterministically guesses a witness w and then runs V(x,w). The Cook–Levin theorem represents an accepting computation on a fixed input x with Boolean variables.') }}
    </p>

    <section class="machine-example" :aria-label="t('計算履歴を具体化する小さな機械の例', 'A small machine used to make the computation tableau concrete')">
      <h3>{{ t('例：空入力 ε で，0か1を選ぶ機械 M', 'Example: machine M chooses 0 or 1 on the empty input ε') }}</h3>
      <p>{{ t('状態 q0 で空白 □ を読み，セル0に0または1を非決定的に書き，状態 q1 で右へ進む．q1 は右側の空白を読み，左へ移動して状態 q2 になる．q2 は書いたビットを読み，1なら受理状態 qA，0なら拒否状態 qR に進む．M が受理するには，許された分岐のうち少なくとも一つが受理状態に到達すればよい．', 'In state q0, the machine reads a blank □ and nondeterministically writes 0 or 1 in cell 0, then moves right in state q1. State q1 reads the blank to the right and moves left into state q2. State q2 reads the chosen bit and enters qA if it is 1, or qR if it is 0. M accepts when at least one permitted branch reaches qA.') }}</p>
    </section>

    <section class="tableau" :aria-label="t('テープの各セルとヘッド位置・制御状態を並べた計算履歴', 'Computation tableau showing tape cells, head position, and control state')">
      <div class="tableau-heading">
        <div>
          <h3>{{ t('計算履歴（computation tableau）', 'Computation tableau') }}</h3>
          <p>{{ t('各行が一つの構成を表す．セル [q, a] は「そのセルに記号 a があり，読み取り位置がそこにあり，機械の状態が q」を表す．', 'Each row is one configuration. A cell [q, a] means that the tape symbol is a, the head reads this cell, and the machine is in state q.') }}</p>
        </div>
        <span class="blank-key">{{ t('□ は空白セル', '□ is a blank cell') }}</span>
      </div>

      <div class="initial-configuration">
        <div class="lane-title">{{ t('共通の初期構成 C₀', 'Shared initial configuration C₀') }}</div>
        <div class="config-line">
          <span class="row-label">C₀</span>
          <span class="tape-cell head-cell"><span class="state">q0</span><span class="symbol">□</span></span>
          <span class="tape-cell"><span class="symbol">□</span></span>
          <span class="tape-cell"><span class="symbol">□</span></span>
        </div>
        <div class="cell-indices"><span></span><span>0</span><span>1</span><span>2</span></div>
      </div>

      <div class="branch-intro"><span aria-hidden="true">↓</span>{{ t('ここで次の構成が二通りに分かれる', 'The next configuration can take either of two branches') }}<span aria-hidden="true">↓</span></div>

      <div class="branches">
        <section class="branch accepting-branch">
          <h4>{{ t('受理する分岐：1を選ぶ', 'Accepting branch: choose 1') }}</h4>
          <p class="transition">{{ t('1を書いて右へ移動', 'Write 1 and move right') }}</p>
          <div class="config-line">
            <span class="row-label">C₁</span>
            <span class="tape-cell"><span class="symbol">1</span></span>
            <span class="tape-cell head-cell"><span class="state">q1</span><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
          <p class="transition">{{ t('空白を読み，左へ移動', 'Read the blank and move left') }}</p>
          <div class="config-line">
            <span class="row-label">C₂</span>
            <span class="tape-cell head-cell"><span class="state">q2</span><span class="symbol">1</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
          <p class="transition">{{ t('1を読み，右へ移動して受理', 'Read 1, move right, and accept') }}</p>
          <div class="config-line final-config">
            <span class="row-label">C₃</span>
            <span class="tape-cell"><span class="symbol">1</span></span>
            <span class="tape-cell head-cell accepted-cell"><span class="state">qA</span><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
        </section>

        <section class="branch rejecting-branch">
          <h4>{{ t('拒否する分岐：0を選ぶ', 'Rejecting branch: choose 0') }}</h4>
          <p class="transition">{{ t('0を書いて右へ移動', 'Write 0 and move right') }}</p>
          <div class="config-line">
            <span class="row-label">C₁′</span>
            <span class="tape-cell"><span class="symbol">0</span></span>
            <span class="tape-cell head-cell"><span class="state">q1</span><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
          <p class="transition">{{ t('空白を読み，左へ移動', 'Read the blank and move left') }}</p>
          <div class="config-line">
            <span class="row-label">C₂′</span>
            <span class="tape-cell head-cell"><span class="state">q2</span><span class="symbol">0</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
          <p class="transition">{{ t('0を読み，右へ移動して拒否', 'Read 0, move right, and reject') }}</p>
          <div class="config-line final-config">
            <span class="row-label">C₃′</span>
            <span class="tape-cell"><span class="symbol">0</span></span>
            <span class="tape-cell head-cell rejected-cell"><span class="state">qR</span><span class="symbol">□</span></span>
            <span class="tape-cell"><span class="symbol">□</span></span>
          </div>
        </section>
      </div>

      <p class="tableau-note">{{ t('表の一つ一つのセルが論理式の変数で表される．受理する分岐では，初期構成・各一ステップの遷移・最終受理状態がすべて整合する．論理式は，分岐の全てを受理させるのではなく，少なくとも一つの受理計算履歴が存在することを表す．', 'Each tableau cell is represented by Boolean variables. In the accepting branch, the initial configuration, every single-step transition, and the final accepting state are consistent. The formula requires at least one accepting history, not that every branch accepts.') }}</p>
    </section>

    <div class="formula-link">
      <span class="math">φₓ は充足可能</span>
      <span class="iff" aria-hidden="true">⇔</span>
      <span>{{ t('入力 x に対する M の受理分岐が存在する', 'M has an accepting branch on input x') }}</span>
      <span class="iff" aria-hidden="true">⇔</span>
      <span class="math">x ∈ L</span>
    </div>
  </figure>
</template>

<style scoped>
.cook-levin-figure{--cl-bg:var(--vp-c-bg-soft,#f3f7fc);--cl-card:var(--vp-c-bg,#fff);--cl-ink:var(--vp-c-text-1,#172d48);--cl-muted:var(--vp-c-text-2,#405570);--cl-line:var(--vp-c-divider,#91a7bf);--cl-accent:#07685f;box-sizing:border-box;width:100%;max-width:760px;margin:24px auto;padding:18px;border:1px solid var(--cl-line);border-radius:14px;background:var(--cl-bg);color:var(--cl-ink);font-size:15px;line-height:1.55;scroll-margin-top:100px}
:global(.dark) .cook-levin-figure{--cl-accent:#99ebd8}
.cook-levin-figure *{box-sizing:border-box;min-width:0}
.cook-levin-figure figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 8px;font-size:16px;line-height:1.5}
.cook-levin-figure figcaption span{flex:none;color:var(--cl-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.cook-levin-figure figcaption strong{font-size:16px}
.intro{margin:6px 0 12px}
.machine-example,.tableau{padding:12px;border:1px solid var(--cl-line);border-radius:9px;background:var(--cl-card)}
.machine-example h3,.tableau h3{margin:0;color:var(--cl-accent);font-size:15px;line-height:1.5}
.machine-example p{margin:4px 0 0;font-size:14px;line-height:1.55}
.tableau{margin-top:11px}
.tableau-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:8px 14px;margin-bottom:10px}
.tableau-heading p{margin:3px 0 0;color:var(--cl-muted);font-size:13px;line-height:1.5}
.blank-key{flex:none;padding:4px 7px;border:1px solid var(--cl-line);border-radius:6px;color:var(--cl-muted);font-size:12px;white-space:nowrap}
.initial-configuration{max-width:430px;margin:0 auto;padding:9px;border:1px solid var(--cl-line);border-radius:8px;background:var(--cl-bg)}
.lane-title{text-align:center;margin-bottom:6px;font-size:13px;font-weight:700}
.config-line,.cell-indices{display:grid;grid-template-columns:34px repeat(3,minmax(0,1fr));gap:4px;align-items:stretch}
.row-label{display:grid;place-items:center;color:var(--cl-muted);font:700 12px/1.2 monospace}
.tape-cell{display:flex;min-height:45px;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--cl-line);border-radius:5px;background:var(--cl-card)}
.tape-cell .state{color:var(--cl-accent);font:700 10px/1.15 ui-monospace,monospace;overflow-wrap:anywhere;text-align:center}
.tape-cell .symbol{font:italic 17px/1.15 Georgia,serif}
.head-cell{border:2px solid var(--cl-accent);background:color-mix(in srgb,var(--cl-accent) 9%,var(--cl-card))}
.accepted-cell{border-style:double;border-width:3px}
.rejected-cell{border-style:dashed}
.cell-indices{margin-top:3px;color:var(--cl-muted);text-align:center;font-size:11px;line-height:1.2}
.branch-intro{display:flex;justify-content:center;align-items:center;gap:16px;margin:5px 0;color:var(--cl-accent);font-size:13px;font-weight:700;text-align:center}
.branch-intro span{font-size:20px;line-height:1}
.branches{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.branch{padding:9px;border:1px solid var(--cl-line);border-radius:8px;background:var(--cl-bg)}
.branch h4{margin:0 0 5px;font-size:14px;line-height:1.4}
.accepting-branch h4{color:var(--cl-accent)}
.rejecting-branch h4{color:var(--cl-muted)}
.transition{margin:4px 0 2px;color:var(--cl-muted);font-size:12px;line-height:1.35;text-align:center}
.transition::after{content:" ↓";display:block;color:var(--cl-accent);font-size:16px;line-height:1.1}
.final-config{margin-top:1px}
.tableau-note{margin:9px 0 0;color:var(--cl-muted);font-size:13px;line-height:1.5}
.formula-link{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 10px;margin-top:10px;padding:10px;border:1px solid var(--cl-accent);border-radius:9px;background:var(--cl-card);text-align:center;font-weight:700}
.formula-link .math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic}
.iff{color:var(--cl-accent);font-size:19px}
@media(max-width:560px){.cook-levin-figure{padding:12px}.tableau-heading{display:block}.blank-key{display:inline-block;margin-top:5px}.branches{grid-template-columns:1fr}.branch{padding:9px}.config-line,.cell-indices{grid-template-columns:30px repeat(3,minmax(0,1fr));gap:3px}.tape-cell{min-height:42px}.tape-cell .state{font-size:10px}.formula-link{gap:4px 7px;padding:8px;font-size:14px}.iff{font-size:17px}}
</style>
