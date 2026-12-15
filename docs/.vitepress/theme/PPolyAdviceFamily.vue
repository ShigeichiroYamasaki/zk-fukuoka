<script setup>
const props = defineProps({ en: Boolean });
const tx = (ja, en) => props.en ? en : ja;

const examples = [
  { n: 3, advice: 1, accepted: '111' },
  { n: 4, advice: 0, accepted: null },
  { n: 5, advice: 1, accepted: '11111' },
];
</script>

<template>
  <figure id="figure-04-10" class="ppoly-family" aria-labelledby="ppoly-family-caption">
    <figcaption id="ppoly-family-caption">
      <span>{{ tx('図 04-10', 'Figure 04-10') }}</span>
      <strong>{{ tx('入力長ごとに別の回路を用意する P/poly の例', 'A P/poly example with a separate circuit for each input length') }}</strong>
    </figcaption>

    <p class="ppoly-intro">{{ tx('固定したビット列 b₁,b₂,… を使い，長さ n の入力 x に対する回路 Cₙ を用意する．各回路には，その長さに対応する bₙ が定数として埋め込まれている．', 'Fix a bit sequence b₁,b₂,… and provide a circuit Cₙ for inputs x of length n. The bit bₙ for that length is built into the circuit as a constant.') }}</p>

    <div class="ppoly-family-grid">
      <article v-for="item in examples" :key="item.n" class="ppoly-card">
        <h4>{{ tx(`回路 C${['₀','₁','₂','₃','₄','₅'][item.n]}（入力長 ${item.n}）`, `Circuit C${item.n} (input length ${item.n})`) }}</h4>
        <div class="ppoly-inputs" :aria-label="tx('入力ビット', 'input bits')">
          <span v-for="index in item.n" :key="index">x{{ ['₁','₂','₃','₄','₅'][index - 1] }}</span>
        </div>
        <div class="ppoly-arrow" aria-hidden="true">↓</div>
        <div class="ppoly-test">{{ tx('全入力ビットと埋め込み定数のAND', 'AND of all input bits and the embedded constant') }}</div>
        <div class="ppoly-eqn">x₁ ∧ ⋯ ∧ x<sub>{{ item.n }}</sub> ∧ b<sub>{{ item.n }}</sub></div>
        <div class="ppoly-arrow" aria-hidden="true">↓</div>
        <div class="ppoly-result">
          <span class="ppoly-constant">b<sub>{{ item.n }}</sub> = {{ item.advice }}</span>
          <span>{{ item.advice === 1
            ? tx(`受理するのは ${item.accepted} だけ`, `accepts only ${item.accepted}`)
            : tx(`長さ ${item.n} の入力をすべて拒否`, `rejects every input of length ${item.n}`) }}</span>
        </div>
      </article>
    </div>

    <p class="ppoly-formula">{{ tx('各回路の規則', 'Circuit rule') }} <code>Cₙ(x₁,…,xₙ) = x₁ ∧ ⋯ ∧ xₙ ∧ bₙ</code></p>
    <p class="ppoly-note">{{ tx('図中の b₃=1，b₄=0，b₅=1 は仕組みを示す例である．一般には b₁,b₂,… の列を計算できる手続きがあるとは限らない．', 'The values b₃=1, b₄=0, b₅=1 illustrate the construction. In general, there need not be an algorithm that computes the sequence b₁,b₂,… .') }}</p>
  </figure>
</template>

<style scoped>
.ppoly-family{box-sizing:border-box;max-width:900px;margin:24px auto;padding:16px;border:1px solid var(--vp-c-divider);border-radius:14px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);scroll-margin-top:100px}
.ppoly-family figcaption{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline;margin:0 0 8px;font-size:16px;line-height:1.6}
.ppoly-family figcaption span{flex:none;color:var(--vp-c-brand-1);font:700 15px/1.5 monospace}
.ppoly-family figcaption strong{font-size:16px}
.ppoly-intro,.ppoly-note{margin:8px 0 14px;font-size:15px;line-height:1.7}
.ppoly-family-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.ppoly-card{min-width:0;padding:12px;border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg)}
.ppoly-card h4{margin:0 0 10px;text-align:center;font-size:15px;line-height:1.5}
.ppoly-inputs{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}
.ppoly-inputs span{display:grid;place-items:center;min-width:29px;height:29px;padding:0 4px;border:1px solid var(--vp-c-brand-1);border-radius:6px;background:var(--vp-c-bg-soft);font-size:14px}
.ppoly-arrow{height:23px;text-align:center;color:var(--vp-c-text-2);font-size:20px;line-height:23px}
.ppoly-test{padding:8px 6px;border:1px solid var(--vp-c-divider);border-radius:8px;background:var(--vp-c-bg-soft);text-align:center;font-size:14px;line-height:1.45}
.ppoly-eqn{margin:5px 0;text-align:center;font-size:14px;font-style:italic;line-height:1.45}
.ppoly-result{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center;font-size:14px;line-height:1.45}
.ppoly-constant{padding:2px 9px;border:1px solid var(--vp-c-brand-1);border-radius:999px;color:var(--vp-c-brand-1);font-weight:700}
.ppoly-formula{margin:14px 0 0;text-align:center;font-size:14px;line-height:1.7}
.ppoly-formula code{display:inline-block;padding:3px 8px;border-radius:6px;background:var(--vp-c-bg);font-size:14px}
.ppoly-note{margin-bottom:0;color:var(--vp-c-text-2)}
@media(max-width:620px){
 .ppoly-family{padding:12px}
 .ppoly-family-grid{grid-template-columns:1fr;gap:9px}
 .ppoly-card{padding:10px}
 .ppoly-card h4{margin-bottom:7px}
 .ppoly-inputs span{min-width:27px;height:27px}
 .ppoly-test,.ppoly-eqn,.ppoly-result{font-size:14px}
}
</style>
