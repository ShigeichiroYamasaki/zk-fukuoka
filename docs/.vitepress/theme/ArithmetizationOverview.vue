<script setup>
const props = defineProps({ en: Boolean });
const t = (ja, en) => props.en ? en : ja;
</script>

<template>
  <figure id="figure-04-4" class="arith-overview" aria-labelledby="arith-caption">
    <figcaption id="arith-caption"><span>{{ en ? 'Figure' : '図' }} 04-4</span><strong>{{ t('プログラムの正しい実行を，満たすべき制約へ翻訳する', 'Translating correct program execution into constraints') }}</strong></figcaption>
    <section class="ao-box">
      <h3>{{ t('① 何を確認するかを固定する', '① Fix the computation and its claim') }}</h3>
      <p>{{ t('プログラムP，入力長，実行ステップ上限T，整数のビット幅・オーバーフロー規則を決める．', 'Fix program P, input length, step bound T, integer widths, and overflow rules.') }}</p>
      <div class="ao-columns">
        <div><b>{{ t('公開情報 x=(P,y)', 'Public information x=(P,y)') }}</b><p>{{ t('例：計算規則 P(a)=a³+a+5 と期待する出力 y=35．この計算規則と出力を，証明者と検証者の双方が知る．', 'Example: the computation P(a)=a³+a+5 and its expected output y=35. Both prover and verifier know this computation and output.') }}</p></div>
        <div><b>{{ t('秘密のウィットネス w', 'Private witness w') }}</b><p>{{ t('例：証明者が持つ入力 a=3．算術化では，中間値 t=9，s=27 も制約を満たす割当の一部として使う．', 'Example: the prover holds input a=3. Arithmetization also uses intermediate values t=9 and s=27 as part of the satisfying assignment.') }}</p></div>
      </div>
      <div class="ao-equation"><span class="zk-math-label">R(x,w)=1 ⇔ P(w)=y</span> {{ t('（例では x=(P,35)，w=3）', '(in the example, x=(P,35), w=3)') }}</div>
    </section>
    <div class="ao-arrow" aria-hidden="true">↓</div>
    <section class="ao-box">
      <h3>{{ t('② 計算をどの形式で表すか選ぶ', '② Choose a representation for the computation') }}</h3>
      <p>{{ t('ここでは三つの入口を区別する．ブール回路は一般のNP計算を回路にできることを示す理論上の経路，算術回路と実行トレースは具体的な算術化で直接使える表現である．', 'Distinguish three starting points. Boolean circuits provide a theoretical route showing how general NP computations become circuits; arithmetic circuits and execution traces are representations that can directly feed concrete arithmetization.') }}</p>
      <div class="ao-routes">
        <div class="ao-route">
          <b>{{ t('理論上の一般性：ブール回路', 'Generality: Boolean circuit') }}</b>
          <p>{{ t('NP関係の検証器を回路に展開し，公開入力 x を固定した Cₓ を作る．ウィットネス w を入力したとき，受理すれば出力は1になる．Cook–Levin定理を使う議論はこちらにつながる．', 'Expand an NP-relation verifier into a circuit Cₓ with public input x fixed. On witness w, acceptance produces output 1. This is the route used in the Cook–Levin complexity argument.') }}</p>
          <div class="ao-equation zk-math-label">R(x,w)=1 ⇔ Cₓ(w)=1</div>
          <p class="ao-small">{{ t('これは一般性を説明するための正規形であり，算術回路を必ずブール回路に変換するという意味ではない．', 'This is a normal form for explaining generality; it does not mean arithmetic circuits must first be converted to Boolean circuits.') }}</p>
        </div>
        <div class="ao-route">
          <b>{{ t('実装の直接経路：算術回路', 'Direct implementation: arithmetic circuit') }}</b>
          <p>{{ t('加算・乗算を有限体上で行う計算は，その演算ゲートをそのまま制約にできる．ブール回路への変換は要らない．', 'A computation using addition and multiplication over a finite field can encode those arithmetic gates directly as constraints. No Boolean-circuit conversion is needed.') }}</p>
          <div class="ao-equation zk-math-label">t=a²,　s=ta,　y=s+a+5</div>
        </div>
        <div class="ao-route">
          <b>{{ t('実装の直接経路：実行トレース', 'Direct implementation: execution trace') }}</b>
          <p>{{ t('反復計算などは，各時点の状態を行に並べ，隣り合う行の関係を記録できる．これはAIRの出発点になる．', 'For iterative computations, list each state as a row and record the relation between neighboring rows. This is the starting point for AIR.') }}</p>
          <div class="ao-equation zk-math-label">u₀　→　u₁　→　u₂　→　…</div>
        </div>
      </div>
    </section>
    <div class="ao-arrow" aria-hidden="true">↓</div>
    <section class="ao-box">
      <h3>{{ t('③ 出発点に応じた制約を作る', '③ Build constraints for the chosen starting point') }}</h3>
      <div class="ao-routes">
        <div class="ao-route">
          <b>{{ t('ブール回路 → 有限体', 'Boolean circuit → finite field') }}</b>
          <p>{{ t('回路のビット値を保つため，各ビット v に v(v−1)=0 を課す．ANDゲートは t=ab と表せる．出力条件も制約に含める．', 'To keep each wire Boolean, constrain every bit v by v(v−1)=0. An AND gate is t=ab; include the required output condition too.') }}</p>
        </div>
        <div class="ao-route">
          <b>{{ t('算術回路 → 有限体', 'Arithmetic circuit → finite field') }}</b>
          <p>{{ t('乗算ゲート t=ab は直接R1CS制約にし，加算などの線形関係も制約にする．値がビットでないなら，ビット条件を一律に加える必要はない．', 'Encode a multiplication gate t=ab directly as an R1CS constraint, and encode additions as linear relations. Do not add bit constraints unless the values are meant to be bits.') }}</p>
        </div>
        <div class="ao-route">
          <b>{{ t('実行トレース → AIR', 'Execution trace → AIR') }}</b>
          <p>{{ t('各行の状態に，行間の遷移制約と初期・最終状態の境界制約を課す．R1CSやQAPを経由しなくてよい．', 'Constrain each row with transition relations and initial/final boundary conditions. This route need not pass through R1CS or QAP.') }}</p>
        </div>
      </div>
      <div class="ao-example">
        <b>{{ t('具体例：制約充足問題（𝔽₁₀₁上）', 'Concrete CSP example (over 𝔽₁₀₁)') }}</b>
        <div class="ao-equation zk-math-label">a·a=t,　t·a=s,　(s+a+5)·1=y,　y=35</div>
        <p>{{ t('割当 (a,t,s,y)=(3,9,27,35) は全条件を満たす．算術化では，回路を起点にR1CSを作り，その制約をQAPの多項式にまとめる方法がある．実行トレースを起点にAIRを作る方法もある．いずれも，対応する制約が元の計算の正しさを表すようにする．', 'The assignment (a,t,s,y)=(3,9,27,35) satisfies every condition. One route starts from a circuit, forms R1CS constraints, and combines them as QAP polynomials. Another starts from an execution trace and forms AIR. Each route must make its constraints express the correctness of the original computation.') }}</p>
      </div>
      <div class="ao-equation">{{ t('いずれも：正しい実行 ⇔ 対応するすべての制約が成立', 'In each route: correct execution ⇔ all corresponding constraints hold') }}</div>
      <p class="ao-small">{{ t('整数計算を有限体で表す場合は，範囲・桁上がり・比較・分岐の条件も必要に応じて制約化する．mod pで等しいことだけでは，整数として等しいとは限らない．', 'When encoding integer computation in a finite field, constrain ranges, carries, comparisons, and branches as needed. Equality modulo p alone does not imply integer equality.') }}</p>
    </section>
    <div class="ao-arrow" aria-hidden="true">↓</div>
    <section class="ao-box">
      <h3>{{ t('④ 同じ正しさを，目的に合う表現へ', '④ Choose a constraint representation') }}</h3>
      <div class="ao-columns">
        <div><b>R1CS → QAP</b><p>{{ t('算術回路を直接制約化できる．ブール回路を使う場合は，ビット条件を含む制約にしてからR1CSで表す．QAPはR1CSの制約を多項式の整除性にまとめる．', 'Arithmetic circuits can be constrained directly. A Boolean-circuit route first includes bit constraints, then uses R1CS. QAP summarizes R1CS constraints as a polynomial divisibility condition.') }}</p></div>
        <div><b>AIR</b><p>{{ t('実行トレースの各行を，遷移制約・境界制約で結ぶ．算術回路やブール回路への変換を必須としない．', 'Connect trace rows through transition and boundary constraints. No conversion to an arithmetic or Boolean circuit is required.') }}</p></div>
      </div>
      <p class="ao-small">{{ t('ブール回路はNPの一般性を示す理論上の経路である．実装上の出発点は対象の計算に合わせて選ぶ．', 'The Boolean-circuit route establishes generality for NP. Implementations choose a starting representation suited to the computation.') }}</p>
    </section>
    <div class="ao-arrow" aria-hidden="true">↓</div>
    <section class="ao-box">
      <h3>{{ t('⑤ 割当を使って証明し，公開情報で検証する', '⑤ Prove with the assignment; verify against public information') }}</h3>
      <div class="ao-shared-input"><b>{{ t('両者が共有する公開情報', 'Public information known to both') }}</b><span class="zk-math-label">x=(P,y=35)</span></div>
      <div class="ao-proof-flow">
        <div class="ao-proof-actor">
          <b>{{ t('証明者', 'Prover') }}</b>
          <p>{{ t('秘密のウィットネス a=3 と中間値 t=9，s=27 を使い，制約を満たす割当を準備する．', 'Uses the private witness a=3 and intermediate values t=9 and s=27 to prepare a satisfying assignment.') }}</p>
        </div>
        <div class="ao-proof-arrow" :aria-label="t('証明 π を検証者へ送る', 'Send proof π to verifier')">{{ t('証明 π →', 'proof π →') }}</div>
        <div class="ao-proof-actor">
          <b>{{ t('検証者', 'Verifier') }}</b>
          <p>{{ t('公開情報 x，証明 π，公開検証情報を使って確認する．ゼロ知識証明系では，a，t，sそのものは受け取らない．', 'Checks using public information x, proof π, and public verification data. In a zero-knowledge proof system, it does not receive a, t, or s themselves.') }}</p>
        </div>
      </div>
      <p>{{ t('充足割当から証明 π を作るのは，その算術化を使う証明系である．検証者は未知の割当を探索するのではなく，提示された証明を公開情報に照らして検査する．', 'A proof system built on the arithmetization turns a satisfying assignment into proof π. The verifier does not search for an unknown assignment; it checks the submitted proof against the public information.') }}</p>
      <p class="ao-small">{{ t('算術化だけではウィットネスを隠せず，ゼロ知識性・知識の健全性・簡潔性も得られない．それらを保証する証明系が別途必要である．', 'Arithmetization alone neither hides the witness nor provides zero knowledge, knowledge soundness, or succinctness. A proof system must provide those guarantees.') }}</p>
    </section>
  </figure>
