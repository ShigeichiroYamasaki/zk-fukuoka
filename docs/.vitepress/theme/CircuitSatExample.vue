<script setup>
import { useId } from 'vue';

const props = defineProps({ en: Boolean });
const markerId = `circuit-sat-arrow-${useId().replace(/:/g, '')}`;
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-8" class="circuit-sat-example" aria-labelledby="circuit-sat-caption">
    <figcaption id="circuit-sat-caption">
      <span>{{ t('図 04-8', 'Figure 04-8') }}</span>
      <strong>{{ t('入力を一つ選び，回路の出力が1になるかを確かめる', 'Choose an input and check whether the circuit outputs 1') }}</strong>
    </figcaption>
    <p class="lead">
      {{ t('同じ回路に a=1，b=1，c=1 を入力すると，ANDは1，NOTは0，ORの出力は1になる．', 'For the same circuit, setting a=1, b=1, and c=1 makes AND output 1, NOT output 0, and OR output 1.') }}
    </p>
    <div class="diagram" :aria-label="t('入力 a=1，b=1，c=1をブール回路へ入れ，出力 o=1を得るCircuitSATの例', 'CircuitSAT example with inputs a=1, b=1, c=1 producing output o=1')">
      <svg viewBox="0 0 480 425" role="img" :aria-label="t('a=1とb=1からAND出力1，c=1からNOT出力0を作り，ORゲートの出力は1となる．', 'Inputs a=1 and b=1 give AND output 1; c=1 gives NOT output 0; the OR gate outputs 1.')">
        <defs>
          <marker :id="markerId" markerWidth="9" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
            <path d="M0 0 L9 4.5 L0 9 Z" class="arrowhead" />
          </marker>
        </defs>
        <g class="wires">
          <path d="M87 68 C87 95 130 95 130 122" :marker-end="`url(#${markerId})`" />
          <path d="M192 68 C192 95 170 95 170 122" :marker-end="`url(#${markerId})`" />
          <path d="M370 68 V122" :marker-end="`url(#${markerId})`" />
          <!-- Wires leave each source gate vertically, curve between gates, and enter the OR gate vertically. -->
          <path d="M150 190 V205 C150 215 240 215 240 225 V240" :marker-end="`url(#${markerId})`" />
          <path d="M370 173 V190 C370 200 280 215 280 225 V240" :marker-end="`url(#${markerId})`" />
          <path d="M260 315 V375" :marker-end="`url(#${markerId})`" />
        </g>
        <g class="terminals">
          <rect x="45" y="24" width="84" height="44" rx="9" />
          <text class="math-label zk-math-label" x="87" y="52" text-anchor="middle">a=1</text>
          <rect x="150" y="24" width="84" height="44" rx="9" />
          <text class="math-label zk-math-label" x="192" y="52" text-anchor="middle">b=1</text>
          <rect x="328" y="24" width="84" height="44" rx="9" />
          <text class="math-label zk-math-label" x="370" y="52" text-anchor="middle">c=1</text>
          <rect x="220" y="375" width="80" height="42" rx="9" />
          <text class="math-label zk-math-label" x="260" y="403" text-anchor="middle">o=1</text>
        </g>
        <g class="gates">
          <!-- Standard AND symbol rotated for top-to-bottom data flow. -->
          <path class="and-gate" d="M110 122 H190 V145 A40 40 0 0 1 110 145 V122 Z" />
          <text class="op" x="150" y="161" text-anchor="middle">AND</text>
          <text class="value" x="150" y="183" text-anchor="middle">1</text>
          <path class="not-gate" d="M340 122 H400 L370 158 Z" />
          <circle class="inversion" cx="370" cy="166" r="7" />
          <text class="op" x="414" y="148" text-anchor="start">NOT</text>
          <text class="value" x="392" y="194" text-anchor="start">0</text>
          <!-- The reference's MIL OR silhouette is rotated 90 degrees for top-to-bottom flow. -->
          <path class="or-gate" d="M220 225 C220 255 235 296 260 315 C285 296 300 255 300 225 Q260 265 220 225 Z" />
          <text class="op" x="260" y="285" text-anchor="middle">OR</text>
          <text class="value" x="260" y="305" text-anchor="middle">1</text>
        </g>
      </svg>
    </div>
    <p class="formula math zk-math-label">o=(1∧1)∨¬1=1</p>
    <p class="answer"><strong>{{ t('このインスタンスの答えは yes である．', 'The answer for this instance is yes.') }}</strong> {{ t('この入力割当一つで出力1が得られるためである．別の入力割当 (1,0,1) では出力0になる．CircuitSATが問うのは，すべての入力で出力1になるかではなく，出力を1にする入力割当が少なくとも一つ存在するかである．', 'This one assignment produces output 1. Another assignment, (1,0,1), produces 0. CircuitSAT asks whether at least one input assignment produces 1, not whether every input does.') }}</p>
  </figure>
</template>

<style scoped>
.circuit-sat-example{--cs-bg:var(--vp-c-bg-soft,#f3f7fc);--cs-card:var(--vp-c-bg,#fff);--cs-ink:var(--vp-c-text-1,#172d48);--cs-muted:var(--vp-c-text-2,#405570);--cs-line:var(--vp-c-divider,#91a7bf);--cs-accent:#07685f;box-sizing:border-box;width:100%;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--cs-line);border-radius:14px;background:var(--cs-bg);color:var(--cs-ink);font-size:15px;line-height:1.6}
:global(.dark) .circuit-sat-example{--cs-accent:#99ebd8}
.circuit-sat-example figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 7px;font-size:16px;line-height:1.55}
.circuit-sat-example figcaption span{flex:none;color:var(--cs-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.circuit-sat-example figcaption strong{font-size:16px}
.lead,.answer{margin:7px 0;font-size:14px;line-height:1.6}
.diagram{width:min(100%,520px);margin:8px auto 4px}
svg{display:block;width:100%;height:auto;overflow:visible}
.wires path{fill:none;stroke:var(--cs-accent);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.arrowhead{fill:var(--cs-accent)}
.terminals rect{fill:var(--cs-card);stroke:var(--cs-line);stroke-width:1.8}
.terminals text{fill:var(--cs-ink);font-size:18px;font-style:italic}
.gates path,.gates circle{fill:var(--cs-card);stroke:var(--cs-accent);stroke-width:2.3}
.gates .op{fill:var(--cs-ink);font:650 16px/1 system-ui,sans-serif}
.gates .value{fill:var(--cs-accent);font:700 17px/1 system-ui,sans-serif}
.formula{margin:4px auto 7px;text-align:center;font-size:16px}
.answer strong{color:var(--cs-accent)}
@media(max-width:600px){.circuit-sat-example{padding:12px}.diagram{width:100%}.lead,.answer{font-size:14px}}
</style>
