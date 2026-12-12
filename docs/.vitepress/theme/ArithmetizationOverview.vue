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
        <div><b>{{ t('公開する言明 x', 'Public statement x') }}</b><p>{{ t('公開入力a・期待する出力y．PとTも固定し，検証対象に結び付ける．', 'Public input a and claimed output y. Bind verification to the fixed P and T.') }}</p></div>
        <div><b>{{ t('秘密のウィットネス w', 'Private witness w') }}</b><p>{{ t('秘密入力b．制約用には中間値・実行トレースuも用意する．', 'Private input b. Intermediate values or an execution trace u also supply the constraint assignment.') }}</p></div>
      </div>
      <div class="ao-equation"><span class="zk-math-label">R(x,w)=1 ⇔ P(a,b)=y</span> {{ t('（規定の範囲・T以内で正常終了）', '(valid ranges; successful termination within T)') }}</div>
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
          <div class="ao-equation zk-math-label">t=x²,　s=tx,　y=s+x+5</div>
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
      <div class="ao-equation">{{ t('証明者：x, w, u → 証明π　→　検証者：x, π, 検証鍵・パラメータ', 'Prover: x, w, u → proof π → Verifier: x, π, verification key / parameters') }}</div>
      <p>{{ t('制約・プログラムと公開入力への結び付けを保証する．多項式検査を使う構成では，次数上限や評価値の正しさも保証し，ランダムなチャレンジを使う場合はその前に多項式を固定する．', 'Bind the proof to the constraints, program, and public inputs. Polynomial tests also need degree bounds and authentic evaluations; when random challenges are used, fix the polynomials beforehand.') }}</p>
      <p class="ao-small">{{ t('充足割当を検査することと，未知の割当を探索することは別である．算術化だけでは，ゼロ知識性・知識の健全性・簡潔性は得られない．それらを満たす証明系が別途必要になる．', 'Checking an assignment differs from searching for one. Arithmetization alone gives neither zero knowledge, knowledge soundness, nor succinctness; these require a suitable proof system.') }}</p>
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
</style>
