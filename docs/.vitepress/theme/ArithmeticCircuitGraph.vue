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
    <svg viewBox="0 0 380 510" role="img" :aria-label="t(
      `ウィットネス ${inputName}=3 から，乗算ゲート G₁ が t=9，G₂ が s=27 を計算する．加算ゲート G₃ は s，${inputName}=3，定数5を受け取り，公開出力 y=35 を計算する．ゲート間の縦方向のワイヤを直線で示した有向グラフ．`,
      `A directed graph in which straight vertical wires connect gates. Witness ${inputName}=3 feeds multiplication gates G₁ and G₂, producing t=9 and s=27. Addition gate G₃ receives s, ${inputName}=3 and constant 5, then computes public output y=35.`
    )">
      <defs>
        <marker :id="markerId" markerWidth="9" markerHeight="9" refX="9" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L9 4.5 L0 9 Z" class="wire-arrowhead" />
        </marker>
      </defs>

      <g class="wires">
        <path d="M190 68 V90" />
        <path d="M190 90 C181 97 174 108 169 119" :marker-end="`url(#${markerId})`" />
        <path d="M190 90 C199 97 206 108 211 119" :marker-end="`url(#${markerId})`" />
        <path d="M190 90 H48 V325 C48 348 95 365 160 365" :marker-end="`url(#${markerId})`" />
        <path d="M190 90 H344 V200 C344 222 300 240 220 240" :marker-end="`url(#${markerId})`" />
        <path d="M190 170 V210" :marker-end="`url(#${markerId})`" />
        <path d="M190 270 V335" :marker-end="`url(#${markerId})`" />
        <path d="M278 365 H220" :marker-end="`url(#${markerId})`" />
        <path d="M190 395 V445" :marker-end="`url(#${markerId})`" />
      </g>

      <g class="junctions" aria-hidden="true">
        <circle cx="190" cy="90" r="3.5" />
        <circle cx="344" cy="240" r="3.5" />
      </g>

      <g class="wire-labels zk-math-label">
        <text x="104" y="106">{{ inputName }} = 3</text>
        <text x="220" y="108">{{ inputName }} = 3</text>
        <text x="201" y="202">t = 9</text>
        <text x="292" y="222">{{ inputName }} = 3</text>
        <text x="201" y="327">s = 27</text>
        <text x="58" y="253">{{ inputName }} = 3</text>
        <text x="202" y="430">y = 35</text>
      </g>

      <g class="terminals">
        <rect x="105" y="16" width="170" height="52" rx="10" />
        <text class="math-label zk-math-label" x="190" y="40" text-anchor="middle">{{ inputName }} = 3</text>
        <text class="terminal-note" x="190" y="59" text-anchor="middle">{{ t('秘密のウィットネス', 'private witness') }}</text>
        <rect x="105" y="445" width="170" height="52" rx="10" />
        <text class="math-label zk-math-label" x="190" y="469" text-anchor="middle">y = 35</text>
        <text class="terminal-note" x="190" y="488" text-anchor="middle">{{ t('公開出力', 'public output') }}</text>
      </g>

      <g class="gates">
        <circle cx="190" cy="140" r="30" />
        <text class="gate-id zk-math-label" x="190" y="135" text-anchor="middle">G₁</text>
        <text class="gate-op" x="190" y="157" text-anchor="middle">×</text>
        <circle cx="190" cy="240" r="30" />
        <text class="gate-id zk-math-label" x="190" y="235" text-anchor="middle">G₂</text>
        <text class="gate-op" x="190" y="257" text-anchor="middle">×</text>
        <circle cx="190" cy="365" r="30" />
        <text class="gate-id zk-math-label" x="190" y="357" text-anchor="middle">G₃</text>
        <text class="gate-op" x="190" y="380" text-anchor="middle">+</text>
      </g>

      <g class="constant">
        <rect x="278" y="345" width="84" height="40" rx="8" />
        <text class="math-label zk-math-label" x="320" y="370" text-anchor="middle">5</text>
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
