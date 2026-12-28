<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-13" class="iop-sequence" aria-labelledby="iop-sequence-caption">
    <figcaption id="iop-sequence-caption">
      <span>{{ t('図 04-13', 'Figure 04-13') }}</span>
      <strong>{{ t('表の固定，チャレンジ，低次数検査の順序', 'Order of table binding, challenges, and low-degree testing') }}</strong>
    </figcaption>

    <div class="actors" aria-hidden="true">
      <div class="actor">{{ t('証明者', 'Prover') }}</div>
      <div class="actor">{{ t('検証者', 'Verifier') }}</div>
    </div>

    <div class="sequence" :aria-label="t('証明者と検証者の対話の順序', 'Interactive prover–verifier message order')">
      <span class="lifeline prover-line" aria-hidden="true"></span>
      <span class="lifeline verifier-line" aria-hidden="true"></span>

      <div class="message to-right">
        <p><b>P</b> · {{ t('拡大評価領域上のトレース表を固定する C', 'Commit to the trace table over the extended domain: C') }}<sub>T</sub></p>
        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="message to-left">
        <p><b>V</b> · {{ t('制約をまとめるランダム係数 ρ を送る', 'Send random coefficients ρ for combining constraints') }}</p>
        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="message to-right">
        <p><b>P</b> · {{ t('合成多項式 Q', 'Commit to the composition polynomial Q') }}<sub>comp</sub>{{ t(' の拡大評価表を固定する C', ' evaluation table over the extended domain: C') }}<sub>Q</sub></p>
        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="fri-loop">
        <p class="loop-title">{{ t('FRIの各フォールディング反復', 'Repeat for each FRI folding round') }}</p>
        <div class="message to-left">
          <p><b>V</b> · {{ t('ランダムなフォールディング係数 β', 'Random folding challenge β') }}<sub>i</sub></p>
          <span class="arrow" aria-hidden="true"></span>
        </div>
        <div class="message to-right">
          <p><b>P</b> · {{ t('次の折り畳み表を固定する C', 'Commit to the next folded table: C') }}<sub>i+1</sub></p>
          <span class="arrow" aria-hidden="true"></span>
        </div>
      </div>

      <div class="message to-left">
        <p><b>V</b> · {{ t('制約検査点 ξ', 'Constraint-check points ξ') }}<sub>j</sub> {{ t('∈ D', '∈ D') }}<sub>ext</sub>∖D；FRI {{ t('照会点 η', 'query points η') }}<sub>j</sub> ∈ D<sub>ext</sub></p>
        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="message to-right">
        <p><b>P</b> · {{ t('指定位置の値，Merkle認証パス，FRIの最終応答', 'Queried values, Merkle authentication paths, and final FRI response') }}</p>
        <span class="arrow" aria-hidden="true"></span>
      </div>
      <div class="verification internal-verification">
        <span class="execution-spec" aria-hidden="true"></span>
        <strong><b>V</b> · {{ t('検証者が確かめること', 'Verifier checks') }}</strong>
        <span>{{ t('開示値が固定した表に属すること，制約との整合性，評価表が次数上限以下の多項式に近いこと', 'Openings match the committed tables, satisfy the constraints, and are close to a polynomial within the degree bound') }}</span>
      </div>
    </div>

    <p class="note">{{ t('これは対話型IOPの概念図である．実際のFRIでは各反復の内部にも応答があるため，ここでは詳細を省略した．非対話型の構成では，Fiat–Shamir変換が直前までの対話記録からチャレンジを導く．', 'This is a conceptual IOP sequence. Each FRI round has additional messages, omitted here. In a non-interactive construction, the Fiat–Shamir transform derives challenges from the preceding transcript.') }}</p>
  </figure>
</template>

<style scoped>
.iop-sequence{--seq-bg:#f3f7fc;--seq-card:#fff;--seq-ink:#172d48;--seq-line:#71869e;--seq-accent:#07685f;box-sizing:border-box;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--seq-line);border-radius:14px;background:var(--seq-bg);color:var(--seq-ink);font-size:15px;line-height:1.55}
:global(.dark) .iop-sequence{--seq-bg:#19283b;--seq-card:#22364d;--seq-ink:#f1f6fc;--seq-line:#8ca1b8;--seq-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline;margin:0 0 13px;font-size:16px}
figcaption span{flex:none;color:var(--seq-accent);font:700 15px/1.5 monospace;white-space:nowrap}
figcaption strong{font-size:16px}
.actors{display:grid;grid-template-columns:1fr 1fr;gap:0;text-align:center}
.actor{justify-self:center;min-width:120px;padding:7px 15px;border:1px solid var(--seq-line);border-radius:8px;background:var(--seq-card);font-weight:700}
.sequence{position:relative;margin-top:9px;isolation:isolate}
.lifeline{position:absolute;z-index:-1;top:0;bottom:0;width:2px;background:var(--seq-line);opacity:.9}
.prover-line{left:25%}.verifier-line{left:75%}
.message{position:relative;display:flex;justify-content:center;min-height:70px;box-sizing:border-box;padding:8px 0 27px}
.message p{position:relative;z-index:1;box-sizing:border-box;max-width:96%;margin:0;padding:2px 8px;background:var(--seq-bg);text-align:center;overflow-wrap:anywhere}
.message b{color:var(--seq-accent)}
.arrow{position:absolute;left:25%;right:25%;bottom:15px;border-top:2px solid var(--seq-accent)}
.arrow::after{position:absolute;top:-6px;width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;content:""}
.to-right .arrow::after{right:-1px;border-left:8px solid var(--seq-accent)}
.to-left .arrow::after{left:-1px;border-right:8px solid var(--seq-accent)}
.fri-loop{position:relative;margin:2px 5% 6px;padding:24px 0 0;border:1px dashed var(--seq-line);border-radius:10px}
.loop-title{position:absolute;top:-12px;left:50%;max-width:90%;margin:0;padding:2px 8px;transform:translateX(-50%);background:var(--seq-bg);color:var(--seq-ink);font-size:14px;font-weight:650;text-align:center}
.verification{display:grid;gap:4px}.internal-verification{position:relative;grid-template-columns:1fr 1fr;margin-top:0;padding:50px 0 8px}.internal-verification .execution-spec{position:absolute;top:7px;left:75%;width:18px;height:36px;box-sizing:border-box;transform:translateX(-50%);border:2px solid var(--seq-accent);border-radius:2px;background:var(--seq-card)}.internal-verification strong,.internal-verification>span:last-child{grid-column:2;justify-self:center;max-width:100%;padding:3px 8px;background:var(--seq-bg);text-align:center;overflow-wrap:anywhere}.internal-verification strong{color:var(--seq-accent)}
.note{margin:10px 0 0;font-size:14px;line-height:1.6}
@media(max-width:520px){.iop-sequence{padding:12px;font-size:14px}.actor{min-width:0;padding:6px 10px;font-size:14px}.message{min-height:78px;padding-bottom:27px}.message p{max-width:100%;font-size:14px}.fri-loop{margin-right:2%;margin-left:2%}.loop-title{font-size:13px}.internal-verification{grid-template-columns:1fr;padding-top:44px}.internal-verification .execution-spec{left:50%;height:30px}.internal-verification strong,.internal-verification>span:last-child{grid-column:1}.note{font-size:13px}}
</style>
