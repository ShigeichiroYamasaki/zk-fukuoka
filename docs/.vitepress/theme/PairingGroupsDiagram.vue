<script setup>
defineProps({ en: Boolean });
</script>

<template>
  <figure id="figure-07-2" class="pairing-groups" aria-labelledby="pairing-groups-caption">
    <div class="pairing-groups-wide" role="img" :aria-label="en ? 'G1 and G2 are elliptic-curve point groups with addition. The pairing maps one point from each group into the multiplicative subgroup GT.' : 'G₁とG₂は点の加法を使う楕円曲線群である．ペアリングは各群から一点ずつ受け取り，乗法群 Gₜ へ写す．'">
      <svg viewBox="0 0 960 340" aria-hidden="true">
        <defs>
          <marker id="pairing-arrow-07" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" />
          </marker>
        </defs>
        <g class="pg-boxes">
          <rect x="24" y="28" width="320" height="112" rx="14" />
          <rect x="24" y="198" width="320" height="112" rx="14" />
          <rect class="pg-pairing-box" x="420" y="106" width="150" height="124" rx="18" />
          <rect x="652" y="91" width="284" height="154" rx="14" />
        </g>
        <g class="pg-copy">
          <text x="48" y="63" class="pg-title">G₁：{{ en ? 'elliptic-curve points' : '楕円曲線上の点' }}</text>
          <text x="48" y="94">{{ en ? 'subgroup of order q' : '位数 q の部分群' }}</text>
          <text x="48" y="121">{{ en ? 'operation: point addition' : '演算：点の加法' }}</text>
          <text x="48" y="233" class="pg-title">G₂：{{ en ? 'a second point group' : '別の点群' }}</text>
          <text x="48" y="264">{{ en ? 'subgroup of order q' : '位数 q の部分群' }}</text>
          <text x="48" y="291">{{ en ? 'operation: point addition' : '演算：点の加法' }}</text>
          <text x="495" y="151" text-anchor="middle" class="pg-pairing-title">e(P,Q)</text>
          <text x="495" y="183" text-anchor="middle">{{ en ? 'pairing' : 'ペアリング' }}</text>
          <text x="495" y="207" text-anchor="middle">{{ en ? 'point × point → element' : '点 × 点 → 元' }}</text>
          <text x="677" y="128" class="pg-title">Gₜ：{{ en ? 'multiplicative subgroup' : '拡大体の乗法部分群' }}</text>
          <text x="677" y="164">{{ en ? 'nonzero elements of Fₚᵏ' : 'Fₚᵏ の 0 でない元' }}</text>
          <text x="677" y="194">{{ en ? 'operation: multiplication · order q' : '演算：掛け算 · 位数 q' }}</text>
          <text x="677" y="224">{{ en ? 'identity: 1' : '単位元：1' }}</text>
        </g>
        <g class="pg-arrows" marker-end="url(#pairing-arrow-07)">
          <path d="M344 84 C380 84 390 130 420 144" />
          <path d="M344 254 C380 254 390 208 420 194" />
          <path d="M570 168 L640 168" />
        </g>
        <g class="pg-input-labels">
          <text x="360" y="68">P ∈ G₁</text>
          <text x="360" y="278">Q ∈ G₂</text>
          <text x="579" y="151">{{ en ? 'output' : '出力' }}</text>
        </g>
      </svg>
    </div>

    <div class="pairing-groups-compact" role="img" :aria-label="en ? 'Two point groups feed the pairing, which returns an element of the multiplicative group GT.' : '二つの点群からペアリングへ入力し，乗法群 Gₜ の元を得る．'">
      <div class="pg-mobile-inputs">
        <section class="pg-mobile-group">
          <strong>G₁</strong>
          <span>{{ en ? 'elliptic-curve points' : '楕円曲線上の点' }}</span>
          <small>{{ en ? 'addition · order q' : '点の加法 · 位数 q' }}</small>
        </section>
        <section class="pg-mobile-group">
          <strong>G₂</strong>
          <span>{{ en ? 'a second point group' : '別の点群' }}</span>
          <small>{{ en ? 'addition · order q' : '点の加法 · 位数 q' }}</small>
        </section>
        <div class="pg-mobile-input-arrow"><span>P ∈ G₁</span><b aria-hidden="true">↓</b></div>
        <div class="pg-mobile-input-arrow"><span>Q ∈ G₂</span><b aria-hidden="true">↓</b></div>
      </div>
      <div class="pg-mobile-pairing"><strong>e(P,Q)</strong><span>{{ en ? 'pairing' : 'ペアリング' }}</span></div>
      <div class="pg-mobile-output-arrow" aria-hidden="true">↓ {{ en ? 'output' : '出力' }} ↓</div>
      <section class="pg-mobile-target">
        <strong>Gₜ</strong>
        <span>{{ en ? 'nonzero field elements' : '拡大体の 0 でない元' }}</span>
        <small>{{ en ? 'multiplication · order q · identity 1' : '掛け算 · 位数 q · 単位元 1' }}</small>
      </section>
    </div>

    <figcaption id="pairing-groups-caption">
      <strong>{{ en ? 'Figure 07-2: A pairing maps two additive point groups into a multiplicative group.' : '図 07-2：点の加法群から体の乗法群へ写すペアリング．' }}</strong>
      {{ en ? 'G₁ and G₂ are input groups of points; Gₜ is an output group whose nonzero field elements are multiplied. The groups share order q, but their elements and operations differ.' : 'G₁，G₂は点を足す入力群，Gₜは拡大体の0でない元を掛ける出力群である．三つの群は同じ位数 q を持つが，要素と演算は異なる．' }}
    </figcaption>
  </figure>