</template>

<style scoped>
.arith-overview{--ao-bg:#f3f7fc;--ao-card:#fff;--ao-ink:#172d48;--ao-line:#91a7bf;--ao-accent:#07685f;margin:32px 0;padding:24px;border:1px solid var(--ao-line);border-radius:18px;background:var(--ao-bg);color:var(--ao-ink);scroll-margin-top:100px}
:global(.dark) .arith-overview{--ao-bg:#19283b;--ao-card:#22364d;--ao-ink:#f1f6fc;--ao-line:#6f849d;--ao-accent:#99ebd8}
figcaption{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;margin-bottom:20px}figcaption span{white-space:nowrap;font:700 16px/1.5 monospace;color:var(--ao-accent)}
.ao-box{padding:16px;border:1px solid var(--ao-line);border-radius:10px;background:var(--ao-card)}.ao-box h3{margin:0 0 10px;border:0;font-size:16px;line-height:1.6}.ao-box p{font-size:14px;line-height:1.8;margin:8px 0}.ao-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}.ao-columns>div{border-left:3px solid var(--ao-accent);padding-left:12px}.ao-routes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:12px 0}.ao-route{border-left:3px solid var(--ao-accent);padding:4px 0 4px 12px;min-width:0}.ao-route>b{display:block;color:var(--ao-accent);line-height:1.6}.ao-equation{padding:10px;background:var(--ao-bg);border-radius:6px;font-size:14px;overflow-wrap:anywhere;line-height:1.8}.ao-arrow{text-align:center;color:var(--ao-accent);font-size:25px}.ao-small{font-size:13px!important}
@media(max-width:850px){.ao-routes{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.arith-overview{padding:14px}.ao-box{padding:12px}.ao-columns,.ao-routes{grid-template-columns:1fr}figcaption{font-size:15px}}
.ao-example {
  margin: 12px 0;
  padding: 12px;
  border-left: 3px solid var(--ao-accent);
  border-radius: 6px;
  background: var(--ao-bg);
}

.ao-example > b {
  display: block;
  margin-bottom: 6px;
  color: var(--ao-accent);
}

.ao-example p {
  margin: 8px 0 0;
  font-size: 15px;
  line-height: 1.7;
}

.ao-shared-input {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 12px;
  align-items: baseline;
  margin: 10px 0;
  padding: 10px;
  border: 1px solid var(--ao-line);
  border-radius: 8px;
  background: var(--ao-bg);
  font-size: 15px;
}

.ao-shared-input b {
  color: var(--ao-accent);
}

.ao-proof-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}

.ao-proof-actor {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--ao-line);
  border-radius: 8px;
  background: var(--ao-card);
}

.ao-proof-actor > b {
  color: var(--ao-accent);
  font-size: 15px;
}

.ao-proof-actor p {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.7;
}

.ao-proof-arrow {
  display: grid;
  place-items: center;
  color: var(--ao-accent);
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}

.ao-box p {
  font-size: 15px;
}

.ao-equation {
  font-size: 15px;
}

.ao-small {
  font-size: 14px !important;
}

@media (max-width: 600px) {
  .ao-proof-flow {
    grid-template-columns: 1fr;
  }

  .ao-proof-arrow {
    min-height: 32px;
  }
}
</style>
