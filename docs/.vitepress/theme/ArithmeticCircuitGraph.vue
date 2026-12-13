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
      `ウィットネス ${inputName}=3 から，乗算ゲート G₁ が t=9，G₂ が s=27 を計算する．加算ゲート G₃ は s，${inputName}=3，定数5を受け取り，公開出力 y=35 を計算する曲線を使った有向グラフ．`,
      `A curved directed graph: witness ${inputName}=3 feeds multiplication gates G₁ and G₂, producing t=9 and s=27. Addition gate G₃ receives s, ${inputName}=3 and constant 5, then computes public output y=35.`
    )">
      <defs>
        <marker :id="markerId" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M0 0 L9 4.5 L0 9 Z" class="wire-arrowhead" />
        </marker>
      </defs>

      <g class="wires">
        <path d="M190 68 C190 77 190 82 190 90" />
        <path d="M190 90 C181 96 169 106 165 119" :marker-end="`url(#${markerId})`" />
        <path d="M190 90 C199 96 211 106 215 119" :marker-end="`url(#${markerId})`" />
        <path d="M190 170 C182 186 175 203 173 221" :marker-end="`url(#${markerId})`" />
        <path d="M275 42 C311 42 344 53 344 90 L344 202" />
        <path d="M344 202 C328 215 286 221 208 221" :marker-end="`url(#${markerId})`" />
        <path d="M344 202 C347 254 341 302 298 319 C272 330 236 331 190 334" :marker-end="`url(#${markerId})`" />
        <path d="M190 270 C185 303 177 323 166 354" :marker-end="`url(#${markerId})`" />
        <path d="M278 365 C258 365 241 365 220 365" :marker-end="`url(#${markerId})`" />
        <path d="M190 396 C190 414 190 430 190 445" :marker-end="`url(#${markerId})`" />
      </g>

      <g class="junctions" aria-hidden="true">
        <circle cx="190" cy="90" r="3.5" />
        <circle cx="344" cy="202" r="3.5" />
      </g>

      <g class="wire-labels zk-math-label">
        <text x="108" y="108">{{ inputName }} = 3</text>
        <text x="222" y="108">{{ inputName }} = 3</text>
        <text x="120" y="198">t = 9</text>
        <text x="304" y="184">{{ inputName }} = 3</text>
        <text x="118" y="317">s = 27</text>
        <text x="304" y="286">{{ inputName }} = 3</text>
        <text x="254" y="350">5</text>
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
