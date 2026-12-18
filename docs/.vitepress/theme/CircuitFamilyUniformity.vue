<script setup>
const props = defineProps({ en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
const members = [
  { n: 2, inputs: ['x₁', 'x₂'], gates: 1, depth: 1 },
  { n: 4, inputs: ['x₁', 'x₂', 'x₃', 'x₄'], gates: 3, depth: 2 },
  { n: 8, inputs: ['x₁', 'x₂', '…', 'x₇', 'x₈'], gates: 7, depth: 3 },
];
</script>

<template>
  <figure id="figure-04-9" class="circuit-family" aria-labelledby="circuit-family-caption">
    <figcaption id="circuit-family-caption">
      <span>{{ tx('図 04-9', 'Figure 04-9') }}</span>
      <strong>{{ tx('入力長ごとの回路族と，一様な回路生成', 'A circuit family indexed by input length and a uniform generator') }}</strong>
    </figcaption>

    <p class="family-intro">{{ tx('同じ判定規則に対し，入力長 n ごとに別の回路 Cₙ を対応させる．', 'For one decision rule, associate a separate circuit Cₙ with each input length n.') }}</p>

    <div class="family-members" :aria-label="tx('回路族の例', 'Example members of a circuit family')">
      <article v-for="member in members" :key="member.n" class="family-card">
        <h4>{{ tx(`回路 C${['₀','₁','₂','₃','₄','₅','₆','₇','₈'][member.n]}（n = ${member.n}）`, `Circuit C${member.n} (n = ${member.n})`) }}</h4>
        <svg v-if="member.n === 2" class="circuit-example" viewBox="0 0 220 125" role="img" :aria-label="tx('x₁ と x₂ を AND ゲートに入れる回路', 'Circuit sending x1 and x2 to an AND gate')">
          <defs><marker id="arrow-c2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" /></marker></defs>
          <text x="55" y="18" text-anchor="middle">x₁</text><text x="165" y="18" text-anchor="middle">x₂</text>
          <path d="M55 25 C55 43 91 40 101 54" marker-end="url(#arrow-c2)"/><path d="M165 25 C165 43 129 40 119 54" marker-end="url(#arrow-c2)"/>
          <rect x="94" y="54" width="32" height="27" rx="8"/><text x="110" y="73" text-anchor="middle" class="gate-label">∧</text>
          <path d="M110 81 V105" marker-end="url(#arrow-c2)"/><text x="110" y="121" text-anchor="middle">o</text>
        </svg>
        <svg v-else-if="member.n === 4" class="circuit-example" viewBox="0 0 220 160" role="img" :aria-label="tx('4入力を2段のANDゲートでまとめる回路', 'Circuit combining four inputs with two levels of AND gates')">
          <defs><marker id="arrow-c4" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" /></marker></defs>
          <text x="30" y="17" text-anchor="middle">x₁</text><text x="82" y="17" text-anchor="middle">x₂</text><text x="138" y="17" text-anchor="middle">x₃</text><text x="190" y="17" text-anchor="middle">x₄</text>
          <path d="M30 24 C30 38 50 40 57 50" marker-end="url(#arrow-c4)"/><path d="M82 24 C82 38 67 40 63 50" marker-end="url(#arrow-c4)"/>
          <path d="M138 24 C138 38 153 40 157 50" marker-end="url(#arrow-c4)"/><path d="M190 24 C190 38 170 40 163 50" marker-end="url(#arrow-c4)"/>
          <rect x="48" y="50" width="28" height="24" rx="7"/><text x="62" y="67" text-anchor="middle" class="gate-label">∧</text><rect x="148" y="50" width="28" height="24" rx="7"/><text x="162" y="67" text-anchor="middle" class="gate-label">∧</text>
          <path d="M62 74 C62 87 91 87 101 99" marker-end="url(#arrow-c4)"/><path d="M162 74 C162 87 133 87 123 99" marker-end="url(#arrow-c4)"/>
          <rect x="96" y="99" width="32" height="25" rx="7"/><text x="112" y="117" text-anchor="middle" class="gate-label">∧</text><path d="M112 124 V137" marker-end="url(#arrow-c4)"/><text x="112" y="156" text-anchor="middle">o</text>
        </svg>
        <svg v-else class="circuit-example" viewBox="0 0 280 198" role="img" :aria-label="tx('8入力を3段のANDゲートでまとめる回路', 'Circuit combining eight inputs with three levels of AND gates')">
          <defs><marker id="arrow-c8" markerWidth="6" markerHeight="6" refX="4.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" /></marker></defs>
          <text v-for="(x,i) in [16,52,88,124,156,192,228,264]" :key="`in-${i}`" :x="x" y="15" text-anchor="middle">{{ i === 0 ? 'x₁' : i === 7 ? 'x₈' : `x${['','₁','₂','₃','₄','₅','₆','₇','₈'][i+1]}` }}</text>
          <path d="M16 21 C16 34 31 37 34 47 M52 21 C52 34 39 37 36 47 M88 21 C88 34 103 37 106 47 M124 21 C124 34 111 37 108 47 M156 21 C156 34 171 37 174 47 M192 21 C192 34 179 37 176 47 M228 21 C228 34 243 37 246 47 M264 21 C264 34 251 37 248 47" marker-end="url(#arrow-c8)"/>
          <rect x="25" y="47" width="20" height="19" rx="6"/><text x="35" y="61" text-anchor="middle" class="gate-label small-gate">∧</text><rect x="97" y="47" width="20" height="19" rx="6"/><text x="107" y="61" text-anchor="middle" class="gate-label small-gate">∧</text><rect x="165" y="47" width="20" height="19" rx="6"/><text x="175" y="61" text-anchor="middle" class="gate-label small-gate">∧</text><rect x="237" y="47" width="20" height="19" rx="6"/><text x="247" y="61" text-anchor="middle" class="gate-label small-gate">∧</text>
          <path d="M35 66 C35 79 62 81 69 92 M107 66 C107 79 80 81 73 92 M175 66 C175 79 202 81 209 92 M247 66 C247 79 220 81 213 92" marker-end="url(#arrow-c8)"/>
          <rect x="61" y="92" width="24" height="21" rx="6"/><text x="73" y="107" text-anchor="middle" class="gate-label small-gate">∧</text><rect x="199" y="92" width="24" height="21" rx="6"/><text x="211" y="107" text-anchor="middle" class="gate-label small-gate">∧</text>
          <path d="M73 113 C73 126 124 128 135 140 M211 113 C211 126 160 128 149 140" marker-end="url(#arrow-c8)"/>
          <rect x="130" y="140" width="24" height="21" rx="6"/><text x="142" y="155" text-anchor="middle" class="gate-label small-gate">∧</text><path d="M142 161 V174" marker-end="url(#arrow-c8)"/><text x="142" y="194" text-anchor="middle">o</text>
        </svg>
        <div class="family-rule">{{ tx('すべての入力が1なら受理', 'accept if every input is 1') }}</div>
        <div class="family-stats">
          <span>{{ tx('ゲート数', 'gates') }} <b>{{ member.gates }}</b></span>
          <span>{{ tx('深さ', 'depth') }} <b>{{ member.depth }}</b></span>
        </div>
      </article>
    </div>

    <div class="generator-flow" :aria-label="tx('一様な回路生成の流れ', 'Uniform circuit-generation flow')">
      <div class="flow-node">
        <strong>1<sup>n</sup></strong>
        <span>{{ tx('入力長 n を表す入力', 'input specifying length n') }}</span>
      </div>
      <span class="flow-arrow" aria-hidden="true">→</span>
      <div class="flow-node generator-node">
        <strong>G</strong>
        <span>{{ tx('固定された生成手続き', 'one fixed generator') }}</span>
      </div>
      <span class="flow-arrow" aria-hidden="true">→</span>
      <div class="flow-node">
        <strong>C<sub>n</sub></strong>
        <span>{{ tx('ゲートとワイヤの記述', 'gate-and-wire description') }}</span>
      </div>
    </div>

    <p class="family-note">{{ tx('対数空間一様性では，G は 1ⁿ を読み，作業領域 O(log n) で Cₙ の記述を順に出力する．生成器は回路全体を記憶せず，必要な記述を出力しながら動ける．', 'For logspace uniformity, G reads 1ⁿ and emits the description of Cₙ using O(log n) work space. It can stream the description without storing the entire circuit in memory.') }}</p>
  </figure>
</template>

<style scoped>
.circuit-family{box-sizing:border-box;width:100%;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--vp-c-divider);border-radius:14px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);scroll-margin-top:100px}
.circuit-family figcaption{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline;margin:0 0 8px;font-size:16px;line-height:1.6}
.circuit-family figcaption span{flex:none;color:var(--vp-c-brand-1);font:700 15px/1.5 monospace}
.circuit-family figcaption strong{font-size:16px}
.family-intro,.family-note{margin:8px 0 12px;font-size:15px;line-height:1.65}
.family-members{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.family-card{min-width:0;padding:10px;border:1px solid var(--vp-c-divider);border-radius:10px;background:var(--vp-c-bg)}
.family-card h4{margin:0 0 8px;text-align:center;font-size:15px;line-height:1.4}
.circuit-example{display:block;width:100%;height:auto;max-height:150px;margin:2px auto 5px;overflow:visible;color:var(--vp-c-text-1);font-size:13px;line-height:1}
.circuit-example path{fill:none;stroke:var(--vp-c-text-2);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.circuit-example marker path{fill:var(--vp-c-text-2);stroke:none}
.circuit-example rect{fill:var(--vp-c-bg-soft);stroke:var(--vp-c-brand-1);stroke-width:1.5}
.circuit-example text{fill:var(--vp-c-text-1);font-family:inherit}
.circuit-example .gate-label{font-size:17px;font-weight:700}
.circuit-example .small-gate{font-size:13px}
.family-rule{margin:7px 0;padding:6px 4px;border:1px solid var(--vp-c-divider);border-radius:7px;text-align:center;font-size:14px;line-height:1.4}
.family-stats{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;font-size:14px;line-height:1.4}
.family-stats span{padding:2px 7px;border-radius:999px;background:var(--vp-c-bg-soft)}
.family-stats b{margin-left:3px;color:var(--vp-c-brand-1)}
.generator-flow{display:flex;justify-content:center;align-items:stretch;gap:8px;margin:14px 0 8px}
.flow-node{display:flex;flex:1;min-width:0;flex-direction:column;justify-content:center;align-items:center;gap:3px;padding:8px 6px;border:1px solid var(--vp-c-divider);border-radius:9px;background:var(--vp-c-bg);text-align:center}
.flow-node strong{font-size:17px;line-height:1.3;color:var(--vp-c-brand-1)}
.flow-node span{font-size:14px;line-height:1.35}
.generator-node{border-color:var(--vp-c-brand-1)}
.flow-arrow{align-self:center;color:var(--vp-c-text-2);font-size:20px;line-height:1}
.family-note{margin-bottom:0;color:var(--vp-c-text-2)}
@media(max-width:620px){
 .circuit-family{padding:12px}
 .family-members{grid-template-columns:1fr;gap:8px}
 .family-card{padding:9px}
 .family-card h4{margin-bottom:6px}
 .circuit-example{max-height:180px}
 .generator-flow{flex-direction:column;gap:5px}
 .flow-arrow{transform:rotate(90deg);height:18px}
 .flow-node{padding:7px}
 .family-intro,.family-note{font-size:14px}
}
</style>
