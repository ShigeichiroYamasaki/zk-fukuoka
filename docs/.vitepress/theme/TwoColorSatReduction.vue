<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-7" class="two-color-sat" aria-labelledby="two-color-caption">
    <figcaption id="two-color-caption">
      <span>{{ t('図 04-7', 'Figure 04-7') }}</span>
      <strong>{{ t('2彩色のウィットネスからSAT式を作る', 'Build a SAT formula from a 2-coloring witness') }}</strong>
    </figcaption>

    <p class="lead">
      {{ t('頂点の色をビット変数に置き換える．辺ごとに，両端の色が異なる条件を論理式にする．', 'Replace each vertex color with a Boolean variable. For every edge, write a formula requiring different endpoint colors.') }}
    </p>

    <div class="top-panels">
      <section class="panel graph-panel">
        <h3>{{ t('入力グラフ G と一つの色割当', 'Input graph G and one coloring') }}</h3>
        <div class="path-graph" role="img" :aria-label="t('道グラフ A-B-C に色ビット Aは0，Bは1，Cは0を割り当てる', 'Path graph A-B-C with color bits A=0, B=1, and C=0')">
          <div class="vertex bit-zero"><span>A</span><b>0</b></div>
          <div class="edge"><span>{A,B}</span></div>
          <div class="vertex bit-one"><span>B</span><b>1</b></div>
          <div class="edge"><span>{B,C}</span></div>
          <div class="vertex bit-zero"><span>C</span><b>0</b></div>
        </div>
        <p class="graph-note">{{ t('辺は A–B と B–C．同じ色を持つ隣接頂点がないことを検査する．', 'The edges are A–B and B–C. Check that no adjacent vertices share a color.') }}</p>
      </section>

      <section class="panel variable-panel">
        <h3>{{ t('頂点をSAT変数へ対応させる', 'Map vertices to SAT variables') }}</h3>
        <div class="variable-map">
          <div><span>{{ t('頂点', 'Vertex') }}</span><b>A</b><b>B</b><b>C</b></div>
          <div><span>{{ t('変数', 'Variable') }}</span><b>a</b><b>b</b><b>c</b></div>
          <div class="assignment-row"><span>{{ t('割当例', 'Assignment') }}</span><b>0</b><b>1</b><b>0</b></div>
        </div>
        <p class="graph-note">{{ t('0と1が二つの色を表す．この割当では，AとCが同色で，Bは別色である．', 'Bits 0 and 1 represent the two colors. A and C share a color, while B has the other color.') }}</p>
      </section>
    </div>

    <section class="edge-rules">
      <h3>{{ t('各辺の条件を二つの節にする', 'Turn each edge condition into two clauses') }}</h3>
      <div class="rule-row">
        <b class="edge-name">{A,B}</b>
        <span class="math">a ≠ b</span>
        <span class="clauses">(a ∨ b) ∧ (¬a ∨ ¬b)</span>
      </div>
      <div class="rule-row">
        <b class="edge-name">{B,C}</b>
        <span class="math">b ≠ c</span>
        <span class="clauses">(b ∨ c) ∧ (¬b ∨ ¬c)</span>
      </div>
      <p class="rule-note">{{ t('一つ目の節が両端とも0の場合を除き，二つ目の節が両端とも1の場合を除く．', 'The first clause rules out two 0s, and the second rules out two 1s.') }}</p>
    </section>

    <div class="result-row">
      <span class="math">(a,b,c)=(0,1,0)</span>
      <span class="arrow" aria-hidden="true">→</span>
      <span>{{ t('二つの辺条件を満たす', 'satisfies both edge conditions') }}</span>
      <span class="arrow" aria-hidden="true">→</span>
      <strong>{{ t('SAT式は充足可能，答えは yes', 'SAT formula is satisfiable, answer yes') }}</strong>
    </div>
  </figure>
</template>

