<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-11" class="r1cs-qap-sequence" aria-labelledby="r1cs-qap-sequence-caption">
    <figcaption id="r1cs-qap-sequence-caption">
      <span>{{ t('図 04-11', 'Figure 04-11') }}</span>
      <strong>{{ t('証明者がウィットネスを保ち，QAPに基づく証明を検証者へ渡す流れ', 'The prover keeps the witness and sends a QAP-based proof to the verifier') }}</strong>
    </figcaption>

    <p class="lead">
      {{ t('R1CSは変数と制約の形を定める．証明者はその変数に値を割り当て，QAPで制約全体を一つの整除性条件にまとめる．検証者は割当ベクトルを受け取らず，その条件を証明する証明だけを検査する．', 'R1CS specifies variables and constraints. The prover assigns values to those variables and uses QAP to combine all constraints into one divisibility condition. The verifier receives no assignment vector and checks a proof of that condition.') }}
    </p>

    <div class="public-context">
      <strong>{{ t('両者が参照する公開情報', 'Public information available to both parties') }}</strong>
      <span>{{ t('R1CSの制約系，公開入力 x，証明方式の公開パラメータ', 'R1CS constraint system, public input x, and public parameters of the proof system') }}</span>
    </div>

    <div class="actors" aria-hidden="true">
      <div class="actor">{{ t('証明者', 'Prover') }}</div>
      <div class="actor">{{ t('検証者', 'Verifier') }}</div>
    </div>

    <div class="timeline" :aria-label="t('割当ベクトルの構成からQAPに基づく証明の検証までを示すシーケンス図', 'Sequence diagram from forming an assignment vector to verifying a QAP-based proof')">
      <span class="lifeline prover-line" aria-hidden="true"></span>
      <span class="lifeline verifier-line" aria-hidden="true"></span>

      <div class="event internal prover-action">
        <span class="execution-spec" aria-hidden="true"></span>
        <div class="action-card">
          <b><span class="actor-prefix">P</span> {{ t('証明者が値を割り当てる', 'The prover assigns values') }}</b>
          <span>{{ t('R1CSが定めた変数の順序に従い，証明者が完全な割当ベクトルを作る．', 'Following the variable order specified by R1CS, the prover forms the complete assignment vector.') }}</span>
          <span class="math">z = (1, x, w)</span>
          <span class="witness">{{ t('w：秘密入力と計算途中の補助値（証明者の内部に保持）', 'w: private inputs and intermediate auxiliary values (kept inside the prover)') }}</span>
        </div>
      </div>

      <div class="event internal prover-action">
        <span class="execution-spec" aria-hidden="true"></span>
        <div class="action-card">
          <b><span class="actor-prefix">P</span> {{ t('証明者がR1CSの制約をQAPにまとめる', 'The prover combines R1CS constraints into QAP') }}</b>
          <span>{{ t('zを使って全制約行を満たすことを表す多項式を作る．制約が成り立つと，残差多項式は消失多項式で整除される．', 'Using z, form polynomials representing all constraint rows. When the constraints hold, the residual polynomial is divisible by the vanishing polynomial.') }}</span>
          <span class="math equation">𝒜<sub>z</sub>(X)ℬ<sub>z</sub>(X) − 𝒞<sub>z</sub>(X) = H(X)Z(X)</span>
          <span class="small-note">{{ t('H(X)は商多項式，Z(X)は制約点の消失多項式である．', 'H(X) is the quotient polynomial; Z(X) is the vanishing polynomial of the constraint points.') }}</span>
        </div>
      </div>

      <div class="event message">
        <div class="message-label">
          <b>{{ t('P → V：ゼロ知識証明 π を送る', 'P → V: send zero-knowledge proof π') }}</b>
          <span>{{ t('z，w，多項式そのものは送らない', 'Do not send z, w, or the polynomials themselves') }}</span>
        </div>
        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="event internal verifier-action">
        <span class="execution-spec" aria-hidden="true"></span>
        <div class="action-card">
          <b><span class="actor-prefix">V</span> {{ t('検証者が公開情報と証明を検査する', 'The verifier checks the public information and proof') }}</b>
          <span class="math">Verify(vk, x, π)</span>
          <span>{{ t('検証者はQAP多項式や割当ベクトルを受け取らない．Groth16などの証明方式では，整除性に対応する関係を符号化した検証式でπを検査する．', 'The verifier receives neither the QAP polynomials nor the assignment vector. In systems such as Groth16, the verifier checks π using a verification equation that encodes the divisibility relation.') }}</span>
        </div>
      </div>
    </div>

    <div class="result">
      <strong>{{ t('受理が意味すること', 'What acceptance means') }}</strong>
      <span>{{ t('公開入力 x に対し，R1CS制約を満たすウィットネス w が存在することを，w自体を開示せずに確認した．', 'For public input x, the verifier accepts that a witness w satisfying the R1CS constraints exists, without learning w itself.') }}</span>
    </div>

    <p class="note">
      {{ t('QAPは制約の検査を整除性条件にまとめる表現であり，それだけで秘密を隠すものではない．秘密のウィットネスを明かさずに検証できる性質は，QAPを利用するゼロ知識証明方式が与える．また，検証者が多項式の整除を直接計算するのではなく，その関係を符号化した証明を検査する．', 'QAP represents the constraint checks as a divisibility condition; QAP alone does not hide secrets. A zero-knowledge proof system using QAP enables verification without revealing the witness. The verifier does not directly compute polynomial divisibility; it checks a proof that encodes this relation.') }}
    </p>
  </figure>
