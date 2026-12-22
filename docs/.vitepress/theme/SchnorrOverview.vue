<script setup>
import ProtocolSequenceDiagram from './ProtocolSequenceDiagram.vue';
defineProps({ en: Boolean });
const actors = [
 {name:['証明者 P','Prover P'],role:['ウィットネスを秘密に保つ','Keeps the witness secret'],short:['P','P']},
 {name:['正直な検証者 V','Honest verifier V'],role:['指定された手順に従う','Follows the prescribed procedure'],short:['V','V']},
];
const events = [
 {kind:'action',actor:0,label:['新しい乱数を選び，コミットメント t を作る','Choose fresh randomness and compute commitment t']},
 {kind:'message',from:0,to:1,label:['① コミットメント t','① Commitment t']},
 {kind:'message',from:1,to:0,label:['② 指定集合から一様に選んだチャレンジ c','② Challenge c sampled uniformly from the specified set']},
 {kind:'action',actor:0,label:['ウィットネス，乱数，c を使って応答 s を計算する','Compute response s using the witness, randomness and c']},
 {kind:'message',from:0,to:1,label:['③ 応答 s','③ Response s']},
 {kind:'action',actor:1,label:['検証式を調べ，受理または拒否を決める','Check the verification equation and accept or reject']},
];
</script>

<template>
 <figure id="figure-02-2" class="schnorr-overview" aria-labelledby="caption-02-2">
  <figcaption id="caption-02-2"><span>{{ en ? 'Figure' : '図' }} 02-2： </span>{{ en ? 'Schnorr authentication protocol: who sends what, and when?' : 'Schnorr 認証プロトコル：誰が，何を，いつ送るか' }}</figcaption>
  <p class="public">{{ en ? 'Public: a value corresponding to the secret exponent. Only the prover knows the secret exponent (witness).' : '公開：秘密の指数に対応する値．秘密の指数 w（ウィットネス）は証明者だけが知っている．' }}</p>
  <ProtocolSequenceDiagram :actors="actors" :events="events" :en="en" :aria-label="en ? 'Schnorr authentication protocol sequence diagram' : 'Schnorr 認証プロトコルのシーケンス図'" />
  <p class="note">{{ en ? 'Only t, c and s cross the arrows; the secret exponent is not sent. The equations are derived in Section 4.1. Following the protocol still allows the verifier to record and analyze its view.' : '矢印で送るのは t，c，s であり，秘密の指数そのものは送らない．式の導出と性質は4.1節で詳しく扱う．正直な検証者も，自分が見た情報を記録して分析できる．' }}</p>
 </figure>
</template>

<style scoped>
.schnorr-overview{margin:28px 0;padding:20px;border:1px solid var(--vp-c-divider);border-radius:16px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1)}
figcaption{font-weight:700;font-size:1.1rem}.public{border-bottom:1px solid var(--vp-c-divider);padding-bottom:14px}.contrast{display:grid;grid-template-columns:1fr 1fr;gap:12px}.contrast>div{padding:14px;border:1px solid var(--vp-c-divider);border-radius:10px}.contrast b{font-size:.9rem}.contrast p{font-size:1.25rem;font-weight:700;margin:8px 0}.note{font-size:.9rem;line-height:1.8}.contrast small{line-height:1.7;display:block}@media(max-width:640px){.schnorr-overview{padding:14px}.contrast{grid-template-columns:1fr}}
figcaption span{font-size:16px}.schnorr-table{display:table!important;width:100%;font-size:16px;line-height:1.7}.schnorr-table caption{text-align:left;font-weight:700;margin:16px 0;caption-side:top}.schnorr-table td:nth-child(2){white-space:nowrap}@media(max-width:640px){.schnorr-table{min-width:440px}}
</style>
