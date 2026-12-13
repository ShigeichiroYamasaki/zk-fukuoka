<script setup>
import ProtocolSequenceDiagram from './ProtocolSequenceDiagram.vue';

defineProps({ en: Boolean });

const actors = [
  { name: ['証明者 P', 'Prover P'], role: ['乱数 Rₚ を使う', 'Uses randomness Rₚ'], short: ['P', 'P'] },
  { name: ['検証者 V', 'Verifier V'], role: ['乱数 Rᵥ を使う', 'Uses randomness Rᵥ'], short: ['V', 'V'] },
];

const interactiveEvents = [
  { kind: 'action', actor: 0, label: ['x，w，乱数 Rₚ から最初のメッセージ M を作る', 'Create the first message M from x, w and randomness Rₚ'] },
  { kind: 'message', from: 0, to: 1, label: ['最初のメッセージ M', 'Initial message M'] },
  { kind: 'action', actor: 1, label: ['x，M と新しい乱数 Rᵥ からチャレンジ C を選ぶ', 'Choose challenge C from x, M and fresh randomness Rᵥ'] },
  { kind: 'message', from: 1, to: 0, label: ['チャレンジ C', 'Challenge C'] },
  { kind: 'action', actor: 0, label: ['x，w，M，C から応答 Z を作る', 'Create response Z from x, w, M and C'] },
  { kind: 'message', from: 0, to: 1, label: ['応答 Z', 'Response Z'] },
  { kind: 'action', actor: 1, label: ['検証者のビュー=(x,Rᵥ,M,C,Z,判定) を記録する', 'Record the verifier’s view=(x,Rᵥ,M,C,Z,decision)'] },
];

const fiatShamirEvents = [
  { kind: 'action', actor: 0, label: ['最初のメッセージ M を作る', 'Create the initial message M'] },
  { kind: 'action', actor: 0, label: ['C=H(文脈,x,M) を計算する', 'Compute C=H(context,x,M)'] },
  { kind: 'action', actor: 0, label: ['乱数 Rₚ と C から応答 Z を作る', 'Create response Z from randomness Rₚ and C'] },
  { kind: 'message', from: 0, to: 1, label: ['証明 π=(M,Z)', 'Proof π=(M,Z)'] },
  { kind: 'action', actor: 1, label: ['同じ入力から C を再計算し，π を検証する', 'Recompute C from the same input and verify π'] },
];
</script>

<template>
  <div class="protocol-comparison">
    <section>
      <h4>{{ en ? 'Interactive proof' : '対話型証明' }}</h4>
      <p>{{ en ? 'The challenge travels from V to P; the transcript records the verifier’s randomness and view.' : 'チャレンジは V から P へ送られる．対話の記録には，検証者の乱数とビューが含まれる．' }}</p>
      <ProtocolSequenceDiagram :actors="actors" :events="interactiveEvents" :en="en" :aria-label="en ? 'Interactive proof sequence diagram' : '対話型証明のシーケンス図'" />
    </section>
    <section>
      <h4>{{ en ? 'After the Fiat–Shamir transform' : 'Fiat–Shamir変換後' }}</h4>
      <p>{{ en ? 'P derives the challenge locally from the preceding transcript. Only the proof is sent; V recomputes the same challenge.' : 'P は先行する記録からチャレンジを自分で導く．送信するのは証明だけであり，V は同じチャレンジを再計算する．' }}</p>
      <ProtocolSequenceDiagram :actors="actors" :events="fiatShamirEvents" :en="en" :aria-label="en ? 'Fiat–Shamir sequence diagram' : 'Fiat–Shamir変換後のシーケンス図'" />
    </section>
  </div>
</template>

<style scoped>
.protocol-comparison{display:grid;gap:18px;max-width:760px;margin:16px auto}
.protocol-comparison section{min-width:0;padding:16px;border:1px solid var(--vp-c-divider);border-radius:12px;background:var(--vp-c-bg-soft)}
.protocol-comparison h4{margin:0 0 6px;font-size:16px}
.protocol-comparison p{margin:0;line-height:1.65;font-size:14px}
@media(max-width:640px){.protocol-comparison section{padding:12px}}
</style>
