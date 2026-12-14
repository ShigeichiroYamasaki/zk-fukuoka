<script setup>
import { useId } from 'vue';

const props = defineProps({
  en: Boolean,
  inputName: { type: String, default: 'a' },
});

const markerId = `arith-circuit-arrow-${useId().replace(/:/g, '')}`;
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <div class="arith-circuit-graph">
    <svg viewBox="0 0 380 520" role="img" :aria-label="t(
      `中央に並ぶ三つのゲートで ${inputName}³+${inputName}+5 を計算する有向グラフ．上部中央のウィットネス箱から ${inputName}=3 のワイヤを出し，左右対称の二本で乗算ゲート G₁ に入力して t=9 を得る．G₁ から G₂ へは値 t を垂直な直線で渡す．同じ入力値は，左右の曲線で G₃ と G₂ にも渡す．G₂ は t と ${inputName} から s=27 を計算し，G₃ は s，${inputName}，定数5から公開出力 y=35 を計算する．`,
      `A directed graph computing ${inputName}³+${inputName}+5 with three gates on a centered vertical axis. Two mirrored wires carry ${inputName}=3 from the witness box into multiplication gate G₁, producing t=9. A straight vertical wire carries t from G₁ to G₂. Balanced outer curves carry the same input to G₃ and G₂. G₂ computes s=27 from t and ${inputName}; G₃ computes public output y=35 from s, ${inputName}, and constant 5.`
    )">
      <defs>
        <marker :id="markerId" markerWidth="9" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L9 4.5 L0 9 Z" class="wire-arrowhead" />
        </marker>
      </defs>

      <g class="wires">
        <!-- Mirror the two equal inputs to G₁ around the circuit's centerline. -->
        <path d="M150 68 C155 83 164 99 171 116" :marker-end="`url(#${markerId})`" />
        <path d="M230 68 C225 83 216 99 209 116" :marker-end="`url(#${markerId})`" />
        <!-- Keep reused witness wires outside the centered gate column. -->
        <path d="M105 42 C30 100 30 390 160 390" :marker-end="`url(#${markerId})`" />
        <path d="M275 42 C350 100 350 270 220 270" :marker-end="`url(#${markerId})`" />
        <path d="M190 170 V240" :marker-end="`url(#${markerId})`" />
        <path d="M190 300 V360" :marker-end="`url(#${markerId})`" />
        <path d="M280 390 H220" :marker-end="`url(#${markerId})`" />
        <path d="M190 420 V448" :marker-end="`url(#${markerId})`" />
      </g>

      <g class="wire-labels zk-math-label">
        <text x="147" y="104" text-anchor="end">{{ inputName }} = 3</text>
        <text x="233" y="104">{{ inputName }} = 3</text>
        <text x="25" y="232">{{ inputName }} = 3</text>
        <text x="302" y="184">{{ inputName }} = 3</text>
        <text x="153" y="218" text-anchor="end">t = 9</text>
        <text x="201" y="340">s = 27</text>
        <text x="201" y="438">y = 35</text>
      </g>

      <g class="terminals">
        <rect x="105" y="16" width="170" height="52" rx="10" />
        <text class="math-label zk-math-label" x="190" y="40" text-anchor="middle">{{ inputName }} = 3</text>
        <text class="terminal-note" x="190" y="59" text-anchor="middle">{{ t('秘密のウィットネス', 'private witness') }}</text>
        <rect x="105" y="448" width="170" height="52" rx="10" />
        <text class="math-label zk-math-label" x="190" y="472" text-anchor="middle">y = 35</text>
        <text class="terminal-note" x="190" y="491" text-anchor="middle">{{ t('公開出力', 'public output') }}</text>
      </g>

      <g class="gates">
        <circle cx="190" cy="140" r="30" />
        <text class="gate-id zk-math-label" x="190" y="135" text-anchor="middle">G₁</text>
        <text class="gate-op" x="190" y="157" text-anchor="middle">×</text>
        <circle cx="190" cy="270" r="30" />
        <text class="gate-id zk-math-label" x="190" y="265" text-anchor="middle">G₂</text>
        <text class="gate-op" x="190" y="287" text-anchor="middle">×</text>
        <circle cx="190" cy="390" r="30" />
        <text class="gate-id zk-math-label" x="190" y="385" text-anchor="middle">G₃</text>
        <text class="gate-op" x="190" y="407" text-anchor="middle">+</text>
      </g>

      <g class="constant">
        <rect x="280" y="370" width="80" height="40" rx="8" />
        <text class="math-label zk-math-label" x="320" y="395" text-anchor="middle">5</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.arith-circuit-graph{--acg-ink:var(--vp-c-text-1,#172d48);--acg-muted:var(--vp-c-text-2,#405570);--acg-line:var(--vp-c-divider,#91a7bf);--acg-card:var(--vp-c-bg,#fff);--acg-soft:var(--vp-c-bg-soft,#f3f7fc);--acg-accent:#07685f;width:min(100%,380px);margin:10px auto}
:global(.dark) .arith-circuit-graph{--acg-accent:#99ebd8}
svg{display:block;width:100%;height:auto;overflow:visible}
.wires path{fill:none;stroke:var(--acg-accent);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.wire-arrowhead{fill:var(--acg-accent)}
.junctions circle{fill:var(--acg-accent);stroke:var(--acg-card);stroke-width:1.5}
.terminals rect,.constant rect{fill:var(--acg-card);stroke:var(--acg-line);stroke-width:1.8}
.terminals .math-label,.constant .math-label{fill:var(--acg-ink);font-family:var(--zk-math-font-family,"Times New Roman",serif);font-size:15px;font-style:italic}
.terminal-note{fill:var(--acg-muted);font:14px/1.4 system-ui,sans-serif}
.wire-labels{fill:var(--acg-ink);font-family:var(--zk-math-font-family,"Times New Roman",serif);font-size:15px;font-style:italic;paint-order:stroke;stroke:var(--acg-card);stroke-width:5px;stroke-linejoin:round}
.gates circle{fill:var(--acg-card);stroke:var(--acg-accent);stroke-width:2.5}
.gate-id{fill:var(--acg-ink);font-family:var(--zk-math-font-family,"Times New Roman",serif);font-size:14px;font-style:italic}
.gate-op{fill:var(--acg-accent);font:700 21px/1 system-ui,sans-serif}
@media(max-width:600px){.arith-circuit-graph{width:100%;max-width:360px}.wire-labels{font-size:15px}}
</style>