</template>

<style scoped>
.r1cs-qap-sequence{--rq-bg:#f3f7fc;--rq-card:#fff;--rq-ink:#172d48;--rq-line:#71869e;--rq-accent:#07685f;--rq-private:#8b5c13;box-sizing:border-box;max-width:760px;margin:24px auto;padding:16px;border:1px solid var(--rq-line);border-radius:14px;background:var(--rq-bg);color:var(--rq-ink);font-size:15px;line-height:1.55;scroll-margin-top:100px}
:global(.dark) .r1cs-qap-sequence{--rq-bg:#19283b;--rq-card:#22364d;--rq-ink:#f1f6fc;--rq-line:#8ca1b8;--rq-accent:#99ebd8;--rq-private:#f2c36f}
figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 9px;font-size:16px;line-height:1.55}
figcaption span{flex:none;color:var(--rq-accent);font:700 15px/1.5 monospace;white-space:nowrap}
figcaption strong{font-size:16px}
.lead{margin:7px 0 11px;font-size:14px;line-height:1.65}
.public-context{display:grid;gap:3px;margin:0 0 12px;padding:9px 12px;border:1px solid var(--rq-line);border-radius:8px;background:var(--rq-card);text-align:center;font-size:14px}
.public-context strong{color:var(--rq-accent)}
.actors{display:grid;grid-template-columns:1fr 1fr;text-align:center}
.actor{justify-self:center;min-width:120px;padding:7px 14px;border:1px solid var(--rq-line);border-radius:8px;background:var(--rq-card);font-weight:700}
.timeline{position:relative;margin-top:8px;isolation:isolate}
.lifeline{position:absolute;z-index:-1;top:0;bottom:0;width:2px;background:var(--rq-line)}
.prover-line{left:25%}.verifier-line{left:75%}
.event{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:14px;min-width:0;padding:8px 0}
.event.internal{padding-top:50px}.execution-spec{position:absolute;z-index:1;top:8px;width:18px;height:36px;box-sizing:border-box;border:2px solid var(--rq-accent);border-radius:2px;background:var(--rq-card);transform:translateX(-50%)}.prover-action .execution-spec{left:25%}.verifier-action .execution-spec{left:75%}
.action-card{display:grid;gap:5px;min-width:0;padding:10px 11px;border:1px solid var(--rq-line);border-radius:9px;background:var(--rq-card);font-size:14px;line-height:1.6}
.action-card b{color:var(--rq-accent)}
.actor-prefix{display:inline-block;margin-right:4px;padding:0 5px;border-radius:4px;background:var(--rq-bg);color:var(--rq-accent);font-weight:800}
.prover-action .action-card{grid-column:1}
.verifier-action .action-card{grid-column:2}
.math{font-family:var(--zk-math-font-family,"Cambria Math","STIX Two Math","Latin Modern Math",serif);font-style:italic;overflow-wrap:anywhere}
.action-card>.math{font-size:17px;text-align:center}
.action-card>.equation{font-size:18px}
.witness{padding:5px 7px;border-left:3px solid var(--rq-private);background:var(--rq-bg);color:var(--rq-private);font-size:13px}
.small-note{color:var(--rq-ink);font-size:12px}
.message{display:block;min-height:92px;padding:8px 0 4px}
.message-label{position:relative;z-index:1;display:grid;gap:2px;width:max-content;max-width:70%;margin:0 auto;padding:4px 10px;background:var(--rq-bg);text-align:center;font-size:14px;line-height:1.5}
.message-label b{color:var(--rq-accent)}
.message-label span{font-size:13px}
.arrow{position:absolute;left:25%;right:25%;top:67px;border-top:2px solid var(--rq-accent)}
.arrow::after{position:absolute;top:-6px;right:-1px;width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-left:9px solid var(--rq-accent);content:""}
.result{display:grid;gap:3px;margin-top:8px;padding:10px 12px;border-left:4px solid var(--rq-accent);border-radius:6px;background:var(--rq-card);font-size:14px;line-height:1.6}
.result strong{color:var(--rq-accent)}
.note{margin:10px 0 0;font-size:13px;line-height:1.65}
@media(max-width:560px){.r1cs-qap-sequence{padding:12px;font-size:14px}.public-context{font-size:13px}.actor{min-width:0;padding:6px 9px;font-size:14px}.timeline{padding-left:22px}.lifeline{left:9px;width:2px}.prover-line,.verifier-line{display:none}.event{grid-template-columns:1fr;gap:8px}.event.internal{padding-top:46px}.execution-spec,.prover-action .execution-spec,.verifier-action .execution-spec{left:10px;width:16px;height:32px}.action-card,.prover-action .action-card,.verifier-action .action-card{grid-column:1;margin:0}.action-card{padding:8px;font-size:13px}.action-card>.equation{font-size:15px}.action-card>.math{font-size:15px}.witness{font-size:12px}.small-note{font-size:11px}.message{min-height:104px;padding-left:0}.message-label{max-width:92%;font-size:13px}.message-label span{font-size:12px}.arrow{top:76px;left:0;right:0}.result{font-size:13px}.note{font-size:12px}}
@media(max-width:390px){.action-card{font-size:12px}.event{gap:5px}.action-card>.equation{font-size:13px}.public-context{overflow-wrap:anywhere}}
</style>
