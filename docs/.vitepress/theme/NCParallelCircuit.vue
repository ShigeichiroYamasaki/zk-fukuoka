<script setup>
const props = defineProps({ en: Boolean });
const tx = (ja, en) => props.en ? en : ja;

function makeTree(inputCenters, inputY, inputHeight, inputWidth, layerYs, gateHeight, gateWidth, inputOffset) {
  const inputs = inputCenters.map((cx, index) => ({
    cx,
    x: cx - inputWidth / 2,
    y: inputY,
    label: `x${['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈'][index]}`,
    bottom: inputY + inputHeight,
  }));

  let previous = inputs.map(({ cx, bottom }) => ({ cx, bottom }));
  const layers = layerYs.map((cy) => {
    const gates = [];
    for (let index = 0; index < previous.length; index += 2) {
      const left = previous[index];
      const right = previous[index + 1];
      const cx = (left.cx + right.cx) / 2;
      gates.push({
        cx,
        cy,
        x: cx - gateWidth / 2,
        y: cy - gateHeight / 2,
        width: gateWidth,
        height: gateHeight,
        wires: [
          { x1: left.cx, y1: left.bottom, x2: cx - inputOffset, y2: cy - gateHeight / 2 },
          { x1: right.cx, y1: right.bottom, x2: cx + inputOffset, y2: cy - gateHeight / 2 },
        ],
      });
    }
    previous = gates.map(({ cx, cy }) => ({ cx, bottom: cy + gateHeight / 2 }));
    return gates;
  });

  return { inputs, layers, output: previous[0] };
}

const desktop = makeTree([98, 178, 258, 338, 418, 498, 578, 658], 38, 34, 52, [148, 248, 348], 34, 58, 15);
const mobile = makeTree([28, 74, 120, 166, 212, 258, 304, 350], 38, 34, 38, [148, 248, 348], 34, 42, 10);
</script>

<template>
  <figure id="figure-04-10" class="nc-parallel-circuit" aria-labelledby="nc-parallel-circuit-caption">
    <figcaption id="nc-parallel-circuit-caption">
      <span>{{ tx('図 04-10', 'Figure 04-10') }}</span>
      <strong>{{ tx('入力8個のAND回路を均衡な二分木で計算する', 'A balanced tree computes the AND of eight input bits') }}</strong>
    </figcaption>

    <svg class="nc-desktop" viewBox="0 0 760 430" role="img" :aria-label="tx('8個の入力ビットを3層のANDゲートでまとめる回路．第1層に4個，第2層に2個，第3層に1個のゲートがある．', 'An AND circuit combines eight input bits in three layers, with four gates in level one, two in level two, and one in level three.')">
      <defs>
        <marker id="nc-arrow-desktop" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" />
        </marker>
      </defs>
      <g class="nc-wires">
        <template v-for="(layer, layerIndex) in desktop.layers" :key="`desktop-wires-${layerIndex}`">
          <line v-for="(wire, wireIndex) in layer.flatMap((gate) => gate.wires)" :key="`desktop-${layerIndex}-${wireIndex}`" v-bind="wire" marker-end="url(#nc-arrow-desktop)" />
        </template>
        <line :x1="desktop.output.cx" :y1="desktop.output.bottom" :x2="desktop.output.cx" y2="398" marker-end="url(#nc-arrow-desktop)" />
      </g>
      <g class="nc-row-labels">
        <text x="8" y="61">{{ tx('入力', 'inputs') }}</text>
        <text x="8" y="153">{{ tx('第1層', 'level 1') }}</text>
        <text x="8" y="253">{{ tx('第2層', 'level 2') }}</text>
        <text x="8" y="353">{{ tx('第3層', 'level 3') }}</text>
      </g>
      <g class="nc-inputs">
        <g v-for="input in desktop.inputs" :key="`desktop-${input.label}`">
          <rect :x="input.x" :y="input.y" width="52" height="34" rx="7" />
          <text :x="input.cx" :y="input.y + 22" text-anchor="middle">{{ input.label }}</text>
        </g>
      </g>
      <g v-for="(layer, layerIndex) in desktop.layers" :key="`desktop-gates-${layerIndex}`" class="nc-gates">
        <g v-for="(gate, gateIndex) in layer" :key="`desktop-gate-${layerIndex}-${gateIndex}`">
          <rect :x="gate.x" :y="gate.y" :width="gate.width" :height="gate.height" rx="8" />
          <text :x="gate.cx" :y="gate.cy + 5" text-anchor="middle">AND</text>
        </g>
      </g>
      <text class="nc-output" :x="desktop.output.cx" y="421" text-anchor="middle">{{ tx('出力 o', 'output o') }}</text>
    </svg>

    <svg class="nc-mobile" viewBox="0 0 380 430" role="img" :aria-label="tx('8個の入力ビットを3層のANDゲートでまとめる回路．各層のゲートを並列に計算できる．', 'An AND circuit combines eight input bits in three layers. The gates within each layer can run in parallel.')">
      <defs>
        <marker id="nc-arrow-mobile" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" />
        </marker>
      </defs>
      <g class="nc-wires">
        <template v-for="(layer, layerIndex) in mobile.layers" :key="`mobile-wires-${layerIndex}`">
          <line v-for="(wire, wireIndex) in layer.flatMap((gate) => gate.wires)" :key="`mobile-${layerIndex}-${wireIndex}`" v-bind="wire" marker-end="url(#nc-arrow-mobile)" />
        </template>
        <line :x1="mobile.output.cx" :y1="mobile.output.bottom" :x2="mobile.output.cx" y2="398" marker-end="url(#nc-arrow-mobile)" />
      </g>
      <g class="nc-inputs">
        <g v-for="input in mobile.inputs" :key="`mobile-${input.label}`">
          <rect :x="input.x" :y="input.y" width="38" height="34" rx="6" />
          <text :x="input.cx" :y="input.y + 22" text-anchor="middle">{{ input.label }}</text>
        </g>
      </g>
      <g v-for="(layer, layerIndex) in mobile.layers" :key="`mobile-gates-${layerIndex}`" class="nc-gates nc-mobile-gates">
        <g v-for="(gate, gateIndex) in layer" :key="`mobile-gate-${layerIndex}-${gateIndex}`">
          <rect :x="gate.x" :y="gate.y" :width="gate.width" :height="gate.height" rx="7" />
          <text :x="gate.cx" :y="gate.cy + 6" text-anchor="middle">∧</text>
        </g>
      </g>
      <text class="nc-output" :x="mobile.output.cx" y="421" text-anchor="middle">{{ tx('出力 o', 'output o') }}</text>
    </svg>

    <div class="nc-measures">
      <span class="nc-formula">C₈(x₁,…,x₈) = x₁ ∧ x₂ ∧ ⋯ ∧ x₈</span>
      <span>{{ tx('ゲート数', 'gates') }} <strong>7</strong></span>
      <span>{{ tx('深さ', 'depth') }} <strong>3</strong></span>
    </div>
  </figure>