</template>

<style scoped>
.pairing-groups{--pg-ink:var(--vp-c-text-1);--pg-muted:var(--vp-c-text-2);--pg-line:var(--vp-c-divider);--pg-accent:var(--vp-c-brand-1);margin:24px 0;color:var(--pg-ink)}
.pairing-groups-wide{max-width:100%;overflow:hidden}
.pairing-groups-wide svg{display:block;width:100%;max-width:960px;height:auto;margin:auto;border:1px solid var(--pg-line);border-radius:12px;background:var(--vp-c-bg)}
.pg-boxes rect{fill:var(--vp-c-bg-soft);stroke:var(--pg-line);stroke-width:2}
.pg-boxes .pg-pairing-box{fill:var(--vp-c-brand-soft);stroke:var(--pg-accent)}
.pg-copy{fill:var(--pg-ink);font:17px system-ui,sans-serif}
.pg-copy .pg-title{font-size:24px;font-weight:700}
.pg-copy .pg-pairing-title{font-size:28px;font-weight:700}
.pg-arrows{fill:none;stroke:var(--pg-accent);stroke-width:3}
.pg-arrows marker path{fill:var(--pg-accent)}
.pg-input-labels{fill:var(--pg-muted);font:15px system-ui,sans-serif}
.pairing-groups-compact{display:none}
.pairing-groups figcaption{margin-top:10px;font-size:14px;line-height:1.7}
@media(max-width:640px){
  .pairing-groups-wide{display:none}
  .pairing-groups-compact{display:grid;gap:10px}
  .pg-mobile-inputs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .pg-mobile-group,.pg-mobile-target{display:grid;gap:4px;min-width:0;padding:10px;border:1px solid var(--pg-line);border-radius:9px;background:var(--vp-c-bg-soft);text-align:center;overflow-wrap:anywhere}
  .pg-mobile-group strong,.pg-mobile-target strong{color:var(--pg-accent);font-size:17px}
  .pg-mobile-group span,.pg-mobile-target span{font-size:12px;line-height:1.4}
  .pg-mobile-group small,.pg-mobile-target small{font-size:11px;line-height:1.4;color:var(--pg-muted)}
  .pg-mobile-input-arrow{display:grid;justify-items:center;gap:1px;color:var(--pg-accent);font-size:12px;line-height:1.2}
  .pg-mobile-input-arrow b{font-size:19px}
  .pg-mobile-pairing{display:grid;justify-items:center;gap:2px;margin-inline:auto;width:min(100%,220px);padding:10px;border:2px solid var(--pg-accent);border-radius:10px;background:var(--vp-c-brand-soft)}
  .pg-mobile-pairing strong{font-size:20px}
  .pg-mobile-pairing span{font-size:12px}
  .pg-mobile-output-arrow{text-align:center;color:var(--pg-accent);font-size:13px;font-weight:700}
}
</style>
