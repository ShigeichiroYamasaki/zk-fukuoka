<script setup>
const props = defineProps({ number: String, en: Boolean });
const tx = (ja, en) => props.en ? en : ja;
</script>

<template>
 <figure class="execution-trace-overview" :id="'figure-' + number" :aria-labelledby="'caption-' + number">
  <figcaption :id="'caption-' + number">
   <span>{{ tx('図', 'Figure') }} {{ number }}</span>
   <strong>{{ tx('一般の計算を実行トレースとして記録する', 'Recording a computation as an execution trace') }}</strong>
  </figcaption>
  <p class="trace-intro">
   {{ tx('プログラムを実行すると，計算の状態が一歩ずつ移り変わる．状態 σᵢ はステップ i の計算に必要な値をまとめたもので，T は次の状態を作る規則を表す．', 'When a program runs, its computation state changes one step at a time. State σᵢ collects the values needed at step i, and T denotes the rule that produces the next state.') }}
  </p>
  <div class="trace-flow" role="img" :aria-label="tx('初期状態シグマ0から，遷移規則Tを繰り返し適用して，状態シグマ1，シグマ2，省略，最終状態シグマtへ進む．', 'Starting at state sigma zero, repeatedly apply transition rule T to reach states sigma one, sigma two, and finally sigma t.')">
   <div class="trace-state"><strong class="zk-math-label">σ₀</strong><span>{{ tx('初期状態', 'initial state') }}</span></div>
   <div class="trace-arrow"><span class="zk-math-label">T</span><b aria-hidden="true">→</b></div>
   <div class="trace-state"><strong class="zk-math-label">σ₁</strong><span>{{ tx('状態', 'state') }}</span></div>
   <div class="trace-arrow"><span class="zk-math-label">T</span><b aria-hidden="true">→</b></div>
   <div class="trace-state"><strong class="zk-math-label">σ₂</strong><span>{{ tx('状態', 'state') }}</span></div>
   <div class="trace-ellipsis" aria-hidden="true">…</div>
   <div class="trace-arrow"><span class="zk-math-label">T</span><b aria-hidden="true">→</b></div>
   <div class="trace-state"><strong class="zk-math-label">σₜ</strong><span>{{ tx('終了状態', 'final state') }}</span></div>
  </div>
  <p class="trace-rule">
   {{ tx('隣り合う状態で確かめる規則：', 'Rule checked between consecutive states:') }}
   <code class="zk-math-label">σᵢ₊₁ = T(σᵢ)</code>
  </p>
  <div class="trace-record-arrow" aria-hidden="true">↓ {{ tx('各ステップの状態を順に記録', 'record each step in order') }} ↓</div>
  <div class="trace-table-wrap">
   <h3>{{ tx('実行トレース', 'Execution trace') }}</h3>
   <table>
    <thead>
     <tr>
      <th scope="col">{{ tx('ステップ i', 'step i') }}</th>
      <th scope="col">{{ tx('状態', 'state') }}</th>
      <th scope="col">{{ tx('確認する条件', 'condition to check') }}</th>
     </tr>
    </thead>
    <tbody>
     <tr><td>0</td><td class="zk-math-label">σ₀</td><td>{{ tx('初期条件', 'initial condition') }}</td></tr>
     <tr><td>1</td><td class="zk-math-label">σ₁</td><td class="zk-math-label">σ₁ = T(σ₀)</td></tr>
     <tr><td>2</td><td class="zk-math-label">σ₂</td><td class="zk-math-label">σ₂ = T(σ₁)</td></tr>
     <tr><td>…</td><td>…</td><td>{{ tx('遷移規則を繰り返す', 'repeat the transition rule') }}</td></tr>
     <tr><td>t</td><td class="zk-math-label">σₜ</td><td>{{ tx('終了条件', 'final condition') }}</td></tr>
    </tbody>
   </table>
  </div>
  <p class="trace-note">
   {{ tx('状態には，プログラムの位置や変数・メモリの値などを含める．状態を並べただけでは計算の正しさは保証されず，初期条件，隣り合う状態の遷移規則，終了条件を検査する必要がある．', 'A state can include the program location and variable or memory values. Listing states alone does not establish correctness; the initial condition, each transition, and the final condition must also be checked.') }}
  </p>
 </figure>
</template>

<style scoped>
.execution-trace-overview{margin:28px 0;padding:20px;border:1px solid var(--vp-c-divider);border-radius:16px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1)}
.execution-trace-overview figcaption{display:flex;gap:10px;align-items:baseline;font-size:1.1rem;line-height:1.6}
.execution-trace-overview figcaption span{flex:none;font-weight:700}
.trace-intro,.trace-note{margin:12px 0;line-height:1.8}
.trace-flow{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px;margin:20px 0 12px}
.trace-state{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:82px;min-height:66px;padding:8px 10px;border:1px solid var(--vp-c-brand-1);border-radius:12px;background:var(--vp-c-bg);text-align:center}
.trace-state strong{font-size:1.25rem;line-height:1.3}
.trace-state span,.trace-arrow span{font-size:.85rem;color:var(--vp-c-text-2)}
.trace-arrow{display:flex;flex-direction:column;align-items:center;min-width:34px;line-height:1.1}
.trace-arrow b{font-size:1.35rem;color:var(--vp-c-brand-1)}
.trace-ellipsis{font-size:1.3rem;color:var(--vp-c-text-2)}
.trace-rule{text-align:center;line-height:1.8}
.trace-rule code{display:inline-block;margin-left:6px;padding:3px 8px;border-radius:6px;background:var(--vp-c-bg);color:var(--vp-c-text-1);font-weight:700}
.trace-record-arrow{text-align:center;margin:8px 0;color:var(--vp-c-brand-1);font-weight:700;line-height:1.5}
.trace-table-wrap{max-width:760px;margin:0 auto}
.trace-table-wrap h3{margin:8px 0;text-align:center;font-size:1rem}
.trace-table-wrap table{width:100%;border-collapse:collapse;background:var(--vp-c-bg);font-size:.95rem}
.trace-table-wrap th,.trace-table-wrap td{padding:7px 10px;border:1px solid var(--vp-c-divider);text-align:left;line-height:1.55}
.trace-table-wrap th{background:var(--vp-c-bg-alt)}
.trace-table-wrap th:first-child,.trace-table-wrap td:first-child{text-align:center;white-space:nowrap}
.trace-table-wrap th:nth-child(2),.trace-table-wrap td:nth-child(2){text-align:center;white-space:nowrap}
.trace-note{padding-top:10px;border-top:1px solid var(--vp-c-divider)}
@media(max-width:560px){.execution-trace-overview{padding:14px}.trace-flow{gap:6px}.trace-state{min-width:68px;padding:6px}.trace-arrow{min-width:26px}.trace-table-wrap th,.trace-table-wrap td{padding:6px 5px;font-size:.88rem}}
</style>