</template>

<style scoped>
.nc-parallel-circuit{--nc-wire:var(--vp-c-text-2);--nc-node:var(--vp-c-bg);--nc-gate:var(--vp-c-bg-soft);--nc-accent:var(--vp-c-brand-1);box-sizing:border-box;max-width:760px;margin:22px auto;padding:16px;border:1px solid var(--vp-c-divider);border-radius:14px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);scroll-margin-top:100px}
.nc-parallel-circuit figcaption{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:baseline;margin:0 0 10px;font-size:16px;line-height:1.6}
.nc-parallel-circuit figcaption span{flex:none;color:var(--nc-accent);font:700 15px/1.5 monospace}
.nc-parallel-circuit figcaption strong{font-size:16px}
.nc-parallel-circuit svg{display:block;width:100%;height:auto}
.nc-mobile{display:none!important}
.nc-wires line{stroke:var(--nc-wire);stroke-width:2;fill:none}
.nc-wires marker path{fill:var(--nc-wire)}
.nc-inputs rect{fill:var(--nc-node);stroke:var(--nc-accent);stroke-width:1.8}
.nc-inputs text,.nc-gates text,.nc-output{fill:var(--vp-c-text-1);font:600 15px/1.2 system-ui,sans-serif}
.nc-gates rect{fill:var(--nc-gate);stroke:var(--nc-accent);stroke-width:1.8}
.nc-row-labels text{fill:var(--vp-c-text-2);font:500 13px/1.2 system-ui,sans-serif}
.nc-output{fill:var(--nc-accent);font-size:14px}
.nc-measures{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;align-items:center;margin-top:6px;font-size:15px;line-height:1.6}
.nc-measures>span:not(.nc-formula){padding:3px 9px;border:1px solid var(--vp-c-divider);border-radius:999px;background:var(--vp-c-bg)}
.nc-measures strong{margin-left:4px;color:var(--nc-accent)}
.nc-formula{width:100%;text-align:center;font-weight:600;letter-spacing:.01em}
@media(max-width:560px){
 .nc-parallel-circuit{padding:12px}
 .nc-desktop{display:none!important}
 .nc-mobile{display:block!important}
 .nc-wires line{stroke-width:1.8}
 .nc-inputs rect,.nc-gates rect{stroke-width:1.7}
 .nc-inputs text{font-size:14px}
 .nc-mobile-gates text{font-size:19px}
 .nc-output{font-size:14px}
 .nc-measures{gap:6px 10px;font-size:14px}
}
</style>
