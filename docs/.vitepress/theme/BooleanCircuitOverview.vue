<script setup>
import { useId } from 'vue';

const props = defineProps({ en: Boolean });
const markerId = `boolean-circuit-arrow-${useId().replace(/:/g, '')}`;
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-8" class="boolean-circuit" aria-labelledby="boolean-circuit-caption">
    <figcaption id="boolean-circuit-caption">
      <span>{{ t('図 04-8', 'Figure 04-8') }}</span>
      <strong>{{ t('ブール回路は論理ゲートを有向グラフでつなぐ', 'A Boolean circuit connects logic gates as a directed graph') }}</strong>
    </figcaption>
    <p class="lead">
      {{ t('入力ビットが上から入り，各ゲートが受け取った値に論理演算を行う．この回路は o=(a∧b)∨¬c を計算する．', 'Input bits enter at the top, and each gate applies a Boolean operation to its incoming values. This circuit computes o=(a∧b)∨¬c.') }}
    </p>
    <div class="diagram" :aria-label="t('AND，NOT，ORの論理ゲートをつなぎ，出力 o を計算するブール回路', 'Boolean circuit connecting AND, NOT, and OR gates to compute output o')">
      <svg viewBox="0 0 480 416" role="img" :aria-label="t('入力 a と b がANDゲートへ，入力 c がNOTゲートへ進み，その二つの結果がORゲートでまとめられて出力 o になる．', 'Inputs a and b feed an AND gate, input c feeds a NOT gate, and the two results feed an OR gate whose output is o.')">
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
          <path d="M150 190 V205 C150 215 240 210 240 220 V235" :marker-end="`url(#${markerId})`" />
          <path d="M370 173 V190 C370 200 280 210 280 220 V235" :marker-end="`url(#${markerId})`" />
          <path d="M260 310 V370" :marker-end="`url(#${markerId})`" />
        </g>
        <g class="terminals">
          <rect x="55" y="26" width="64" height="42" rx="9" />
          <text class="math-label zk-math-label" x="87" y="53" text-anchor="middle">a</text>
          <rect x="160" y="26" width="64" height="42" rx="9" />
          <text class="math-label zk-math-label" x="192" y="53" text-anchor="middle">b</text>
          <rect x="338" y="26" width="64" height="42" rx="9" />
          <text class="math-label zk-math-label" x="370" y="53" text-anchor="middle">c</text>
          <rect x="220" y="370" width="80" height="38" rx="9" />
          <text class="math-label zk-math-label" x="260" y="395" text-anchor="middle">o</text>
        </g>
        <g class="gates">
          <!-- Standard AND symbol rotated for top-to-bottom data flow. -->
          <path class="and-gate" d="M110 122 H190 V145 A40 40 0 0 1 110 145 V122 Z" />
          <text class="gate-name" x="150" y="164" text-anchor="middle">AND</text>
          <path class="not-gate" d="M340 122 H400 L370 158 Z" />
          <circle class="inversion" cx="370" cy="166" r="7" />
          <text class="gate-name" x="414" y="148" text-anchor="start">NOT</text>
          <!-- The reference's MIL OR silhouette is rotated 90 degrees for top-to-bottom flow. -->
          <path class="or-gate" d="M220 220 C220 250 235 291 260 310 C285 291 300 250 300 220 Q260 260 220 220 Z" />
          <text class="gate-name" x="260" y="280" text-anchor="middle">OR</text>
        </g>
      </svg>
    </div>
    <p class="note">{{ t('ワイヤの矢印は値の伝わる向きを表す．ゲートは，接続された入力ビットから出力ビットを計算する．', 'Wire arrows show the direction in which values flow. Each gate computes an output bit from its connected input bits.') }}</p>
  </figure>
</template>

<style scoped>
.boolean-circuit{--bc-bg:var(--vp-c-bg-soft,#f3f7fc);--bc-card:var(--vp-c-bg,#fff);--bc-ink:var(--vp-c-text-1,#172d48);--bc-muted:var(--vp-c-text-2,#405570);--bc-line:var(--vp-c-divider,#91a7bf);--bc-accent:#07685f;box-sizing:border-box;width:100%;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--bc-line);border-radius:14px;background:var(--bc-bg);color:var(--bc-ink);font-size:15px;line-height:1.6}
:global(.dark) .boolean-circuit{--bc-accent:#99ebd8}
.boolean-circuit figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 7px;font-size:16px;line-height:1.55}
.boolean-circuit figcaption span{flex:none;color:var(--bc-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.boolean-circuit figcaption strong{font-size:16px}
.lead,.note{margin:7px 0;font-size:14px;line-height:1.6}
.diagram{width:min(100%,520px);margin:8px auto 4px}
svg{display:block;width:100%;height:auto;overflow:visible}
.wires path{fill:none;stroke:var(--bc-accent);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.arrowhead{fill:var(--bc-accent)}
.terminals rect{fill:var(--bc-card);stroke:var(--bc-line);stroke-width:1.8}
.terminals text{fill:var(--bc-ink);font-size:20px;font-style:italic}
.gates path,.gates circle{fill:var(--bc-card);stroke:var(--bc-accent);stroke-width:2.3}
.gates .gate-name{fill:var(--bc-ink);font:650 14px/1 system-ui,sans-serif}
.note{color:var(--bc-muted)}
@media(max-width:600px){.boolean-circuit{padding:12px}.diagram{width:100%}.lead,.note{font-size:14px}}
</style>
