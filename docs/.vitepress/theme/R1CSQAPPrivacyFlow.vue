<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-9" class="r1cs-qap-privacy" aria-labelledby="r1cs-qap-privacy-caption">
    <figcaption id="r1cs-qap-privacy-caption">
      <span>{{ t('図 04-9', 'Figure 04-9') }}</span>
      <strong>{{ t('割当ベクトル，秘密のウィットネス，QAPの役割', 'Assignment vector, private witness, and the role of QAP') }}</strong>
    </figcaption>

    <p class="lead">
      {{ t('公開された制約系に対し，証明者は完全な割当を内部で作る．QAPは検査条件をまとめ，ゼロ知識証明方式が秘密値を開示しない証明を作る．', 'For a public constraint system, the prover forms a complete assignment internally. QAP combines the checks; a zero-knowledge proof system produces a proof without disclosing private values.') }}
    </p>

    <div class="data-grid">
      <section class="card public">
        <h3>{{ t('公開情報（通常の設定）', 'Public information (usual setting)') }}</h3>
        <p>{{ t('制約系 R1CS（行列 A，B，C）', 'Constraint system R1CS (matrices A, B, C)') }}</p>
        <p>{{ t('公開入力 x', 'Public input x') }}</p>
      </section>
      <section class="card private">
        <h3>{{ t('証明者が秘密に保つ情報', 'Information kept private by the prover') }}</h3>
        <p>{{ t('ウィットネス w：秘密入力と計算途中の補助値', 'Witness w: private inputs and auxiliary intermediate values') }}</p>
      </section>
    </div>

    <div class="flow-arrow" aria-hidden="true">↓</div>

    <section class="card assignment">
      <h3>{{ t('証明者が内部で作る完全な割当ベクトル', 'Complete assignment vector formed internally by the prover') }}</h3>
      <p class="math">z = (1, x, w)</p>
      <p>{{ t('R1CSの全制約が成り立つかをこの割当で調べる．ここで具体的なベクトルを作ることと，検証者に開示することは別である．', 'The prover checks all R1CS constraints against this assignment. Forming the concrete vector and disclosing it to the verifier are separate actions.') }}</p>
    </section>

    <div class="routes">
      <section class="route direct">
        <h3>{{ t('割当をそのまま渡す場合', 'If the assignment is sent directly') }}</h3>
        <div class="route-step">z を検証者へ送る</div>
        <div class="flow-arrow" aria-hidden="true">↓</div>
        <div class="route-result">
          <b>{{ t('検証者が全行を直接検査', 'Verifier checks every row directly') }}</b>
          <span>{{ t('w の秘密値も見えてしまう', 'The private values in w are exposed') }}</span>
        </div>
      </section>

      <section class="route proof">
        <h3>{{ t('ゼロ知識証明を使う場合', 'If a zero-knowledge proof is used') }}</h3>
        <div class="route-step">
          <b>QAP</b>
          <span>{{ t('R1CSの各行の検査を，多項式の整除性条件へまとめる', 'Combines the R1CS row checks into a polynomial divisibility condition') }}</span>
          <span class="math">𝒜(X)ℬ(X) − 𝒞(X) = H(X)Z(X)</span>
        </div>
        <div class="flow-arrow" aria-hidden="true">↓</div>
        <div class="route-step">
          <b>{{ t('証明方式', 'Proof system') }}</b>
          <span>{{ t('QAPの関係を使って証明 π を作る．秘匿性はQAP単独ではなく，証明方式のゼロ知識性が担う．', 'Uses the QAP relation to create proof π. Privacy comes from the proof system’s zero-knowledge property, not from QAP alone.') }}</span>
        </div>
        <div class="flow-arrow" aria-hidden="true">↓</div>
        <div class="route-result">
          <b>{{ t('検証者は公開情報と π を検査', 'Verifier checks public information and π') }}</b>
          <span>{{ t('z や w を受け取らずに，条件を満たす割当の存在を確認する', 'Checks that a satisfying assignment exists without receiving z or w') }}</span>
        </div>
      </section>
    </div>

    <p class="takeaway">
      {{ t('要点：R1CSは「どの割当が正しいか」を定める．QAPはその制約検査を多項式でまとめる．ウィットネスを開示せずに証明できる性質は，ゼロ知識証明方式が保証する．', 'In short: R1CS specifies which assignments are valid. QAP combines those checks using polynomials. The zero-knowledge proof system provides a proof without revealing the witness.') }}
    </p>
  </figure>
</template>

<style scoped>
.r1cs-qap-privacy{--rq-bg:#f3f7fc;--rq-card:#fff;--rq-ink:#172d48;--rq-line:#91a7bf;--rq-accent:#07685f;--rq-private:#8b5c13;box-sizing:border-box;max-width:760px;margin:24px auto;padding:16px;border:1px solid var(--rq-line);border-radius:14px;background:var(--rq-bg);color:var(--rq-ink);scroll-margin-top:100px}
:global(.dark) .r1cs-qap-privacy{--rq-bg:#19283b;--rq-card:#22364d;--rq-ink:#f1f6fc;--rq-line:#6f849d;--rq-accent:#99ebd8;--rq-private:#f2c36f}
figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 9px;font-size:16px;line-height:1.55}
figcaption span{flex:none;color:var(--rq-accent);font:700 15px/1.5 monospace;white-space:nowrap}
figcaption strong{font-size:16px}
.lead{margin:7px 0 12px;font-size:14px;line-height:1.65}
.data-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.card,.route{min-width:0;padding:11px;border:1px solid var(--rq-line);border-radius:9px;background:var(--rq-card);font-size:14px;line-height:1.6}
h3{margin:0 0 5px;border:0;color:var(--rq-accent);font-size:15px;line-height:1.5}
.private h3{color:var(--rq-private)}
.card p{margin:4px 0}
.assignment{text-align:center}
.assignment h3{margin-bottom:4px}
.math{font-family:var(--zk-math-font-family,"Cambria Math","STIX Two Math","Latin Modern Math",serif);font-style:italic}
.assignment .math{margin:2px 0 5px;font-size:18px}
.flow-arrow{height:25px;color:var(--rq-accent);font-size:22px;line-height:25px;text-align:center}
.routes{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:10px;margin-top:10px;align-items:stretch}
.route{padding:11px}
.route h3{margin-bottom:8px}
.route-step,.route-result{display:grid;gap:4px;align-content:center;min-height:54px;padding:8px;border:1px solid var(--rq-line);border-radius:7px;background:var(--rq-bg);text-align:center}
.route-step b,.route-result b{color:var(--rq-accent);font-size:14px}
.direct .route-result{border-color:var(--rq-private)}
.direct .route-result b,.direct .route-result span{color:var(--rq-private)}
.proof .route-step .math{overflow-wrap:anywhere;font-size:14px}
.takeaway{margin:11px 0 0;padding:9px;border-left:3px solid var(--rq-accent);background:var(--rq-card);font-size:14px;font-weight:600;line-height:1.65}
@media(max-width:620px){.r1cs-qap-privacy{padding:12px}.data-grid,.routes{grid-template-columns:1fr}.card,.route{padding:10px}.assignment .math{font-size:17px}.route-step,.route-result{min-height:0}.takeaway{font-weight:500}}
</style>
