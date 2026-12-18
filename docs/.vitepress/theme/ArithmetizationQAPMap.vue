<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-14" class="qap-map" aria-labelledby="qap-map-caption">
    <figcaption id="qap-map-caption">
      <span>{{ en ? 'Figure 04-14' : '図 04-14' }}</span>
      <strong>{{ t('図 04-12のR1CS行をQAPの整除性へつなぐ', 'Connect Figure 04-12’s R1CS rows to QAP divisibility') }}</strong>
    </figcaption>
    <p class="lead">{{ t('図 04-12と同じ割当 (1,3,9,27,35) を使う．制約行を評価点に移し，行ごとの検査値を補間多項式にまとめる．', 'Use the same assignment (1,3,9,27,35) as Figure 04-12. Map each constraint row to an evaluation point, then combine the row values into interpolation polynomials.') }}</p>

    <div class="table-wrap">
      <table>
        <caption>{{ t('回路の関係から，制約行と評価点へ', 'From circuit relations to constraint rows and evaluation points') }}</caption>
        <thead><tr><th>{{ t('図 04-12の対応・評価点', 'Circuit relation / point') }}</th><th class="math zk-math-label">𝒜(rᵢ)</th><th class="math zk-math-label">ℬ(rᵢ)</th><th class="math zk-math-label">𝒞(rᵢ)</th><th>{{ t('残差', 'Residual') }}</th></tr></thead>
        <tbody>
          <tr><th><span class="math zk-math-label">G₁：x·x=t</span><br><span class="point">1，r₁=1</span></th><td>3</td><td>3</td><td>9</td><td class="math zk-math-label">3·3−9=0</td></tr>
          <tr><th><span class="math zk-math-label">G₂：t·x=s</span><br><span class="point">2，r₂=2</span></th><td>9</td><td>3</td><td>27</td><td class="math zk-math-label">9·3−27=0</td></tr>
          <tr><th><span>{{ t('C₃：出力条件', 'C₃: output condition') }}</span><br><span class="point">3，r₃=3</span></th><td>35</td><td>1</td><td>35</td><td class="math zk-math-label">35·1−35=0</td></tr>
        </tbody>
      </table>
    </div>

    <div class="steps" :aria-label="t('QAPの構成手順', 'QAP construction steps')">
      <section class="step">
        <b>{{ t('1．各列を補間する', '1. Interpolate each column') }}</b>
        <p>{{ t('制約行の係数列を，指定した評価点で同じ値を取る多項式にする．割当 z との線形結合を取ると，行列積 A z，B z，C z の各成分が多項式の評価値として再現される．', 'Interpolate each coefficient column so it takes the row’s value at its assigned point. Taking a linear combination with z reproduces each component of A z, B z, and C z as a polynomial evaluation.') }}</p>
      </section>
      <section class="step">
        <b>{{ t('2．残差を一つの多項式にする', '2. Combine the residuals in one polynomial') }}</b>
        <div class="formula math zk-math-label">F(X)=𝒜(X)ℬ(X)−𝒞(X)</div>
        <p>{{ t('表の各点 rᵢ で F(rᵢ)=0 なら，対応するR1CSの各行の残差も0である．', 'If F(rᵢ)=0 at every point in the table, each corresponding R1CS row has zero residual.') }}</p>
      </section>
      <section class="step">
        <b>{{ t('3．全行の条件を整除性にまとめる', '3. Express all row conditions as divisibility') }}</b>
        <div class="formula math zk-math-label">Z(X)=(X−1)(X−2)(X−3)</div>
        <div class="formula math zk-math-label">F(X)=H(X)Z(X)</div>
        <p>{{ t('すべての制約点でFが0になることは，消失多項式ZがFを整除することと同値である．', 'F vanishes at all constraint points exactly when the vanishing polynomial Z divides F.') }}</p>
      </section>
    </div>
  </figure>
</template>

<style scoped>
.qap-map{--qm-bg:#f3f7fc;--qm-card:#fff;--qm-ink:#172d48;--qm-line:#91a7bf;--qm-accent:#07685f;box-sizing:border-box;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--qm-line);border-radius:14px;background:var(--qm-bg);color:var(--qm-ink)}
:global(.dark) .qap-map{--qm-bg:#19283b;--qm-card:#22364d;--qm-ink:#f1f6fc;--qm-line:#6f849d;--qm-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:9px;align-items:baseline;margin:0 0 10px;line-height:1.55;font-size:16px}
figcaption span{color:var(--qm-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.lead{margin:7px 0 12px;font-size:14px;line-height:1.65}
.table-wrap{max-width:100%;overflow-x:auto;border-radius:7px}
table{width:100%;border-collapse:collapse;background:var(--qm-card);font-size:14px;line-height:1.5}
caption{padding:5px 0 7px;color:var(--qm-accent);font-weight:650;text-align:left}
th,td{padding:6px 5px;border:1px solid var(--qm-line);text-align:center;white-space:nowrap}
thead th{background:var(--qm-bg)}
tbody th{text-align:left}
.point{font-weight:400;font-size:14px}
.math{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic;font-size:14px}
.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px}
.step{min-width:0;padding:10px;border:1px solid var(--qm-line);border-radius:8px;background:var(--qm-card)}
.step>b{color:var(--qm-accent);font-size:14px;line-height:1.5}
.step p{margin:7px 0 0;font-size:14px;line-height:1.6}
.formula{margin-top:7px;padding:7px 5px;border-radius:5px;background:var(--qm-bg);font-size:14px;text-align:center;overflow-wrap:anywhere}
@media(max-width:680px){.qap-map{padding:12px}.steps{grid-template-columns:1fr}.step{padding:9px}th,td{padding:6px 4px}}
</style>