<style scoped>
.two-color-sat{--tc-bg:var(--vp-c-bg-soft,#f3f7fc);--tc-card:var(--vp-c-bg,#fff);--tc-ink:var(--vp-c-text-1,#172d48);--tc-muted:var(--vp-c-text-2,#405570);--tc-line:var(--vp-c-divider,#91a7bf);--tc-accent:#07685f;box-sizing:border-box;width:100%;max-width:760px;margin:20px auto;padding:16px;border:1px solid var(--tc-line);border-radius:14px;background:var(--tc-bg);color:var(--tc-ink);font-size:15px;line-height:1.5}
:global(.dark) .two-color-sat{--tc-accent:#99ebd8}
.two-color-sat *{box-sizing:border-box;min-width:0}
.two-color-sat figcaption{display:flex;flex-wrap:wrap;gap:8px 11px;align-items:baseline;margin:0 0 7px;font-size:16px;line-height:1.5}
.two-color-sat figcaption span{flex:none;color:var(--tc-accent);font:700 15px/1.5 monospace;white-space:nowrap}
.two-color-sat figcaption strong{font-size:16px}
.lead{margin:5px 0 10px;font-size:14px}
.top-panels{display:grid;grid-template-columns:1.08fr .92fr;gap:10px}
.panel,.edge-rules{padding:11px;border:1px solid var(--tc-line);border-radius:9px;background:var(--tc-card)}
.panel h3,.edge-rules h3{margin:0 0 8px;color:var(--tc-accent);font-size:14px;line-height:1.45}
.path-graph{display:grid;grid-template-columns:52px minmax(34px,1fr) 52px minmax(34px,1fr) 52px;align-items:center;max-width:360px;margin:10px auto 8px}
.vertex{display:grid;place-items:center;align-content:center;width:52px;height:52px;border:2px solid;border-radius:50%;font-size:13px;line-height:1.2}
.vertex span{font-weight:650}
.vertex b{font-size:15px}
.bit-zero{border-color:#08776b;background:color-mix(in srgb,#08776b 12%,var(--tc-card))}
.bit-one{border-color:#a26612;background:color-mix(in srgb,#a26612 13%,var(--tc-card))}
.edge{position:relative;height:2px;background:var(--tc-line)}
.edge span{position:absolute;left:50%;bottom:5px;transform:translateX(-50%);padding:0 3px;background:var(--tc-card);color:var(--tc-muted);font-size:11px;line-height:1.2;white-space:nowrap}
.graph-note{margin:5px 0 0;color:var(--tc-muted);font-size:12px;line-height:1.45}
.variable-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;text-align:center}
.variable-map>div{display:contents}
.variable-map span,.variable-map b{display:grid;place-items:center;min-height:30px;padding:3px 2px;border:1px solid var(--tc-line);border-radius:4px;font-size:13px}
.variable-map span{color:var(--tc-muted);font-size:11px}
.variable-map b{font-weight:650}
.assignment-row b{border-color:var(--tc-accent);background:color-mix(in srgb,var(--tc-accent) 10%,var(--tc-card))}
.edge-rules{margin-top:10px}
.rule-row{display:grid;grid-template-columns:64px 70px minmax(0,1fr);gap:6px;align-items:center;padding:6px 0;border-top:1px solid var(--tc-line);font-size:13px}
.edge-name{color:var(--tc-muted);font-size:12px;text-align:center}
.math,.clauses{font-family:var(--zk-math-font-family,"Times New Roman",serif);font-style:italic}
.clauses{overflow-wrap:anywhere}
.rule-note{margin:5px 0 0;color:var(--tc-muted);font-size:12px;line-height:1.45}
.result-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:5px 9px;margin-top:10px;padding:9px;border:1px solid var(--tc-accent);border-radius:8px;background:var(--tc-card);font-size:13px;text-align:center}
.arrow{color:var(--tc-accent);font-size:16px}
.result-row strong{color:var(--tc-accent)}
@media(max-width:620px){.two-color-sat{padding:12px}.top-panels{grid-template-columns:1fr}.panel{padding:9px}.path-graph{max-width:340px}.rule-row{grid-template-columns:48px 58px minmax(0,1fr);gap:4px;font-size:12px}.clauses{font-size:13px}.result-row{gap:4px 7px}}
</style>
