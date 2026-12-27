// Bilingual, lecture-specific diagrams. Numeric examples are checked in scripts/check-lecture-diagrams.mjs.
export const diagrams = {
  "02-1": {
    "section": "2.2",
    "type": "compare",
    "title": [
      "確率変数 X と Y：記録全体の分布を比較する",
      "Random variables X and Y: compare distributions of the whole record"
    ],
    "top": [
      "固定するもの：V*，有効な組 (x, w) ∈ R，補助入力 z\nx や w をランダムに選んで平均するのではない．",
      "Fix V*, a valid pair (x, w) ∈ R, and auxiliary input z.\nDo not sample and average over x or w."
    ],
    "nodes": [
      {
        "title": [
          "実際の対話 → 確率変数 X",
          "Real interaction → random variable X"
        ],
        "body": [
          "P は x, w を，V* は x, z を使う．\n乱数 r_P と r_V を独立に選ぶ．\nX は V* の view：公開入力・補助入力・自分の乱数・受信メッセージの記録全体．",
          "P uses x, w; V* uses x, z.\nSample r_P and r_V independently.\nX is V*’s view: public and auxiliary inputs, its own randomness, and received messages."
        ],
        "formula": "X = (x, z, r_V, m₁, …, m_k)"
      },
      {
        "title": [
          "シミュレーション → 確率変数 Y",
          "Simulation → random variable Y"
        ],
        "body": [
          "S は x, z と独自の乱数 r_S を使う．\nw は与えない．\nY は X と同じ形式で生成した記録．\n同じ S で，すべての有効な w に対応する．",
          "S uses x, z and its own randomness r_S.\nIt receives no w.\nY is a generated record in the same format as X.\nOne S must work for every valid w."
        ],
        "formula": "Y = S(x, z; r_S)"
      }
    ],
    "bottom": [
      "比べる量：各記録 t の出現確率 Pr[X = t] と Pr[Y = t]\n\n完全ゼロ知識：すべての t で出現確率が一致\n統計的ゼロ知識：統計距離 Δ(X, Y) ≤ negl(n)\n計算量的ゼロ知識：任意の効率的な識別者 D について\n|Pr[D(x, z, X) = 1] − Pr[D(x, z, Y) = 1]| ≤ negl(n)",
      "Compare each record’s probability: Pr[X = t] versus Pr[Y = t]\n\nPerfect ZK: equal probabilities for every t\nStatistical ZK: statistical distance Δ(X, Y) ≤ negl(n)\nComputational ZK: for every efficient distinguisher D,\n|Pr[D(x, z, X) = 1] − Pr[D(x, z, Y) = 1]| ≤ negl(n)"
    ],
    "note": [
      "本文と同じく n = |x|．確率は記録生成の乱数について取り，識別時は D の乱数も含める．受理・拒否だけでなく view 全体の分布を比較する．個々の実行で X と Y が同じ値になることは要求しない．",
      "As in the text, n = |x|. Probabilities are over record-generation randomness, plus D’s randomness when distinguishing. Compare the entire view, not only acceptance. Individual executions need not produce equal records."
    ]
  },
  "02-3": {
    "section": "3.2.1",
    "type": "oracle-structure",
    "title": [
      "構成図：抽出器と対話関数オラクル",
      "Structure: extractor and interactive-function oracle"
    ],
    "structure": {
      "title": ["証明者の振る舞いを確率分布として表す", "Representing the prover's behavior as a probability distribution"],
      "proverTitle": ["証明者 P*", "Prover P*"],
      "proverBody": ["公開入力 x とメッセージのプレフィックス η に応じて，次のメッセージの確率分布を定める．", "For public input x and message prefix η, its behavior determines a probability distribution for the next message."],
      "abstraction": ["この振る舞いを対話関数オラクルとして扱う", "Treat this behavior as an interactive-function oracle"],
      "extractorTitle": ["抽出器 E", "Extractor E"],
      "publicInputLabel": ["公開入力", "Public input"],
      "prefixLabel": ["メッセージのプレフィックス", "Message prefix"],
      "queryLabel": ["問い合わせ", "Query"],
      "responseLabel": ["応答", "Response"],
      "oracleTitle": ["対話関数オラクル P*", "Interactive-function oracle for P*"],
      "oracleBody": ["(x, η) に対応する次メッセージの確率分布を使う．", "Uses the next-message probability distribution associated with (x, η)."],
      "distributionLabel": ["次のメッセージの確率分布", "Next-message probability distribution"],
      "note": ["抽出器は公開入力 x とプレフィックス η を指定する．オラクルは分布 P*ₓ[η] からメッセージ m を一つ返す．抽出器に証明者のプログラム，内部乱数列，内部状態は渡されない．", "The extractor specifies public input x and prefix η. The oracle returns one message m sampled from P*ₓ[η]. The prover's program, private random tape, and internal state are not given to the extractor."]
    }
  },
  "02-4": {
    "section": "3.2.1",
    "type": "extractor-access",
    "title": [
      "抽出器が証明者にアクセスする二つのモデル",
      "Two models of extractor access to a prover"
    ],
    "lead": [
      "左はプレフィックスを指定し，確率分布に従う次の応答を受け取る抽象モデル．右は証明者を実際に実行し，指定位置への巻き戻しを認めるモデルである．",
      "Left: an abstract model that samples a next message for a specified prefix. Right: a model that runs the prover and permits rewinding to a specified point."
    ],
    "note": [
      "図は二つの代表的なアクセス方式を比較する．証明者をどのように呼び出せるか，乱数や状態をどう扱うか，コストをどう数えるかは，採用する知識の健全性の定義で指定する．",
      "The figure compares two representative access methods. The knowledge-soundness definition specifies how the prover can be queried, how randomness and state are handled, and how costs are counted."
    ],
    "allowedLabel": ["認められるアクセス", "Permitted access"],
    "excludedLabel": ["渡されない情報", "Information not given"],
    "models": [
      {
        "title": ["対話関数オラクルモデル", "Interactive-function oracle model"],
        "intro": [
          "空のプレフィックス ε から最初のメッセージ t を得た後，η₁=(t,c₁) と η₂=(t,c₂) を別々に指定する．どちらも同じ t を含む会話履歴への問い合わせである．",
          "After obtaining the first message t from the empty prefix ε, the extractor separately specifies η₁=(t,c₁) and η₂=(t,c₂). Both queries use a conversation history containing the same t."
        ],
        "actors": [
          {"name": ["抽出器 E", "Extractor E"], "short": ["E", "E"]},
          {"name": ["対話関数オラクル P*", "Interactive-function oracle P*"], "short": ["オラクル", "Oracle"]}
        ],
        "events": [
          {"kind": "action", "actor": 0, "label": ["公開入力 x を受け取る", "Receive public input x"]},
          {"kind": "message", "from": 0, "to": 1, "label": ["空のプレフィックス ε を指定", "Specify empty prefix ε"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["最初のメッセージ t を返す", "Return first message t"]},
          {"kind": "message", "from": 0, "to": 1, "label": ["η₁=(t,c₁) を指定", "Specify η₁=(t,c₁)"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["分布 P*ₓ[η₁] に従う応答 s₁", "Sample response s₁ from P*ₓ[η₁]"]},
          {"kind": "message", "from": 0, "to": 1, "label": ["η₂=(t,c₂) を指定（c₂≠c₁）", "Specify η₂=(t,c₂), where c₂≠c₁"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["分布 P*ₓ[η₂] に従う応答 s₂", "Sample response s₂ from P*ₓ[η₂]"]}
        ],
        "allowed": [
          "公開入力 x と，指定したプレフィックスに続く応答を一つ受け取る．異なる問い合わせ文字列への応答は互いに独立に選ばれる．",
          "Public input x and a sample of the next message for each specified prefix. Responses to distinct query strings are sampled independently."
        ],
        "excluded": [
          "証明者のプログラム，秘密の補助入力，内部乱数列，内部メモリ，実行状態の保存・復元．",
          "The prover's program, private auxiliary input, private random tape, internal memory, and saving or restoring execution state."
        ]
      },
      {
        "title": ["巻き戻し可能なブラックボックスモデル", "Resettable black-box model"],
        "intro": [
          "この例では，証明者の実行をコミットメント t の直後に戻し，同じ状態・同じ乱数から別の実行を始めることを許す．",
          "In this example, the prover can be restored to the point just after commitment t and run again from the same state and randomness."
        ],
        "actors": [
          {"name": ["抽出器 E", "Extractor E"], "short": ["E", "E"]},
          {"name": ["証明者 P*", "Prover P*"], "short": ["P*", "P*"]}
        ],
        "events": [
          {"kind": "action", "actor": 0, "label": ["公開入力 x で実行開始", "Start execution on public input x"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["コミットメント t", "Commitment t"]},
          {"kind": "message", "from": 0, "to": 1, "label": ["チャレンジ c₁", "Challenge c₁"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["応答 s₁", "Response s₁"]},
          {"kind": "action", "actor": 0, "label": ["t の直後まで状態を復元", "Restore state to just after t"]},
          {"kind": "message", "from": 0, "to": 1, "label": ["別のチャレンジ c₂ ≠ c₁", "Different challenge c₂ ≠ c₁"]},
          {"kind": "message", "from": 1, "to": 0, "label": ["応答 s₂", "Response s₂"]}
        ],
        "allowed": [
          "定義で指定した時点までの実行状態の復元と再実行．送れるチャレンジ，乱数の再利用，回数，時間コストも定義する．",
          "Restoring and rerunning the execution to a point specified by the definition. The definition also sets allowed challenges, randomness reuse, attempt limits, and time costs."
        ],
        "excluded": [
          "証明者の秘密メモリを読むこと．巻き戻し権限は通常の検証者にはなく，抽出器モデルに明記する．",
          "Reading the prover's private memory. Ordinary verifiers do not have rewind access; it must be stated in the extractor model."
        ]
      }
    ],
    "conclusion": [
      "二つのモデルは証明者へのアクセス方法が異なる．どちらのモデルを使うかを明示して初めて，抽出器に何が許され，どの計算量保証が成り立つかが定まる．",
      "The models grant different kinds of access to the prover. Stating the model determines what the extractor may do and which complexity guarantee is being claimed."
    ]
  },
  "02-5": {
    "section": "3.2",
    "type": "flow",
    "title": [
      "仮想の攻撃者から困難問題の解法を作る：抽出と安全性の論理",
      "Turn a hypothetical attacker into a solver for a hard problem: extraction and the security argument"
    ],
    "top": [
      "還元アルゴリズム B が，仮定した攻撃者 A と抽出器 E を組み合わせて困難問題を解く流れ．実際の認証サーバは抽出器を動かさない．",
      "A reduction algorithm B combines the assumed attacker A with extractor E to solve a hard problem. A real authentication server does not run the extractor."
    ],
    "nodes": [
      {
        "title": [
          "1. 効率的な攻撃者 A を仮定",
          "1. Assume an efficient attacker A"
        ],
        "body": [
          "A は公開値 y = gʷ を受け取り，知識誤差 1/q を定義が求める幅だけ上回る確率で受理させる，と仮定する．",
          "A receives public value y = gʷ and is assumed to achieve acceptance above the knowledge error 1/q by the gap required by the definition."
        ],
      },
      {
        "title": [
          "2. 抽出器 E を還元に使う",
          "2. Use extractor E in the reduction"
        ],
        "body": [
          "知識の健全性の証明から，定義されたアクセスを行う抽出器 E と資源上の保証を得る．Schnorrの巻き戻しでは別々の実行記録を比べる．一つの対話で検証者がチャレンジを差し替えるのではない．",
          "Knowledge soundness provides extractor E with defined access and resource bounds. Schnorr rewinding compares records from separate runs. The verifier does not replace a challenge within one interaction."
        ],
        "formulaMath": "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mi>w</mi><mo>′</mo></msup><mo>=</mo><mfrac><mrow><msub><mi>s</mi><mn>1</mn></msub><mo>−</mo><msub><mi>s</mi><mn>2</mn></msub></mrow><mrow><msub><mi>c</mi><mn>1</mn></msub><mo>−</mo><msub><mi>c</mi><mn>2</mn></msub></mrow></mfrac><mspace width=\"0.3em\"/><mo>mod</mo><mspace width=\"0.3em\"/><mi>q</mi></math>"
      },
      {
        "title": [
          "3. 還元 B が離散対数問題を解く",
          "3. Reduction B solves discrete logarithm"
        ],
        "body": [
          "B は抽出結果 w′ を出力する．gʷ′ = y なので，これは公開値 y の離散対数である．",
          "B outputs the extracted value w′. Since gʷ′ = y, this is the discrete logarithm of public value y."
        ],
        "formula": "gʷ′ = y"
      }
    ],
    "bottom": [
      "攻撃仮定は効率的な A の存在であり，E は知識の健全性の証明から得る．A と E を組み合わせた B は離散対数を効率よく解くため，困難性仮定と矛盾し，A の存在仮定が退けられる．\n\nE は A の成功を困難問題の解へ結び付ける還元の要である．",
      "The attack hypothesis is the existence of efficient A, while E comes from the knowledge-soundness proof. Combining A and E gives B, which would solve discrete logarithms efficiently. This contradicts the hardness assumption and rules out the assumed A.\n\nE is the key reduction step connecting A's success to a solution of the hard problem."
    ]
  },
  "02-6": {
    "section": "4.4",
    "type": "flow",
    "title": [
      "ウィットネスの形と抽出方法は，証明方式に応じて決まる",
      "The witness representation and extraction method depend on the proof system"
    ],
    "top": [
      "抽出器の目標は，証明者の内部の値を覗くことではない．関係 R を満たす有効なウィットネスを，定義された時間とアクセスの範囲で出力すること．",
      "The extractor does not inspect the prover’s private memory. Its goal is to output a valid witness satisfying relation R within the defined time and access model."
    ],
    "nodes": [
      {
        "title": ["1. 何を満たせばよいか定める", "1. Define what must be satisfied"],
        "body": [
          "公開入力と関係 R を決める．その条件を満たす値なら，証明者が内部で使った値と違っても有効なウィットネスになる．",
          "Specify the public input and relation R. Any value satisfying it is a valid witness, even if it differs from the value used internally by the prover."
        ]
      },
      {
        "title": ["2. 計算モデルに合わせて表す", "2. Represent it for the computation model"],
        "body": [
          "Schnorr：指数 w．一般計算の例：秘密入力 v と中間値 z．R1CS：秘密入力と中間ワイヤの値．AIR：各時点の状態を並べた実行トレース．",
          "Schnorr: exponent w. Example general computation: secret input v and intermediate value z. R1CS: private inputs and intermediate wire values. AIR: an execution trace of the state at each step."
        ]
      },
      {
        "title": ["3. 方式に応じた抽出手順を示す", "3. Give an extraction procedure for the system"],
        "body": [
          "Schnorrでは，同じコミットに対する二つの異なるチャレンジへの受理応答から指数を計算する．一般の証明方式では，その方式の暗号学的構造に応じた抽出器と成功確率・計算時間の証明が必要．",
          "For Schnorr, compute the exponent from accepting responses to two different challenges for the same commitment. A general proof system needs an extractor and a proof of its success probability and runtime suited to that system’s cryptographic structure."
        ]
      }
    ],
    "bottom": [
      "ウィットネスをどの値で表すかを決めるだけでは，抽出方法を示したことにならない．抽出器がその値を実際に出力できることまで示す必要がある．",
      "Choosing which values represent a witness does not by itself specify extraction. One must also show that the extractor can actually output such a witness."
    ]
  },
  "02-2": {
    "section": "4.1",
    "type": "flow",
    "title": [
      "Schnorr：命題・ウィットネスから検証と抽出へ",
      "Schnorr: from proposition and witness to verification and extraction"
    ],
    "lead": [
      "公開入力 x = (G, q, g, y) と秘密の指数 w の関係は y = gʷ．例：p = 23，q = 11，g = 2，y = 8，w = 3．",
      "Public input x = (G, q, g, y) and secret exponent w satisfy y = gʷ. Example: p = 23, q = 11, g = 2, y = 8, w = 3."
    ],
    "nodes": [
      {
        "title": [
          "命題とウィットネス",
          "Proposition and witness"
        ],
        "body": [
          "命題：公開値 y の離散対数を持つウィットネス w が存在する．\n証明者は「離散対数を知っている」と言明する．関係 R_DL：y = gʷ．",
          "Proposition: a witness w exists for the discrete logarithm of public y.\nThe prover asserts, “I know the discrete logarithm.” Relation R_DL: y = gʷ."
        ]
      },
      {
        "title": [
          "二つの代数構造を結ぶ",
          "Connect two algebraic structures"
        ],
        "body": [
          "指数の加算 a + b（mod q）→ 群の乗算 gᵃgᵇ．\nφ(a) = gᵃ，φ(a + b) = φ(a)φ(b)．",
          "Exponent addition a + b (mod q) → group multiplication gᵃgᵇ.\nφ(a) = gᵃ; φ(a + b) = φ(a)φ(b)."
        ]
      },
      {
        "title": [
          "証明者 P ↔ 検証者 V",
          "Prover P ↔ verifier V"
        ],
        "body": [
          "P → V：t = gʳ ／ V → P：c ／ P → V：s = r + cw．\nV は gˢ = tyᶜ を検査．例：r = 4，t = 16，c = 2，s = 10．両辺は 12（mod 23）．",
          "P → V: t = gʳ / V → P: c / P → V: s = r + cw.\nV checks gˢ = tyᶜ. Example: r = 4, t = 16, c = 2, s = 10. Both sides are 12 (mod 23)."
        ]
      },
      {
        "title": [
          "抽出者 E：同じ t の二つの受理式を割る",
          "Extractor E: divide two accepting equations for the same t"
        ],
        "body": [
          "別々の実行で，同じ t に対する二つの受理記録を得る．\ngˢ¹ = tyᶜ¹ と gˢ² = tyᶜ² から g⁽ˢ¹⁻ˢ²⁾ = y⁽ᶜ¹⁻ᶜ²⁾．\nw′ = (s₁ − s₂)(c₁ − c₂)⁻¹ mod q → gʷ′ = y．\n例：(c₁, s₁) = (2, 10)，(c₂, s₂) = (5, 8) → w′ = 3．",
          "Obtain two accepting records for the same t in separate runs.\nFrom gˢ¹ = tyᶜ¹ and gˢ² = tyᶜ², derive g⁽ˢ¹⁻ˢ²⁾ = y⁽ᶜ¹⁻ᶜ²⁾.\nw′ = (s₁ − s₂)(c₁ − c₂)⁻¹ mod q → gʷ′ = y.\nExample: (c₁, s₁) = (2, 10), (c₂, s₂) = (5, 8) → w′ = 3."
        ]
      }
    ],
    "note": [
      "指数 w, r, c, s の演算は mod q．この例の群の乗算は mod p．同じ t と異なる c の二記録は，抽出器モデルで認められた再実行から得る．通常の対話で検証者が同じ証明者にチャレンジを二度送る図ではない．",
      "Exponent arithmetic (w, r, c, s) is modulo q; group multiplication is modulo p. The two records with the same t and distinct c come from reruns allowed by the extractor model. This does not depict a verifier sending two challenges to the prover in one normal interaction."
    ]
  },

  "03-1": {
    "section": "2.3",
    "type": "flow",
    "title": [
      "法7の演算：逆元を掛けて割る",
      "Arithmetic modulo 7: divide by multiplying an inverse"
    ],
    "note": [
      "0には逆元がない．有限体の要素と，その乗法群の指数を区別する．",
      "Zero has no inverse. Distinguish field elements from exponents in its multiplicative group."
    ],
    "nodes": [
      {
        "title": [
          "余りで表す",
          "Represent by remainders"
        ],
        "body": [
          "5 + 4 = 9 ≡ 2 mod 7",
          "5 + 4 = 9 ≡ 2 mod 7"
        ]
      },
      {
        "title": [
          "積が1になる相手を探す",
          "Find a multiplier giving 1"
        ],
        "body": [
          "3 × 5 = 15 ≡ 1 mod 7 → 3⁻¹ = 5",
          "3 × 5 = 15 ≡ 1 mod 7 → 3⁻¹ = 5"
        ]
      },
      {
        "title": [
          "除算に使う",
          "Use the inverse for division"
        ],
        "body": [
          "2 ÷ 3 = 2 × 5 ≡ 3 mod 7",
          "2 ÷ 3 = 2 × 5 ≡ 3 mod 7"
        ]
      }
    ]
  },
  "03-2": {
    "section": "3.3",
    "type": "scatter",
    "title": [
      "有限体の多項式は，評価点の表としても読める",
      "Read a finite-field polynomial as an evaluation table"
    ],
    "note": [
      "F₇上のf(X)=X²+1．実数の放物線ではないため，点を曲線で結んでいない．次数2以下なら，相異なる3点の値が多項式を一意に定める．",
      "f(X)=X²+1 over F₇. Points are not joined: this is not a real-valued parabola. Three distinct evaluations uniquely determine a polynomial of degree at most 2."
    ],
    "maxX": 6,
    "maxY": 6,
    "ticksX": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "ticksY": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "alt": [
      "xが0から6のときyは1,2,5,3,3,5,2となる離散点．",
      "Discrete points: for x from 0 to 6, y is 1,2,5,3,3,5,2."
    ],
    "series": [
      {
        "label": "f(x) = x² + 1 mod 7",
        "points": [
          [
            0,
            1
          ],
          [
            1,
            2
          ],
          [
            2,
            5
          ],
          [
            3,
            3
          ],
          [
            4,
            3
          ],
          [
            5,
            5
          ],
          [
            6,
            2
          ]
        ]
      }
    ]
  },
  "03-12": {
    "section": "3.4",
    "type": "rs-correction",
    "title": [
      "RS符号の訂正例と，一般の符号語の距離",
      "An RS correction example and distances between general codewords"
    ],
    "lead": [
      "上の二図はRS符号で値を訂正・復元する例である．下段はRS符号に限らない一般の符号を使い，ハミング距離を数えて最小距離を選ぶ方法を示す．",
      "The upper panels show correction and recovery with an RS code. The lower section uses a general code, not an RS-specific example, to show how Hamming distances are counted and how the minimum distance is selected."
    ],
      "alt": [
        "上段は有限体上のRS符号を用いて誤りを訂正し，消失値を補間で復元する例である．下段は記号列c1,c2,c3からなる一般の符号について，位置ごとに異なる記号の数を数え，三組の距離2,3,3の最小値が最小距離2になることを示す．",
        "The upper panels show an RS code over a finite field correcting an error and recovering erased values by interpolation. The lower section uses a general code with codewords c1, c2, and c3. It counts symbol mismatches by position and shows that the minimum of the three pairwise distances 2, 3, and 3 is the minimum distance 2."
    ],
    "xAxis": ["評価点 x ∈ F₇", "Evaluation point x ∈ F₇"],
    "panels": [
      {
        "title": ["位置不明で値が1つ変わった場合", "One value changed at an unknown position"],
        "description": [
          "受信列は [1,2,1,3,3] で，x=2 の値が変わっている．受信側にはその位置は知らされない．次数2以下の多項式から得られる列と照合すると，この例では [1,2,5,3,3] が元の列として一意に定まる．",
          "The received sequence is [1,2,1,3,3], with the value at x=2 changed. The receiver is not told the position. Comparing it with sequences from degree-at-most-2 polynomials uniquely identifies [1,2,5,3,3] as the original in this example."
        ],
        "errorAt": { "x": 2, "from": 1, "to": 5 },
        "series": [
          {
            "kind": "original",
            "marker": "circle",
            "label": ["元の評価列", "Original evaluation sequence"],
            "points": [[0,1],[1,2],[2,5],[3,3],[4,3]]
          },
          {
            "kind": "received",
            "marker": "square",
            "label": ["受信した列", "Received sequence"],
            "points": [[0,1],[1,2],[2,1],[3,3],[4,3]]
          }
        ]
      },
      {
        "title": ["位置が分かる2値が消失した場合", "Two values missing at known positions"],
        "description": [
          "x=1 と x=3 の値が消失している．残る三つの相異なる評価点から次数2以下の多項式を補間し，二つの値を復元する．",
          "The values at x=1 and x=3 are missing. Interpolating the degree-at-most-2 polynomial from the three remaining distinct evaluations recovers them."
        ],
        "series": [
          {
            "kind": "known",
            "marker": "circle",
            "label": ["受信した3個の既知の値", "Three received known values"],
            "points": [[0,1],[2,5],[4,3]]
          },
          {
            "kind": "recovered",
            "marker": "ring",
            "label": ["補間で復元した2個の値", "Two values recovered by interpolation"],
            "points": [[1,2],[3,3]]
          }
        ]
      }
    ],
    "generalDistance": {
      "title": ["一般の符号で見るハミング距離と最小距離", "Hamming distance and minimum distance in a general code"],
      "intro": [
        "符号語は，同じ長さの記号列である．表の各列が一つの位置を表し，記号が異なる位置を数えると二符号語間のハミング距離になる．",
        "Codewords are symbol sequences of the same length. Each table column is one position. Counting the positions with different symbols gives the Hamming distance between two codewords."
      ],
      "positionLabel": ["位置", "Position"],
      "positions": ["1", "2", "3", "4", "5"],
      "codewords": [
        { "label": ["符号語 c₁", "Codeword c₁"], "values": ["a", "a", "b", "c", "b"], "isCompared": true },
        { "label": ["符号語 c₂", "Codeword c₂"], "values": ["a", "c", "b", "c", "a"], "isCompared": true },
        { "label": ["符号語 c₃", "Codeword c₃"], "values": ["b", "c", "a", "c", "b"], "isCompared": false }
      ],
      "mismatchPositions": [2, 5],
      "mismatchNote": [
        "色の付いた欄は c₁ と c₂ の相違位置である．二つの記号列は位置2と5で異なるため，ハミング距離(c₁,c₂)=2 である．",
        "The shaded cells mark where c₁ and c₂ differ. They differ at positions 2 and 5, so the Hamming distance between them is 2."
      ],
      "nodes": [
        { "label": "c₁", "x": 85, "y": 150 },
        { "label": "c₂", "x": 315, "y": 150 },
        { "label": "c₃", "x": 200, "y": 45 }
      ],
      "pairs": [
        { "key": "c1-c2", "from": 0, "to": 1, "label": "Hamming(c₁,c₂)=2", "labelX": 200, "labelY": 203, "labelWidth": 142, "shortest": true },
        { "key": "c1-c3", "from": 0, "to": 2, "label": "Hamming(c₁,c₃)=3", "labelX": 92, "labelY": 94, "labelWidth": 142, "shortest": false },
        { "key": "c2-c3", "from": 1, "to": 2, "label": "Hamming(c₂,c₃)=3", "labelX": 308, "labelY": 94, "labelWidth": 142, "shortest": false }
      ],
      "graphAlt": [
        "三つの符号語を頂点とし，辺にハミング距離を記したグラフ．距離は2，3，3で，最小の辺の値2が最小距離である．",
        "A graph with three codeword vertices and edges labelled by Hamming distance. The edge distances are 2, 3, and 3, so the minimum edge value, 2, is the minimum distance."
      ],
      "result": [
        "符号全体 C={c₁,c₂,c₃} では，異なる符号語の組の距離は2,3,3である．その最小値がこの符号の最小距離であり，d(C)=2 となる．",
        "For the code C={c₁,c₂,c₃}, the pairwise distances are 2, 3, and 3. The smallest of these is the code's minimum distance, so d(C)=2."
      ]
    },
    "note": [
      "上部のグラフは，横軸が評価点，縦軸が F₇ の元の代表値（0〜6）である．有限体の値は離散的なので点を線で結ばない．下段の記号列は抽象的なアルファベットの例であり，最下段の頂点グラフでは辺のラベルが符号語間のハミング距離を表す．",
      "In the upper graphs, the horizontal axis is the evaluation point and the vertical axis shows representatives 0–6 of F₇. These values are discrete, so the points are not joined. The lower symbol sequences use an abstract alphabet. In the bottom graph, each edge label is the Hamming distance between its codeword vertices."
    ]
  },
  "03-3": {
    "section": "4.3",
    "type": "bars",
    "title": [
      "標本集合を大きくすると，誤受理の上界が下がる",
      "A larger sample set lowers the false-acceptance bound"
    ],
    "note": [
      "全次数d=2の非零多項式に対するSchwartz–Zippelの上界．各座標を独立一様に選ぶ．実測値ではなく理論上界であり，多項式は点の選択前に固定する．",
      "Schwartz–Zippel bounds for a fixed nonzero polynomial of total degree d=2, with independent uniform coordinates. These are theoretical bounds, not measurements; the polynomial is fixed before sampling."
    ],
    "max": 100,
    "axis": [
      "誤って0と判定する確率の上界",
      "Upper bound on a false zero result"
    ],
    "bars": [
      {
        "label": "|S| = 7",
        "value": 28.57
      },
      {
        "label": "|S| = 17",
        "value": 11.76
      },
      {
        "label": "|S| = 31",
        "value": 6.45
      }
    ]
  },
  "03-8": {
    "section": "3.5",
    "type": "flow",
    "title": [
      "偶奇分解からFRIのフォールディングへ",
      "From even–odd decomposition to FRI folding"
    ],
    "note": [
      "F₁₇の例，f(X)=3+2X+5X²+X³，チャレンジ α=2，x=2．評価値から計算した1は，f′(x²)=f′(4)と一致する．",
      "Example over F₁₇: f(X)=3+2X+5X²+X³, challenge α=2, and x=2. The value 1 computed from evaluations agrees with f′(x²)=f′(4)."
    ],
    "nodes": [
      {
        "title": ["1. 対になる評価値", "1. Paired evaluations"],
        "body": ["x=2 と −x=15 の値を使う．", "Use the values at x=2 and −x=15."],
        "formula": "f(2)=1,  f(15)=11"
      },
      {
        "title": ["2. 偶数次・奇数次を取り出す", "2. Recover even and odd parts"],
        "body": ["和と差で二つの部分を評価する．", "Use the sum and difference to evaluate the two parts."],
        "formula": "f_even(4)=6,  f_odd(4)=6"
      },
      {
        "title": ["3. チャレンジで結合", "3. Combine with the challenge"],
        "body": ["α=2で一つの値にまとめる．", "Combine them into one value using α=2."],
        "formula": "f′(4)=6+2·6=1 mod 17"
      }
    ],
    "evaluationChart": {
      "title": ["フォールディング前後の評価表：8点から4点へ", "Evaluation tables before and after folding: 8 points to 4"],
      "intro": [
        "上は元の評価表の8点，下はフォールディング後の4点である．上の同じ色・番号の2点を組にし，下の同じ色・番号の1点へ対応づけている．",
        "The upper panel has the eight entries of the original evaluation table; the lower panel has the four entries after folding. Two points with the same color and number above form a pair and map to the one point with that color and number below."
      ],
      "chartLabel": ["画面幅に合わせて縦に並べたフォールディング前後の評価表", "Evaluation tables before and after folding, stacked and scaled to the screen width"],
      "alt": [
        "縦に並んだ二つの散布図．上は元の評価表にある8点，下はフォールディング後の評価表にある4点．上の同じ色と番号の2つの丸印が，下の同じ色と番号の四角印1つに対応する．上に評価点数8から4への縮約と次数上限4未満から2未満への縮約を示す．",
        "Two scatter plots stacked vertically. The top has eight points in the original evaluation table; the bottom has four points after folding. Two circles with the same color and number above correspond to one square with that color and number below. The summary shows the number of evaluation points shrinking from 8 to 4 and the degree bound changing from less than 4 to less than 2."
      ],
      "countSummary": ["評価点数：|D|=8 → |D′|=4", "Evaluation points: |D|=8 → |D′|=4"],
      "degreeSummary": ["次数上限：deg f < 4 → deg f′ < 2", "Degree bound: deg f < 4 → deg f′ < 2"],
      "originalPanelTitle": ["フォールディング前：8点", "Before folding: 8 points"],
      "foldedPanelTitle": ["フォールディング後：4点", "After folding: 4 points"],
      "originalXAxis": ["評価点 x ∈ D", "Evaluation point x ∈ D"],
      "foldedXAxis": ["新しい評価点 Y=x² ∈ D′", "New evaluation point Y=x² ∈ D′"],
      "originalYLabel": ["値 f(x)", "Value f(x)"],
      "foldedYLabel": ["新しい値 f′(Y)", "New value f′(Y)"],
      "originalLegend": ["元の表：丸印", "Original table: circles"],
      "foldedLegend": ["フォールディング後：四角印", "After folding: squares"],
      "mappingTitle": ["元の評価表のペアとフォールディング後の点の対応", "Mapping from original evaluation pairs to folded points"],
      "mappingExample": ["計算例（組2）：f(2)=1，f(15)=11から偶数次部分と奇数次部分の値は6，6となる．チャレンジα=2で結合すると，f′(4)=6+2·6=18≡1（mod 17）である．", "Example (pair 2): From f(2)=1 and f(15)=11, the even and odd parts both evaluate to 6. Combining them with challenge α=2 gives f′(4)=6+2·6=18≡1 (mod 17)."],
      "note": [
        "各点の座標は有限体F₁₇の元を0〜16の整数代表で表示したもの．演算は17を法として行う．二つのパネルの横軸はそれぞれxとY=x²で異なるため，重ねずに分けている．有限体上の値なので，点を線で結んでいない．",
        "Coordinates display elements of F₁₇ by integer representatives from 0 to 16; arithmetic is modulo 17. The panels use different horizontal coordinates, x and Y=x², so they are shown separately. These are finite-field values, so the points are not connected."
      ],
      "pairs": [
        {"number":"1","mapping":["(x,−x)=(1,16) → Y=1","(x,−x)=(1,16) → Y=1"],"originalPoints":[[1,11],[16,5]],"foldedPoint":[1,14]},
        {"number":"2","mapping":["(x,−x)=(2,15) → Y=4","(x,−x)=(2,15) → Y=4"],"originalPoints":[[2,1],[15,11]],"foldedPoint":[4,1]},
        {"number":"3","mapping":["(x,−x)=(4,13) → Y=16","(x,−x)=(4,13) → Y=16"],"originalPoints":[[4,2],[13,11]],"foldedPoint":[16,0]},
        {"number":"4","mapping":["(x,−x)=(8,9) → Y=13","(x,−x)=(8,9) → Y=13"],"originalPoints":[[8,1],[9,16]],"foldedPoint":[13,13]}
      ]
    },
    "bottom": [
      "入力表の半分の点数で次の表を作る操作がフォールディングである．低次数性そのものは，後続段階との整合性や次数条件を検査して確かめる．",
      "Folding creates the next table with half as many points. Low-degree structure is established by checking consistency across rounds and the final degree condition."
    ]
  },
  "03-9": {
    "section": "4.1",
    "type": "flow",
    "title": [
      "ランダムな一点で多項式の違いを検査する",
      "Test whether polynomials differ at a random point"
    ],
    "note": [
      "係数を全部比べれば確実だが，長い係数列を読む．評価法では先に多項式を固定し，後からrを選ぶ．h(r)≠0なら不一致が確定し，h(r)=0でも恒等的な一致とは限らない．誤判定確率の上界は次節で示す．",
      "Comparing every coefficient is exact but reads a long list. For evaluation, fix the polynomials first and choose r afterward. If h(r)≠0, they differ; if h(r)=0, identity is not established. The next section gives the error bound."
    ],
    "nodes": [
      {
        "title": ["1. 差の多項式を作る", "1. Form the difference polynomial"],
        "body": ["fとgが同じかを調べるため，h=f−gと置く．", "To test whether f and g are identical, set h=f−g."],
        "formula": "h ≡ 0 なら恒等的に一致"
      },
      {
        "title": ["2. 多項式を固定してから選ぶ", "2. Sample only after fixing the polynomials"],
        "body": ["証明者が検査点を見て式を変えられないようにする．", "Prevent the prover from changing the expressions after seeing the test point."],
        "formula": "r を S から一様に選ぶ"
      },
      {
        "title": ["3. 一点で差を評価", "3. Evaluate the difference once"],
        "body": ["h(r)≠0なら不一致が確定．h(r)=0でも，一点で偶然一致しただけかもしれない．", "If h(r)≠0, they differ. If h(r)=0, this may be only a coincidence at one point."],
        "formula": "例：h(X)=(X−1)(X−3)"
      }
    ],
    "polynomialGraph": {
      "title": ["具体例を実数のグラフで見る", "A real-number graph of the example"],
      "intro": [
        "f(x)=x²+1とg(x)=4x−2は別の多項式だが，x=1とx=3では同じ値をとる．x=0を検査点にすると，二つの値の差が見える．",
        "The distinct polynomials f(x)=x²+1 and g(x)=4x−2 agree at x=1 and x=3. At the test point x=0, their values differ."
      ],
      "chartLabel": ["画面幅に合わせた多項式の交点と検査点のグラフ", "Polynomial intersections and a test point, scaled to the screen width"],
      "alt": [
        "実数上のグラフ．青緑の放物線f(x)=x²+1と紫の直線g(x)=4x−2はx=1とx=3で交わる．x=0ではf(0)=1，g(0)=−2で，縦の破線が値の差3を示す．",
        "Real-number graph. The teal parabola f(x)=x²+1 and purple line g(x)=4x−2 intersect at x=1 and x=3. At x=0, f(0)=1 and g(0)=−2; a dashed vertical segment shows their difference of 3."
      ],
      "xAxis": ["入力・検査点 x", "Input or test point x"],
      "yAxis": ["多項式の値", "Polynomial value"],
      "fLabel": ["f(x)=x²+1", "f(x)=x²+1"],
      "gLabel": ["g(x)=4x−2", "g(x)=4x−2"],
      "ticksX": [-1,0,1,2,3,4,5],
      "ticksY": [-5,0,5,10,15,20,25],
      "fPoints": [[-1,2],[-0.5,1.25],[0,1],[0.5,1.25],[1,2],[1.5,3.25],[2,5],[2.5,7.25],[3,10],[3.5,13.25],[4,17],[4.5,21.25],[5,26]],
      "gPoints": [[-1,-6],[-0.5,-4],[0,-2],[0.5,0],[1,2],[1.5,4],[2,6],[2.5,8],[3,10],[3.5,12],[4,14],[4.5,16],[5,18]],
      "equalities": [
        {"x":1,"y":2,"label":["x=1：一致", "x=1: equal"]},
        {"x":3,"y":10,"label":["x=3：一致", "x=3: equal"]}
      ],
      "sample": {"x":0,"f":1,"g":-2},
      "note": [
        "このグラフは実数上の直感を示す図である．有限体上の検査を実数の曲線で表したものではない．x=0では差 h(0)=f(0)−g(0)=3となり，不一致を検出する．x=1や3で一致しても，多項式全体が同じとは限らない．",
        "This graph gives intuition over the real numbers; it does not plot a finite-field test. At x=0, h(0)=f(0)−g(0)=3, so the test detects a difference. Agreement at x=1 or 3 does not make the polynomials identical."
      ]
    },
    "bottom": [
      "次数dの0でない多項式がランダム点で0になる確率は高々d/|S|（次節）．この図は実数上の直感を示すもので，有限体での確率保証は根の個数の定理から導く．評価値の正しさを保証する方法も，証明系では別途必要になる．",
      "For a nonzero degree-d polynomial, the chance of evaluating to zero at a random point is at most d/|S| (next section). This diagram gives real-number intuition; the finite-field guarantee follows from the root bound. Proof systems must also authenticate evaluations."
    ]
  },
  "03-10": {
    "section": "1",
    "type": "polynomial-crossings",
    "title": [
      "異なる次数3以下の多項式が3点で一致する例",
      "Two distinct polynomials of degree at most 3 agreeing at three points"
    ],
    "alt": [
      "実数上の p(x)=x³+2x²−2x+1 と q(x)=x²+1 の滑らかなグラフが，x=−2，0，1 の3点で交わる．差 p−q=x(x+2)(x−1) の3つの根を表す．",
      "Smooth real-valued graphs of p(x)=x³+2x²−2x+1 and q(x)=x²+1 meet at x=−2, 0, and 1, the three roots of their difference p−q=x(x+2)(x−1)."
    ],
    "xDomain": [-3, 2],
    "yDomain": [-4, 14],
    "ticksX": [-3, -2, -1, 0, 1, 2],
    "ticksY": [-4, -2, 0, 2, 4, 6, 8, 10, 12, 14],
    "curveA": ["p(x)=x³+2x²−2x+1", "p(x)=x³+2x²−2x+1"],
    "curveACoefficients": [1, -2, 2, 1],
    "curveB": ["q(x)=x²+1", "q(x)=x²+1"],
    "curveBCoefficients": [1, 0, 1],
    "intersections": [
      {"x": -2, "y": 5, "label": ["x=−2 で一致", "equal at x=−2"]},
      {"x": 0, "y": 1, "label": ["x=0 で一致", "equal at x=0"]},
      {"x": 1, "y": 2, "label": ["x=1 で一致", "equal at x=1"]}
    ],
    "note": [
      "差 h(x)=p(x)−q(x)=x(x+2)(x−1) は次数3で，根は−2，0，1である．4点目でも一致するなら，hは4つの根を持ち，根の個数の定理からh=0，つまりp=qとなる．この曲線は実数上の例であり，有限体上の値を連続曲線で表したものではない．",
      "The difference h(x)=p(x)−q(x)=x(x+2)(x−1) has degree 3 and roots −2, 0, and 1. A fourth intersection would give h four roots, forcing h=0 by the root-count theorem, which would mean p=q. This is an example over the real numbers, not a continuous plot of finite-field values."
    ]
  },
  "03-11": {
    "section": "3.7.1",
    "type": "line-chart",
    "title": [
      "FRIの各段階で評価表の大きさと次数上限が減る",
      "The evaluation table and degree bound shrink at each FRI round"
    ],
    "alt": [
      "横軸にフォールディング回数，対数目盛の縦軸に要素数をとった折れ線グラフ．表の要素数は64から4へ，次数上限は16から1へ，各段階で半分になる．",
      "A line chart with folding rounds on the horizontal axis and a logarithmic count scale on the vertical axis. Table size falls from 64 to 4 and the degree bound from 16 to 1, halving at each round."
    ],
    "xAxis": ["フォールディング回数", "Folding round"],
    "yAxis": ["要素数（対数目盛）", "Count (logarithmic scale)"],
    "series": [
      {
        "label": ["評価表の要素数 N", "Evaluation-table size N"],
        "points": [[0, 64], [1, 32], [2, 16], [3, 8], [4, 4]]
      },
      {
        "label": ["次数上限 d", "Degree bound d"],
        "points": [[0, 16], [1, 8], [2, 4], [3, 2], [4, 1]]
      },
    ],
    "note": [
      "縦軸は表の要素数と次数上限を表し，有限体の要素値を実数グラフにしたものではない．",
      "The vertical axis shows table size and the degree bound; it does not plot finite-field elements as real numbers."
    ]
  },
  "03-13": {
    "section": "3.6",
    "type": "oracle-sequence",
    "title": [
      "IOP：トレース由来の評価表への局所問い合わせ",
      "IOP: local queries to a trace-derived evaluation table"
    ],
    "note": [
      "ここではオラクルを実行トレースまたはそこから作った多項式の評価表として例示する．問い合わせは固定表の一部を読む操作であり，数か所読むだけで実行制約をすべて検証できるわけではない．低次数性や近接性もこの図では判定しない．",
      "The oracle is illustrated as an execution trace or a polynomial evaluation table derived from it. A query reads part of the fixed table; a few reads alone do not verify every execution constraint. This diagram does not test low-degree structure or proximity."
    ],
    "actors": [
      ["証明者 P", "Prover P"],
      ["トレース由来表", "Trace-derived table"],
      ["検証者 V", "Verifier V"]
    ],
    "events": [
      {"kind": "fix", "table": ["Π₁：トレース表", "Π₁: trace table"], "label": ["証明者がトレース由来表を固定", "Prover fixes the trace-derived table"]},
      {"kind": "query", "table": ["Π₁", "Π₁"], "query": ["位置 i, j の値を読む", "Read entries at i, j"], "result": ["評価値 Π₁[i], Π₁[j]", "Values Π₁[i], Π₁[j]"]},
      {"kind": "challenge", "label": ["公開乱数 r₁ を証明者へ送る", "Send public random challenge r₁ to the prover"]},
      {"kind": "fix", "table": ["Π₂：第2の表", "Π₂: second table"], "label": ["r₁ に応じた第2の表を固定", "Fix the second table based on r₁"]},
      {"kind": "query", "table": ["Π₁, Π₂", "Π₁, Π₂"], "query": ["両方の表から少数の位置を読む", "Read a few positions in both tables"], "result": ["指定位置の値", "Values at the selected positions"]},
      {"kind": "verify", "label": ["受理または拒否を決める", "Accept or reject"]}
    ]
  },
  "03-14": {
    "section": "3.7",
    "type": "oracle-sequence",
    "title": [
      "FRI：候補評価表の低次数多項式への近さを検査する",
      "FRI: test a candidate table's proximity to low-degree polynomials"
    ],
    "note": [
      "T₀は低次数多項式の評価表だとする候補表である．FRIはフォールディングの整合性と最終次数を少数の問い合わせで調べ，近接性を検査する．図は距離を直接計算せず，プロトコルの流れを示す．Merkle認証経路は省略している．",
      "T₀ is a candidate claimed to be a low-degree polynomial evaluation table. FRI tests proximity with a few queries for folding consistency and the final degree bound. The diagram shows the protocol, not a direct distance calculation; Merkle authentication paths are omitted."
    ],
    "actors": [
      ["証明者 P", "Prover P"],
      ["固定された評価表", "Fixed evaluation tables"],
      ["検証者 V", "Verifier V"]
    ],
    "events": [
      {"kind": "fix", "table": ["T₀：候補評価表", "T₀: candidate table"], "label": ["候補の表を固定", "Fix the candidate table"]},
      {"kind": "challenge", "label": ["チャレンジ α₀ を送る", "Send challenge α₀"]},
      {"kind": "fix", "table": ["T₁：縮小表", "T₁: folded table"], "label": ["α₀によるフォールディング結果を固定", "Fix the table folded with α₀"]},
      {"kind": "challenge", "label": ["次のチャレンジ α₁ を送る", "Send the next challenge α₁"]},
      {"kind": "fix", "table": ["T₂：さらに縮小", "T₂: folded again"], "label": ["次のフォールディング結果を固定", "Fix the next folded table"]},
      {"kind": "query", "table": ["T₀, T₁, T₂", "T₀, T₁, T₂"], "query": ["各表の対応位置を少数問い合わせ", "Query a few corresponding positions"], "result": ["フォールディング関係を照合", "Check the folding relation"]},
      {"kind": "verify", "label": ["近接性検査", "Proximity test"]}
    ]
  },

  "03-15": {
    "section": "3.5.1",
    "type": "qap-example",
    "title": [
      "第1節の回路をQAPで検査する",
      "Check the Section 1 circuit with a QAP"
    ],
    "lead": [
      "第1節の二乗して1を足す計算を再利用する．二つのゲート条件を異なる点に置き，候補の値から補間した多項式でまとめて検査する．",
      "Reuse the square-and-add-one computation from Section 1. Place its two gate conditions at distinct points and combine them into a check on interpolated polynomials."
    ],
    "assignmentTitle": ["ワイヤへの候補割当", "Candidate assignment to the wires"],
    "assignment": ["𝔽₁₇ 上で z=(1, r₀, r₁, r₂)=(1, 3, 9, 10)", "Over 𝔽₁₇: z=(1, r₀, r₁, r₂)=(1, 3, 9, 10)"],
    "assignmentNote": [
      "z は定数1とワイヤ値 r₀, r₁, r₂ を並べた列ベクトルである．この同じ候補割当を，各制約行の線形形式に代入する．",
      "The vector z contains the constant 1 and wire values r₀, r₁, r₂. Substitute this same candidate assignment into the linear forms of every constraint row."
    ],
    "constraintTitle": ["制約を別々の評価点に置く", "Place constraints at distinct evaluation points"],
    "constraintIntro": [
      "制約 C₁ を a₁=1，C₂ を a₂=2 に対応させる．各行で (Aⱼ·z)(Bⱼ·z)−Cⱼ·z を計算し，残差が0かを確かめる．",
      "Assign C₁ to a₁=1 and C₂ to a₂=2. For each row, compute (Aⱼ·z)(Bⱼ·z)−Cⱼ·z and check whether the residual is zero."
    ],
    "headers": [
      ["算術制約", "Arithmetic constraint"],
      ["対応点", "Point"],
      ["Aⱼ·z", "Aⱼ·z"],
      ["Bⱼ·z", "Bⱼ·z"],
      ["Cⱼ·z", "Cⱼ·z"],
      ["残差", "Residual"]
    ],
    "rows": [
      {"constraint": ["C₁: r₀²=r₁", "C₁: r₀²=r₁"], "values": ["a₁=1", "r₀=3", "r₀=3", "r₁=9", "0"]},
      {"constraint": ["C₂: (r₁+1)·1=r₂", "C₂: (r₁+1)·1=r₂"], "values": ["a₂=2", "r₁+1=10", "1", "r₂=10", "0"]}
    ],
    "interpolationTitle": ["各列を補間し，制約点の値を再現する", "Interpolate each column to reproduce the values at constraint points"],
    "interpolationIntro": [
      "各列の値を補間して A，B，C を作る．F(X)=A(X)B(X)−C(X) とすると，各制約点では F(aⱼ)=(Aⱼ·z)(Bⱼ·z)−Cⱼ·z となる．つまり，F の評価値は表の残差欄の値に一致する．",
      "Interpolate each column to obtain A, B, and C. For F(X)=A(X)B(X)−C(X), each constraint point satisfies F(aⱼ)=(Aⱼ·z)(Bⱼ·z)−Cⱼ·z. Thus F's evaluations equal the residuals in the table."
    ],
    "polynomials": [
      {"name": "A(X)", "value": "7X−4"},
      {"name": "B(X)", "value": "−2X+5"},
      {"name": "C(X)", "value": "X+8"}
    ],
    "checkTitle": ["残差多項式の整除性でまとめて検査", "Combine the checks through residual-polynomial divisibility"],
    "residual": "F(X)=A(X)B(X)−C(X)=3X²+8X+6  (mod 17)",
    "vanishing": "Z_D(X)=(X−1)(X−2)=X²+14X+2  (mod 17)",
    "quotient": "H(X)=3 なので，F(X)=H(X)Z_D(X)",
    "conclusion": [
      "この例では F(1)=ρ₁=0，F(2)=ρ₂=0 なので，F は0多項式でなくても Z_D で割り切れる．",
      "Here F(1)=ρ₁=0 and F(2)=ρ₂=0, so F is divisible by Z_D even though it is not the zero polynomial."
    ],
    "note": [
      "以降の式はすべて 𝔽₁₇ 上で計算する．F は0多項式ではないが，F=3Z_D である．",
      "All calculations are over 𝔽₁₇. F is not the zero polynomial, but it equals 3Z_D."
    ]
  },
  "04-1": {
    "section": "3.3",
    "type": "flow",
    "title": [
      "x³+x+5=35を，途中の値の制約へ分ける",
      "Split x³+x+5=35 into constraints on intermediate values"
    ],
    "note": [
      "x=3の計算例．加算も出力条件も含めて制約を満たす必要がある．実際のR1CSでは各式を二つの線形結合の積の形へ書く．",
      "Worked example with x=3. Addition and the output condition must also hold. Each relation is written as a product of linear combinations in R1CS."
    ],
    "nodes": [
      {
        "title": [
          "二乗を作る",
          "Square"
        ],
        "body": [
          "u = x × x → u = 9",
          "u = x × x → u = 9"
        ]
      },
      {
        "title": [
          "三乗を作る",
          "Cube"
        ],
        "body": [
          "v = u × x → v = 27",
          "v = u × x → v = 27"
        ]
      },
      {
        "title": [
          "出力を固定する",
          "Constrain the output"
        ],
        "body": [
          "(v + x + 5) × 1 = 35",
          "(v + x + 5) × 1 = 35"
        ]
      }
    ]
  },
  "04-2": {
    "section": "4.2",
    "type": "flow",
    "title": [
      "R1CSからQAPへ：行の検査を割り切れ性へ",
      "R1CS to QAP: row checks become divisibility"
    ],
    "note": [
      "割り切れ性の表現だけでは暗号学的な証明は完成しない．次数の制限と，評価値が固定された多項式に対応することの保証も必要になる．",
      "Divisibility alone is not a cryptographic proof. Degree bounds and guarantees tying evaluations to fixed polynomials are also needed."
    ],
    "nodes": [
      {
        "title": [
          "R1CSの行",
          "R1CS rows"
        ],
        "body": [
          "各行jで A(z)ⱼ B(z)ⱼ = C(z)ⱼ",
          "For each row j: A(z)ⱼ B(z)ⱼ = C(z)ⱼ"
        ]
      },
      {
        "title": [
          "評価点に対応づける",
          "Assign evaluation points"
        ],
        "body": [
          "相異なるrⱼで列をLagrange補間する",
          "Interpolate columns at distinct points rⱼ"
        ]
      },
      {
        "title": [
          "一つの多項式関係へ",
          "One polynomial relation"
        ],
        "body": [
          "A(X)B(X) − C(X) = H(X)Z(X)\nZ(X) = ∏ⱼ(X − rⱼ)",
          "A(X)B(X) − C(X) = H(X)Z(X)\nZ(X) = ∏ⱼ(X − rⱼ)"
        ]
      }
    ]
  },
  "04-3": {
    "section": "5.2",
    "type": "matrix",
    "title": [
      "AIR：時間を行にして，状態の変化を検査する",
      "AIR: rows track time and constraints check transitions"
    ],
    "note": [
      "F₁₇上でsₜ₊₁=sₜ²，初期値s₀=3を例にしたトレース．遷移制約は隣り合う行，境界制約は指定した行に課す．",
      "Example trace over F₁₇ with sₜ₊₁=sₜ² and s₀=3. Transition constraints link adjacent rows; boundary constraints apply to specified rows."
    ],
    "headers": [
      [
        "時刻t",
        "Time t"
      ],
      [
        "状態sₜ",
        "State sₜ"
      ],
      [
        "確認する関係",
        "Relation to check"
      ]
    ],
    "rows": [
      [
        "0",
        "3",
        [
          "初期境界：s₀=3",
          "Initial boundary: s₀=3"
        ]
      ],
      [
        "1",
        "9",
        "9 ≡ 3² mod 17"
      ],
      [
        "2",
        "13",
        "13 ≡ 9² mod 17"
      ],
      [
        "3",
        "16",
        [
          "16 ≡ 13² mod 17／最終境界：s₃=16",
          "16 ≡ 13² mod 17 / final boundary: s₃=16"
        ]
      ]
    ]
  },
  "05-1": {
    "section": "2.3",
    "type": "matrix",
    "title": [
      "RS符号の距離を，5個の評価値で確かめる",
      "See RS distance in five evaluations"
    ],
    "note": [
      "F₇，次数<2，評価点0〜4のRS符号．n=5，d=2なので最小距離は4，一意訂正は1誤りまで．二つの表示符号語も4箇所で異なる．",
      "RS code over F₇ of degree <2, evaluated at 0–4. With n=5 and d=2, minimum distance is 4 and one error is uniquely correctable. The two displayed codewords differ in four positions."
    ],
    "headers": [
      [
        "評価点x",
        "Evaluation x"
      ],
      "0",
      "1",
      "2",
      "3",
      "4"
    ],
    "rows": [
      [
        "f(x)=2x+1",
        "1",
        "3",
        "5",
        "0",
        "2"
      ],
      [
        "g(x)=1",
        "1",
        "1",
        "1",
        "1",
        "1"
      ],
      [
        [
          "一致？",
          "Match?"
        ],
        "✓",
        "×",
        "×",
        "×",
        "×"
      ]
    ]
  },
  "05-2": {
    "section": "3.2",
    "type": "compare",
    "title": [
      "ノイズのモデルと，不正のモデルを分ける",
      "Separate noise models from adversarial models"
    ],
    "note": [
      "検証者の乱数は，不正な証明者のデータに対する検査をランダム化するために使う．不正そのものを自然なランダム誤りと仮定するわけではない．",
      "Verifier randomness randomizes checks on adversarial data; it does not assume cheating behaves like natural random noise."
    ],
    "nodes": [
      {
        "title": [
          "Shannon的な見方",
          "Shannon perspective"
        ],
        "body": [
          "通信路の確率モデルを置く．レートと復号失敗確率を考える．",
          "Specify a probabilistic channel. Study rate and decoding failure probability."
        ]
      },
      {
        "title": [
          "Hamming的な見方",
          "Hamming perspective"
        ],
        "body": [
          "誤りの位置・内容を最悪ケースで考える．距離と訂正能力を調べる．",
          "Allow worst-case error locations and values. Study distance and error correction."
        ]
      }
    ]
  },
  "05-3": {
    "section": "4.2",
    "type": "compare",
    "title": [
      "一意復号とリスト復号：出力に何を要求するか",
      "Unique versus list decoding: what must be returned?"
    ],
    "note": [
      "概念の整理．候補リストを許すだけで任意の誤りを訂正できるわけではない．許容距離とリストサイズの条件が必要．FRIの検証者が毎回復号を実行するという意味でもない．",
      "Conceptual comparison. Allowing a list does not correct arbitrary corruption: radius and list-size conditions are required. FRI verification does not run a decoder at every query."
    ],
    "top": [
      "受信した，誤りを含むかもしれない語",
      "Received word, possibly corrupted"
    ],
    "nodes": [
      {
        "title": [
          "一意復号",
          "Unique decoding"
        ],
        "body": [
          "保証される半径内で，元の符号語を一つに定める．",
          "Within the guaranteed radius, identify one codeword."
        ]
      },
      {
        "title": [
          "リスト復号",
          "List decoding"
        ],
        "body": [
          "指定半径内の候補を，サイズを制限したリストとして返す．",
          "Return a bounded list of codewords within a specified radius."
        ]
      }
    ]
  },
  "05-4": {
    "section": "2.3",
    "type": "flow",
    "title": [
      "F₇上のRS符号：評価表から1誤りを訂正する",
      "A Reed–Solomon code over F₇: correct one error in an evaluation table"
    ],
    "top": [
      "すべての計算は7を法として行う．評価点は D={0,1,2,3,4}．",
      "All arithmetic is modulo 7. The evaluation set is D={0,1,2,3,4}."
    ],
    "nodes": [
      {
        "title": ["多項式を選ぶ", "Choose a polynomial"],
        "body": ["f(X)=X+1，次数は1で2未満．", "f(X)=X+1, whose degree 1 is less than 2."],
        "formula": "deg f < d = 2"
      },
      {
        "title": ["評価して符号化", "Evaluate and encode"],
        "body": ["各点で値を計算し，符号語を作る．", "Evaluate at each point to form a codeword."],
        "formula": "c_f=(1,2,3,4,5)"
      },
      {
        "title": ["1か所の誤りを受け取る", "Receive one corrupted symbol"],
        "body": ["x=2の値3が6に変わったとする．", "Suppose the value 3 at x=2 is changed to 6."],
        "formula": "r=(1,2,6,4,5),  d_H(r,c_f)=1"
      },
      {
        "title": ["最小距離で復元する", "Recover using minimum distance"],
        "body": ["n=5，d=2なので最小距離は4．一意訂正半径は1で，fが一意に定まる．", "With n=5 and d=2, the minimum distance is 4. The unique-decoding radius is 1, so f is uniquely determined."],
        "formula": "δ=n−d+1=4,  ⌊(δ−1)/2⌋=1"
      }
    ],
    "bottom": [
      "距離4は実際にも確認できる．g(X)=2X+1の評価表は(1,3,5,0,2)で，c_fとはx=0だけで一致し，4か所で異なる．",
      "The distance is visible directly: g(X)=2X+1 evaluates to (1,3,5,0,2), agreeing with c_f only at x=0 and differing at four positions."
    ],
    "note": [
      "これは小さな有限体でRS符号の距離と一意訂正を示す例である．受信語が必ず自然な通信ノイズから来たと仮定するものではない．",
      "This small-field example illustrates Reed–Solomon distance and unique decoding. It does not assume that a received word must come from natural channel noise."
    ]
  },
  "06-1": {
    "section": "2.2",
    "type": "flow",
    "title": [
      "FRI：次数上限を半分ずつにする",
      "FRI: halve the degree bound at each step"
    ],
    "note": [
      "乗法的FRIの手順．各段階で表を固定してから新しいチャレンジを得る．近接性とフォールディングの一貫性を検査するのであって，表を半分捨てるだけではない．",
      "Schematic multiplicative FRI. Fix each table before receiving its new challenge. Check proximity and folding consistency; this is not simply discarding half a table."
    ],
    "nodes": [
      {
        "title": [
          "最初の表",
          "Initial table"
        ],
        "body": [
          "deg f < 16：偶数項と奇数項に分解",
          "deg f < 16: split even and odd terms"
        ]
      },
      {
        "title": [
          "ランダムな結合でフォールディングする",
          "Fold with a random combination"
        ],
        "body": [
          "f′ = f_even + α f_odd → 次数上限 8",
          "f′ = f_even + α f_odd → degree bound 8"
        ]
      },
      {
        "title": [
          "繰り返す",
          "Repeat"
        ],
        "body": [
          "8 → 4 → 2 → 1（定数多項式）",
          "8 → 4 → 2 → 1 (constant polynomial)"
        ]
      }
    ]
  },
  "06-4": {
    "section": "2.2",
    "type": "sequence",
    "title": [
      "FRI：チャレンジと問い合わせの順序",
      "FRI: the order of challenges and queries"
    ],
    "note": [
      "対話型FRIの概念図．各表を固定してから次のチャレンジを選ぶ．問い合わせはオラクルモデルでの局所アクセスを表し，Merkle木による実装では値と認証経路を開示する．細部は構成により異なる．",
      "Conceptual diagram of interactive FRI. Each table is fixed before the next challenge is sampled. Queries are local oracle access; a Merkle-tree implementation opens values and authentication paths. Details vary by construction."
    ],
    "panels": [
      {
        "title": ["表を固定してから次の段階へ進む", "Fix each table before moving to the next round"],
        "steps": [
          ["right", ["初期の評価表 f₀ を固定する（Merkle実装ではroot R₀）", "Fix the initial evaluation table f₀ (root R₀ in a Merkle implementation)"]],
          ["left", ["検証者がランダムな係数 α₀ を送る", "Verifier sends a random challenge α₀"]],
          ["right", ["f₀ を α₀ でフォールディングし，次の表 f₁ を固定する", "Fold f₀ using α₀ and fix the next table f₁"]],
          ["left", ["f₁ の固定後，次の係数 α₁ を送る", "After f₁ is fixed, send the next challenge α₁"]],
          ["right", ["同じ手順で f₂,… を作り，最後の小さな多項式を提示する", "Repeat to form f₂,…, then provide the final small polynomial"]],
          ["v", ["ランダムな位置を選び，各段階の表から必要な値だけを問い合わせる", "Choose random positions and query only the needed values from each table"]],
          ["right", ["問い合わせに対応する評価値を開示する（Merkle実装では認証経路も添える）", "Open the queried evaluations (and authentication paths in a Merkle implementation)"]],
          ["v", ["開示・フォールディングの整合性・最終次数を検査して受理／拒否を決める", "Check the openings, folding consistency and final degree bound; accept or reject"]]
        ]
      }
    ]
  },
  "06-2": {
    "section": "3.2",
    "type": "bars",
    "title": [
      "繰り返し回数と健全性誤差の関係",
      "Repetition count and soundness error"
    ],
    "note": [
      "各試行で誤受理確率≤1/2，かつ適切な独立性・繰り返し定理の条件を満たし，全試行の受理を要求する例．一般の対話プロトコルに無条件でこの曲線を適用できない．",
      "Example where each false-acceptance probability is ≤1/2, the necessary independence/repetition conditions hold, and all trials must accept. This bound does not apply unconditionally to arbitrary interactive protocols."
    ],
    "max": 100,
    "axis": [
      "上界 (1/2)ᵏ",
      "Bound (1/2)ᵏ"
    ],
    "bars": [
      {
        "label": "k = 1",
        "value": 50
      },
      {
        "label": "k = 2",
        "value": 25
      },
      {
        "label": "k = 4",
        "value": 6.25
      },
      {
        "label": "k = 8",
        "value": 0.390625
      }
    ]
  },
  "06-3": {
    "section": "4.2",
    "type": "compare",
    "title": [
      "巻き戻し：同じ状態からチャレンジを変える",
      "Rewinding: change the challenge from the same state"
    ],
    "note": [
      "安全性証明内で敵対者を再実行する技法．現実の相手を時間的に巻き戻す操作ではない．Forking lemmaではランダムオラクルへの応答を変える条件も扱う．",
      "A technique for rerunning an adversary inside a security proof, not literally rewinding a remote party. Forking lemmas also address conditions for changing random-oracle answers."
    ],
    "top": [
      "同じ乱数・同じコミットまでの実行状態",
      "Same randomness and state up to the commitment"
    ],
    "nodes": [
      {
        "title": [
          "実行1",
          "Run 1"
        ],
        "body": [
          "チャレンジc₁ → 応答s₁",
          "Challenge c₁ → response s₁"
        ]
      },
      {
        "title": [
          "実行2",
          "Run 2"
        ],
        "body": [
          "異なるc₂ → 応答s₂",
          "Different c₂ → response s₂"
        ]
      }
    ],
    "bottom": [
      "二つの受理記録と抽出条件から，ウィットネスを取り出す",
      "Use two accepting records and extraction conditions to recover a witness"
    ]
  },
  "07-1": {
    "section": "1.2",
    "type": "scatter",
    "title": [
      "有限体上の楕円曲線は，離散的な点の集合",
      "An elliptic curve over a finite field is a discrete set"
    ],
    "note": [
      "F₁₇上のy²=x³+2x+2を満たす18個の有限点．これに無限遠点Oを加えて群を作る．実数上の滑らかな曲線とは異なり，点を結んでいない．この小さな曲線は学習用で，暗号用途ではない．",
      "The 18 affine points of y²=x³+2x+2 over F₁₇. Add the point at infinity O to obtain the group. Unlike a smooth real curve, the points are not joined. This tiny curve is educational, not cryptographically secure."
    ],
    "maxX": 16,
    "maxY": 16,
    "ticksX": [
      0,
      4,
      8,
      12,
      16
    ],
    "ticksY": [
      0,
      4,
      8,
      12,
      16
    ],
    "alt": [
      "法17で楕円曲線の方程式を満たす18点の散布図．座標の一覧も下に示す．",
      "Scatterplot of 18 points satisfying the elliptic-curve equation modulo 17, with coordinates listed below."
    ],
    "series": [
      {
        "label": "y² = x³ + 2x + 2 mod 17",
        "points": [
          [
            0,
            6
          ],
          [
            0,
            11
          ],
          [
            3,
            1
          ],
          [
            3,
            16
          ],
          [
            5,
            1
          ],
          [
            5,
            16
          ],
          [
            6,
            3
          ],
          [
            6,
            14
          ],
          [
            7,
            6
          ],
          [
            7,
            11
          ],
          [
            9,
            1
          ],
          [
            9,
            16
          ],
          [
            10,
            6
          ],
          [
            10,
            11
          ],
          [
            13,
            7
          ],
          [
            13,
            10
          ],
          [
            16,
            4
          ],
          [
            16,
            13
          ]
        ]
      }
    ]
  },
  "07-2": {
    "section": "2.3",
    "type": "flow",
    "title": [
      "ペアリングで，指数の積を扱う",
      "Pairings expose a product in the exponent"
    ],
    "note": [
      "G₁とG₂は加法表記，G_Tは乗法表記．aやbを復元する手順ではなく，群で符号化された値の関係を検証する能力を示す．",
      "G₁ and G₂ use additive notation; G_T uses multiplicative notation. This does not recover a or b: it enables checking relations between encoded values."
    ],
    "nodes": [
      {
        "title": [
          "二つの群の入力",
          "Inputs from two groups"
        ],
        "body": [
          "[a]P₁ ∈ G₁，[b]P₂ ∈ G₂",
          "[a]P₁ ∈ G₁, [b]P₂ ∈ G₂"
        ]
      },
      {
        "title": [
          "双線形写像を適用",
          "Apply the bilinear map"
        ],
        "body": [
          "e([a]P₁, [b]P₂)",
          "e([a]P₁, [b]P₂)"
        ]
      },
      {
        "title": [
          "対象群の関係",
          "Relation in the target group"
        ],
        "body": [
          "e([a]P₁, [b]P₂) = e(P₁, P₂)ᵃᵇ ∈ Gₜ",
          "e([a]P₁, [b]P₂) = e(P₁, P₂)ᵃᵇ ∈ Gₜ"
        ]
      }
    ]
  },
  "07-4": {
    "section": "2.6",
    "type": "flow",
    "title": [
      "SRSから，秘密の評価点での値を群要素として計算する",
      "Use the SRS to compute a secret-point evaluation as a group element"
    ],
    "top": [
      "最大次数 d を先に定める．SRSは，セットアップ秘密 τ のべきに対応する公開群要素の列．",
      "Fix the maximum degree d. The SRS is a public list of group elements corresponding to powers of the setup secret τ."
    ],
    "nodes": [
      {
        "title": ["セットアップでべきを符号化", "Encode powers during setup"],
        "body": ["生成元 P₁ と秘密 τ から，各 τʲP₁ を計算する．", "Use generator P₁ and secret τ to compute each τʲP₁."],
        "formula": "P₁, [τ]P₁, …, [τᵈ]P₁"
      },
      {
        "title": ["SRSを公開", "Publish the SRS"],
        "body": ["群要素の列は公開する．τ自体は秘密のままにし，セットアップ後に誰も知らない状態にする．", "Publish the group elements, but keep τ secret so no one knows it after setup."],
        "formula": "[τʲ]P₁"
      },
      {
        "title": ["係数で点をスカラー倍", "Scale points by coefficients"],
        "body": ["多項式の既知の係数 fⱼ を使う．例：f(X)=2+3X+X²", "Use the known polynomial coefficients fⱼ. Example: f(X)=2+3X+X²"],
        "formula": "[2]P₁ + [3]([τ]P₁) + [τ²]P₁"
      },
      {
        "title": ["点を加えて評価値を符号化", "Add points to encode the evaluation"],
        "body": ["得るのは数値 f(τ) ではなく，それを表す群要素．", "The result is not the number f(τ), but a group element encoding it."],
        "formula": "[f(τ)]P₁ = [2+3τ+τ²]P₁"
      }
    ],
    "note": [
      "[a]P₁ はスカラー倍写像 [a] を P₁ に作用させた点を表す．SRSは度数上限までの係数に対応する点を用意する．実際のGroth16証明鍵には，回路固有の線形結合や別の群の要素も含まれる．",
      "[a]P₁ is the result of applying the scalar multiplication map [a] to P₁. The SRS supplies points for coefficients up to the degree bound. An actual Groth16 proving key also contains circuit-specific linear combinations and elements from other groups."
    ]
  },
  "07-3": {
    "section": "4.1",
    "type": "flow",
    "title": [
      "還元証明は，攻撃者を別の問題の解法へ変える",
      "A reduction turns an attacker into a solver"
    ],
    "note": [
      "安全性は仮定・モデル・還元の損失とともに読む．DL，q-SDH，KEAを一列の単純な強弱ランキングを示すものではない．",
      "Read security together with its assumption, model and reduction loss. DL, q-SDH and KEA are not a simple linear ranking."
    ],
    "nodes": [
      {
        "title": [
          "仮にプロトコルを破るAがあれば",
          "Suppose an attacker A breaks the protocol"
        ],
        "body": [
          "その入力・出力を利用する",
          "Use A’s inputs and outputs"
        ]
      },
      {
        "title": [
          "還元アルゴリズムBを構成",
          "Construct reduction B"
        ],
        "body": [
          "Aを部品として困難な問題を解く",
          "Use A as a subroutine to solve a hard problem"
        ]
      },
      {
        "title": [
          "困難性仮定と矛盾するか調べる",
          "Compare with the hardness assumption"
        ],
        "body": [
          "Bの計算量と成功確率を評価する",
          "Account for B’s runtime and success probability"
        ]
      }
    ]
  },
  "08-1": {
    "section": "1.5",
    "type": "compare",
    "title": [
      "拘束性と隠蔽性は，別々に必要になる",
      "Binding and hiding are separate requirements"
    ],
    "note": [
      "拘束性を示しただけでは隠蔽性は得られない．多項式コミットメントでは，さらに点での評価の正しさを検証する機能を考える．",
      "Binding does not imply hiding. Polynomial commitments additionally support verification of evaluations at chosen points."
    ],
    "nodes": [
      {
        "title": [
          "拘束性：送った側への制約",
          "Binding: constrain the sender"
        ],
        "body": [
          "同じコミットメントを，別の値にすり替えて開示できない．",
          "The same commitment cannot be opened inconsistently to a different value."
        ]
      },
      {
        "title": [
          "隠蔽性：受け取る側への制約",
          "Hiding: limit the receiver"
        ],
        "body": [
          "コミットメントから，隠された値を識別できない．",
          "The commitment does not reveal which hidden value was committed."
        ]
      }
    ]
  },
  "08-2": {
    "section": "2.3",
    "type": "flow",
    "title": [
      "KZG：割り切れ性をペアリングで検証する",
      "KZG: check divisibility with a pairing"
    ],
    "note": [
      "群を区別した表記．次数に対応するG₁のべきのSRSと，G₂のg₂・g₂^τを使う．基本形のKZGは隠蔽性を自動では与えない．",
      "Typed-group notation: use the required G₁ powers in the SRS and g₂, g₂^τ in G₂. Basic KZG does not automatically provide hiding."
    ],
    "nodes": [
      {
        "title": [
          "多項式を固定する",
          "Commit to the polynomial"
        ],
        "body": [
          "C = g₁^{f(τ)}",
          "C = g₁^{f(τ)}"
        ]
      },
      {
        "title": [
          "f(x)=yの開示証明を作る",
          "Prove the evaluation f(x)=y"
        ],
        "body": [
          "q(X) = (f(X)−y)/(X−x)，π = g₁^{q(τ)}",
          "q(X) = (f(X)−y)/(X−x), π = g₁^{q(τ)}"
        ]
      },
      {
        "title": [
          "ペアリング等式を確認する",
          "Check the pairing equation"
        ],
        "body": [
          "e(C·g₁^{−y}, g₂) = e(π, g₂^τ·g₂^{−x})",
          "e(C·g₁^{−y}, g₂) = e(π, g₂^τ·g₂^{−x})"
        ]
      }
    ]
  },
  "08-3": {
    "section": "3.2",
    "type": "merkle",
    "title": [
      "Merkle木が保証するのは，表への所属",
      "A Merkle tree authenticates membership in a table"
    ],
    "note": [
      "四つの葉の模式図．順序を固定してハッシュする．低次数性はMerkle経路だけでは分からず，FRI等の検査が別に必要になる．",
      "Schematic four-leaf tree with ordered hashing. A Merkle path alone does not prove low degree; that requires an additional test such as FRI."
    ],
    "alt": [
      "四つの値のハッシュを二つずつ結合し，最後にrootへ結合する二分木．",
      "A binary tree combining hashes of four values in pairs, then into a root."
    ],
    "bottom": [
      "v₀の開示：v₀ ＋ 隣のh₁ ＋ 右側部分木のハッシュ → rootを再計算",
      "Open v₀: v₀ + sibling h₁ + right-subtree hash → recompute root"
    ]
  },
  "09-2": {
    "section": "2.2",
    "type": "sequence",
    "title": [
      "Fiat–Shamir：チャレンジの出どころが変わる",
      "Fiat–Shamir changes where challenges come from"
    ],
    "note": [
      "概念の整理．実装では公開入力・プロトコル識別子・それまでの記録などを曖昧さなく符号化する．ハッシュの一方向性だけで変換の安全性が証明されるわけではない．",
      "Conceptual overview. Encode public inputs, protocol identifiers and the prior transcript unambiguously. One-wayness of the hash alone does not establish security."
    ],
    "panels": [
      {
        "title": ["変換前：対話型", "Before: interactive"],
        "steps": [
          ["right", ["コミット t", "Commitment t"]],
          ["v", ["t の受信後に c をランダムに選ぶ", "Sample c after receiving t"]],
          ["left", ["チャレンジ c", "Challenge c"]],
          ["p", ["応答 s を計算", "Compute the response s"]],
          ["right", ["応答 s", "Response s"]],
          ["v", ["x, t, c, s で検証", "Verify using x, t, c, s"]]
        ]
      },
      {
        "title": ["変換後：非対話型", "After: non-interactive"],
        "steps": [
          ["p", ["t を作り、c = H(文脈, x, t) を計算", "Create t and compute c = H(context, x, t)"]],
          ["p", ["応答 s を計算", "Compute the response s"]],
          ["right", ["証明 (t, s)", "Proof (t, s)"]],
          ["v", ["同じ入力から c を再計算", "Recompute c from the same inputs"]],
          ["v", ["x, t, c, s で検証", "Verify using x, t, c, s"]]
        ]
      }
    ]
  },
  "09-1": {
    "section": "1.2",
    "type": "sequence",
    "title": [
      "対話型プロトコル：コミット・チャレンジ・応答",
      "Interactive protocol: commitment, challenge, response"
    ],
    "note": [
      "一般的な公開コイン型の3メッセージ構造を示す．検証者はコミットメントを受け取ってからチャレンジを選ぶ．Schnorr 認証プロトコルはこの形をとる．FRIは複数ラウンドのIOPであり，単純な3メッセージ・プロトコルではない．",
      "This shows the general three-message structure of a public-coin protocol. The verifier chooses a challenge after receiving the commitment. The Schnorr authentication protocol has this form. FRI is a multi-round IOP, not a simple three-message protocol."
    ],
    "panels": [
      {
        "title": ["証明者と検証者の対話", "The prover–verifier exchange"],
        "steps": [
          ["right", ["第1メッセージ：コミットメント t", "Message 1: commitment t"]],
          ["left", ["第2メッセージ：チャレンジ c を選んで送る", "Message 2: choose and send challenge c"]],
          ["right", ["第3メッセージ：応答 s", "Message 3: response s"]],
          ["v", ["公開入力 x と記録 (t, c, s) を検査する", "Check public input x and transcript (t, c, s)"]]
        ]
      }
    ]
  },
  "09-3": {
    "section": "4.2",
    "type": "compare",
    "title": [
      "理想モデルでの証明と，実装の安全性を区別する",
      "Separate ideal-model proofs from implementation security"
    ],
    "note": [
      "CGHの反例は，この置き換えをすべての構成について正当化できないことを示す．ここから，実用のFiat–Shamir構成がすべて破られるとはいえない．",
      "The CGH counterexample rules out a universal justification of this replacement; it does not show that every practical Fiat–Shamir construction is broken."
    ],
    "nodes": [
      {
        "title": [
          "ROMでの命題",
          "Proposition in the ROM"
        ],
        "body": [
          "Hを理想的なランダムオラクルとして扱い，安全性を証明する．",
          "Prove security while treating H as an ideal random oracle."
        ]
      },
      {
        "title": [
          "具体的な実装",
          "Concrete implementation"
        ],
        "body": [
          "SHA-256等の具体的な関数を使う．プロトコルと実装の条件を評価する．",
          "Use a concrete function such as SHA-256 and assess protocol and implementation conditions."
        ]
      }
    ],
    "bottom": [
      "ROMの証明だけでは，任意の具体的ハッシュへの置き換えを保証しない",
      "A ROM proof alone does not justify every concrete hash instantiation"
    ]
  },
  "10-1": {
    "section": "3.1",
    "type": "matrix",
    "title": [
      "PCP・IP・IOP：読む量と対話を切り分ける",
      "PCP, IP and IOP: separate access from interaction"
    ],
    "note": [
      "問い合わせの少なさとゼロ知識性は別の性質．オラクルは固定されたデータへの問い合わせを表す理論的なアクセスモデル．",
      "Few queries and zero-knowledge are different properties. An oracle represents a theoretical access model to fixed data."
    ],
    "headers": [
      [
        "枠組み",
        "Framework"
      ],
      [
        "証明者が用意するもの",
        "Prover supplies"
      ],
      [
        "検証者のアクセス",
        "Verifier access"
      ]
    ],
    "rows": [
      [
        "PCP",
        [
          "一つの証明文字列",
          "One proof string"
        ],
        [
          "選んだ位置だけ読む",
          "Read selected positions"
        ]
      ],
      [
        "IP",
        [
          "対話の各メッセージ",
          "Messages across rounds"
        ],
        [
          "通常のメッセージとして受け取る",
          "Receive ordinary messages"
        ]
      ],
      [
        "IOP",
        [
          "各ラウンドのオラクル",
          "Oracles across rounds"
        ],
        [
          "各オラクルの選んだ位置を読む",
          "Query selected positions in each oracle"
        ]
      ]
    ]
  },
  "10-2": {
    "section": "2.1",
    "type": "compare",
    "title": [
      "PCPからギャップのある最適化問題へ",
      "From PCPs to a gap optimization problem"
    ],
    "note": [
      "近似困難性への概念的な対応．具体的なギャップや近似率は帰着と定理に依存する．多項式時間で解けないという結論にはP≠NP等の条件が伴う．",
      "Conceptual connection to hardness of approximation. Concrete gaps and approximation ratios depend on the reduction and theorem; impossibility conclusions are conditional on assumptions such as P≠NP."
    ],
    "top": [
      "PCP検証者の局所的な検査を，制約として表す",
      "Represent a PCP verifier’s local tests as constraints"
    ],
    "nodes": [
      {
        "title": [
          "YES側",
          "YES case"
        ],
        "body": [
          "真の命題には，多くの検査を満たす証明がある．",
          "A true instance has a proof satisfying many tests."
        ]
      },
      {
        "title": [
          "NO側",
          "NO case"
        ],
        "body": [
          "偽の命題では，どの証明にも一定割合の失敗が残る．",
          "For a false instance, every proof fails a nontrivial fraction of tests."
        ]
      }
    ],
    "bottom": [
      "最適値のギャップを見分ける難しさ → 近似の限界",
      "Difficulty distinguishing the optimum-value gap → limits on approximation"
    ]
  },
  "10-3": {
    "section": "3.2",
    "type": "flow",
    "title": [
      "抽象的な検査を，非対話の暗号プロトコルへ",
      "From abstract checks to a non-interactive cryptographic protocol"
    ],
    "note": [
      "代表的な公開コインIOP／多項式IOPの構成手順．各段階の安全性条件が必要．Groth16をこの変換列そのものとして扱わない（第11回）．",
      "A representative public-coin IOP / polynomial-IOP construction. Each stage needs security conditions. Groth16 does not follow this exact compilation path (Session 11)."
    ],
    "nodes": [
      {
        "title": [
          "算術化",
          "Arithmetization"
        ],
        "body": [
          "計算を制約と多項式の関係へ",
          "Translate computations into constraints and polynomial relations"
        ]
      },
      {
        "title": [
          "IOPの検査を設計",
          "Design IOP checks"
        ],
        "body": [
          "次数・関係式・整合性を検査する",
          "Check degrees, relations and consistency"
        ]
      },
      {
        "title": [
          "コミットメントで固定",
          "Commit to the data"
        ],
        "body": [
          "表または多項式に対する認証された開示",
          "Authenticate openings of tables or polynomials"
        ]
      },
      {
        "title": [
          "Fiat–Shamirで非対話化",
          "Apply Fiat–Shamir"
        ],
        "body": [
          "トランスクリプトからチャレンジを導出",
          "Derive challenges from the transcript"
        ]
      }
    ]
  },
  "10-4": {
    "section": "全体",
    "type": "overview",
    "title": [
      "第10回の議論を俯瞰する：PCPからIOP，応用へ",
      "Session 10 at a glance: from PCPs to IOPs and applications"
    ],
    "core": {
      "title": [
        "PCP定理：長い証明を少数のランダムな問い合わせで検査できる",
        "PCP theorem: check a long proof with a few random queries"
      ],
      "body": [
        "証明の符号化と局所検査を組み合わせ，完全性と健全性を保つ．",
        "Encode the proof and design local tests while preserving completeness and soundness."
      ]
    },
    "branches": [
      {
        "title": ["計算量理論への帰結", "Complexity-theoretic consequence"],
        "body": [
          "局所検査を制約として読む → YES/NOの最適値ギャップ → 近似困難性（具体的な結論は帰着と仮定に依存）",
          "Read local tests as constraints → a YES/NO optimum gap → hardness of approximation (specific results depend on reductions and assumptions)"
        ]
      },
      {
        "title": ["対話型オラクル証明へ", "Toward interactive oracle proofs"],
        "body": [
          "PCPの少数箇所へのアクセスとIPの複数ラウンドを組み合わせ，IOPとして整理する．",
          "Combine PCP-style query access with multiple IP rounds in the IOP framework."
        ]
      }
    ],
    "pipelineTitle": [
      "IOPを暗号プロトコルとして構成する代表的な流れ",
      "A representative path from IOPs to cryptographic protocols"
    ],
    "pipeline": [
      { "title": ["算術化", "Arithmetization"], "body": ["計算を制約・多項式関係へ", "Represent computation as constraints and polynomial relations"] },
      { "title": ["IOP検査", "IOP checks"], "body": ["関係・次数・整合性を検査", "Check relations, degree and consistency"] },
      { "title": ["コミットメント", "Commitments"], "body": ["オラクルへのアクセスを実装", "Implement oracle access"] },
      { "title": ["Fiat–Shamir", "Fiat–Shamir"], "body": ["条件を満たす構成を非対話化", "Make a suitable construction non-interactive"] }
    ],
    "examplesTitle": ["方式ごとの位置づけ", "Where representative protocols fit"],
    "examples": [
      { "title": ["PLONK・STARK", "PLONK and STARK"], "body": ["IOP系の見取り図を使える代表例．算術化やコミットメントの選択は異なる．", "Representative protocols that can be read through the IOP map, with different arithmetizations and commitments."] },
      { "title": ["Groth16", "Groth16"], "body": ["QAPとペアリングによるCRSモデルの直接構成．上のIOP変換列そのものではない．", "A direct QAP-and-pairing construction in the CRS model; it does not follow the IOP compilation path above."] }
    ],
    "note": [
      "PCP定理は計算量理論上の結果であり，それだけでゼロ知識性や暗号プロトコルが得られるわけではない．",
      "The PCP theorem is a complexity-theoretic result; by itself it does not provide zero-knowledge or a cryptographic protocol."
    ]
  },
  "10-5": {
    "section": "3.1",
    "type": "sequence",
    "title": [
      "IOP：オラクルを固定し，必要な位置だけを読む",
      "IOP: fix oracles and read only selected positions"
    ],
    "note": [
      "公開コイン型IOPを簡略化した例．検証者は固定済みの各オラクルを局所的に問い合わせる．図では，ランダムチャレンジを証明者にも公開する型を示すが，すべてのIOPが同一の対話方式をとるわけではない．",
      "A simplified public-coin IOP. The verifier locally queries each fixed oracle. The diagram shows a variant that reveals random challenges to the prover; not every IOP uses the same interaction pattern."
    ],
    "panels": [
      {
        "title": ["一つのラウンドを重ねて検査する", "Repeat the check across rounds"],
        "steps": [
          ["right", ["ラウンド1：証明者が大きなメッセージ Π₁ を固定して提示", "Round 1: prover fixes and supplies a large message Π₁"]],
          ["v", ["検証者は Π₁ の選んだ位置だけをローカルに読む", "Verifier locally reads only selected positions in Π₁"]],
          ["left", ["検証者がランダムチャレンジ r₁ を選び，証明者へ伝える", "Verifier samples a random challenge r₁ and sends it to the prover"]],
          ["right", ["ラウンド2：r₁ に応じたメッセージ Π₂ を固定して提示", "Round 2: prover fixes and supplies a message Π₂ based on r₁"]],
          ["v", ["検証者は Π₁ と Π₂ の必要な位置を問い合わせ，局所検査を行う", "Verifier queries needed positions in Π₁ and Π₂ and performs local checks"]],
          ["v", ["検査結果から受理または拒否を決める", "Decide whether to accept or reject from the checks"]]
        ]
      }
    ]
  },
  "11-1": {
    "section": "2.3",
    "type": "flow",
    "title": [
      "QAPの積を，対象群の等式に移す",
      "Move the QAP product into a target-group relation"
    ],
    "note": [
      "発想を整理した表．この式だけではGroth16の健全性もゼロ知識性も得られない．実際の構成は回路固有の鍵・追加項・乱数化を使う．",
      "Conceptual sketch only. This relation alone gives neither Groth16 soundness nor zero-knowledge; the construction also needs circuit-specific keys, additional terms and randomization."
    ],
    "nodes": [
      {
        "title": [
          "確認したい関係",
          "Desired relation"
        ],
        "body": [
          "QAPの整除性を，秘密の評価点 τ における等式として確認する．",
          "Check the QAP divisibility relation as an equality at the secret evaluation point τ."
        ],
        "formulaMath": "<math display=\"block\"><mrow><mi>A</mi><mo>(</mo><mi>τ</mi><mo>)</mo><mo>·</mo><mi>B</mi><mo>(</mo><mi>τ</mi><mo>)</mo><mo>=</mo><mi>C</mi><mo>(</mo><mi>τ</mi><mo>)</mo><mo>+</mo><mi>H</mi><mo>(</mo><mi>τ</mi><mo>)</mo><mo>·</mo><mi>Z</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></math>"
      },
      {
        "title": [
          "群要素で値を扱う",
          "Encode values in group elements"
        ],
        "body": [
          "多項式の値を指数に置き，値そのものは明かさずに群要素として扱う．",
          "Put the polynomial evaluations in the exponents and handle them as group elements without revealing the values themselves."
        ],
        "formulaMath": "<math display=\"block\"><mrow><msup><msub><mi>g</mi><mn>1</mn></msub><mrow><mi>A</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></msup><mo>,</mo><mspace width=\"0.5em\"/><msup><msub><mi>g</mi><mn>2</mn></msub><mrow><mi>B</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></msup></mrow></math>"
      },
      {
        "title": [
          "双線形性で積を検査",
          "Use bilinearity to check the product"
        ],
        "body": [
          "ペアリングを使うと，指数にある二つの値の積を対象群で表せる．",
          "The pairing represents the product of the two exponent values in the target group."
        ],
        "formulaMath": "<math display=\"block\"><mrow><mi>e</mi><mo>(</mo><msup><msub><mi>g</mi><mn>1</mn></msub><mrow><mi>A</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></msup><mo>,</mo><msup><msub><mi>g</mi><mn>2</mn></msub><mrow><mi>B</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></msup><mo>)</mo><mo>=</mo><msup><mrow><mi>e</mi><mo>(</mo><msub><mi>g</mi><mn>1</mn></msub><mo>,</mo><msub><mi>g</mi><mn>2</mn></msub><mo>)</mo></mrow><mrow><mi>A</mi><mo>(</mo><mi>τ</mi><mo>)</mo><mo>·</mo><mi>B</mi><mo>(</mo><mi>τ</mi><mo>)</mo></mrow></msup></mrow></math>"
      }
    ]
  },
  "11-2": {
    "section": "3.3",
    "type": "matrix",
    "title": [
      "Groth16の検証式：各項が担う役割",
      "Roles of the terms in Groth16 verification"
    ],
    "note": [
      "検証式は e(A,B)=e([α]P₁,[β]P₂)·e(IC,[γ]P₂)·e(C,[δ]P₂)．A,B,Cは証明の群要素であり，QAP多項式と区別する．ペアリング回数は定数でも，公開入力の処理は残る．",
      "Verification: e(A,B)=e([α]P₁,[β]P₂)·e(IC,[γ]P₂)·e(C,[δ]P₂). Here A,B,C are proof group elements, distinct from QAP polynomials. Constant pairing count does not remove public-input processing."
    ],
    "headers": [
      [
        "項",
        "Term"
      ],
      [
        "読むポイント",
        "Interpretation"
      ]
    ],
    "rows": [
      [
        "e(A, B)",
        [
          "証明の二つの群要素を組み合わせる",
          "Pair two proof group elements"
        ]
      ],
      [
        "e([α]P₁, [β]P₂)",
        [
          "検証鍵に含まれる固定の項",
          "Fixed term from the verification key"
        ]
      ],
      [
        "e(IC, [γ]P₂)",
        [
          "公開入力からICを計算して結び付ける",
          "Bind the IC computed from public inputs"
        ]
      ],
      [
        "e(C, [δ]P₂)",
        [
          "証明の残りの項との整合性を確認する",
          "Check consistency with the remaining proof term"
        ]
      ]
    ]
  },
  "11-3": {
    "section": "4.2",
    "type": "flow",
    "title": [
      "回路固有の鍵と，残してはいけない秘密",
      "Circuit-specific keys and secrets that must not remain"
    ],
    "note": [
      "秘密のトラップドアはτだけではない．MPCでは所定の正直性・消去条件を必要とする．共有できる準備段階があっても，Groth16の回路固有の段階は残る．",
      "The toxic waste includes more than τ. MPC requires the stated honesty and erasure conditions. Reusable preparation does not remove Groth16’s circuit-specific phase."
    ],
    "nodes": [
      {
        "title": [
          "回路とセットアップ",
          "Circuit and setup"
        ],
        "body": [
          "回路のQAPと秘密の乱数から鍵を生成する",
          "Generate keys from the circuit QAP and secret randomness"
        ]
      },
      {
        "title": [
          "公開するもの／破棄するもの",
          "Publish versus erase"
        ],
        "body": [
          "証明鍵・検証鍵を残す．秘密のトラップドアを消去する．",
          "Keep proving and verification keys. Erase the secret trapdoors."
        ]
      },
      {
        "title": [
          "回路を変えたら",
          "When the circuit changes"
        ],
        "body": [
          "対応する回路固有の鍵を準備し直す",
          "Prepare corresponding circuit-specific keys again"
        ]
      }
    ]
  },
  "12-1": {
    "section": "2.2",
    "type": "matrix",
    "title": [
      "同じ列でも，セレクタが計算を選ぶ",
      "Selectors choose the operation on the same columns"
    ],
    "note": [
      "公開入力項を0とした基本ゲートの例．各行で条件を満たすのであり，多項式が体の全点で0という意味ではない．公開入力やコピー制約は別途組み込む．",
      "Basic-gate examples with the public-input term set to zero. The relation holds on gate rows, not necessarily at every field point. Public inputs and copy constraints must also be incorporated."
    ],
    "headers": [
      [
        "ゲート",
        "Gate"
      ],
      "q_L",
      "q_R",
      "q_O",
      "q_M",
      "q_C",
      [
        "行の関係",
        "Row relation"
      ]
    ],
    "rows": [
      [
        [
          "加算",
          "Addition"
        ],
        "1",
        "1",
        "−1",
        "0",
        "0",
        "a+b−c=0"
      ],
      [
        [
          "乗算",
          "Multiplication"
        ],
        "0",
        "0",
        "−1",
        "1",
        "0",
        "ab−c=0"
      ]
    ]
  },
  "12-2": {
    "section": "3.2",
    "type": "flow",
    "title": [
      "コピー制約は，「どの位置」を結び付けるかが重要",
      "Copy constraints must bind specific positions"
    ],
    "note": [
      "三つの位置を同じ変数に割り当てる例．値だけの多重集合は並べ替えても変わらないため，位置ラベルと回路で固定された置換を使う．",
      "Example with three positions assigned to one variable. Values alone form the same multiset after any permutation; position labels and a circuit-fixed permutation are essential."
    ],
    "nodes": [
      {
        "title": [
          "同じ値が必要な位置を決める",
          "Specify positions that must agree"
        ],
        "body": [
          "p₁ = a₁，p₂ = b₃，p₃ = c₅",
          "p₁ = a₁, p₂ = b₃, p₃ = c₅"
        ]
      },
      {
        "title": [
          "置換の巡回として固定",
          "Fix a permutation cycle"
        ],
        "body": [
          "p₁ → p₂ → p₃ → p₁",
          "p₁ → p₂ → p₃ → p₁"
        ]
      },
      {
        "title": [
          "値と位置を混ぜた積を照合",
          "Compare products binding values to positions"
        ],
        "body": [
          "vⱼ + β·idⱼ + γ と vⱼ + β·idσ(j) + γ の積を検査",
          "Check products of vⱼ + β·idⱼ + γ and vⱼ + β·idσ(j) + γ"
        ]
      }
    ]
  },
  "12-3": {
    "section": "5",
    "type": "compare",
    "title": [
      "共有するSRSと，回路ごとに固定する情報",
      "Shared SRS versus circuit-specific information"
    ],
    "note": [
      "汎用性には次数等の上限がある．KZG型PLONKではトラステッドセットアップとFiat–Shamirの両方を使う．カスタムゲートの効率は次数・列数等も含めて評価する．",
      "Universality is bounded, for example by degree. KZG-based PLONK uses both trusted setup and Fiat–Shamir. Custom-gate efficiency also depends on degree and column count."
    ],
    "top": [
      "上限を定めた汎用・更新可能SRS",
      "Universal, updatable SRS with a fixed capacity"
    ],
    "nodes": [
      {
        "title": [
          "回路A",
          "Circuit A"
        ],
        "body": [
          "セレクタ・配線を前処理\n対応する証明鍵・検証鍵",
          "Preprocess selectors and wiring\nCorresponding proving and verification keys"
        ]
      },
      {
        "title": [
          "回路B",
          "Circuit B"
        ],
        "body": [
          "別のセレクタ・配線を前処理\n対応する証明鍵・検証鍵",
          "Preprocess different selectors and wiring\nCorresponding proving and verification keys"
        ]
      }
    ],
    "bottom": [
      "SRSを共有しても，回路への拘束はなくならない",
      "Sharing the SRS does not remove binding to the circuit"
    ]
  },
  "13-1": {
    "section": "1.2",
    "type": "compare",
    "title": [
      "透明性と，各部品が保証すること",
      "Transparency and the guarantees of each component"
    ],
    "note": [
      "AIR・FRI型STARKの代表例．透明性だけからAIRやFRIが唯一の選択として決まるわけではない．",
      "Representative AIR/FRI-based STARK. Transparency alone does not uniquely require AIR or FRI."
    ],
    "nodes": [
      {
        "title": [
          "Merkle木",
          "Merkle tree"
        ],
        "body": [
          "開示値を，先に固定した表に結び付ける．",
          "Tie opened values to a previously fixed table."
        ]
      },
      {
        "title": [
          "FRI",
          "FRI"
        ],
        "body": [
          "表が低次数多項式の評価に近いことを検査する．",
          "Test proximity to evaluations of a low-degree polynomial."
        ]
      }
    ],
    "bottom": [
      "これらに制約・整合性の検査を組み合わせ，秘密のセットアップを使わず構成する",
      "Combine these with constraint and consistency checks without a secret setup"
    ]
  },
  "13-2": {
    "section": "3.1",
    "type": "flow",
    "title": [
      "STARK：固定してから，チャレンジを導出する",
      "STARK: commit before deriving challenges"
    ],
    "note": [
      "非対話型構成の概略．問い合わせは必要なコミットメントが固定された後に決める．ゼロ知識性には別途マスキング等が必要．",
      "Non-interactive construction outline. Choose queries only after the required commitments are fixed. Zero-knowledge additionally requires masking or other suitable measures."
    ],
    "nodes": [
      {
        "title": [
          "実行と符号化",
          "Execute and encode"
        ],
        "body": [
          "トレース → 補間 → 低次数拡張 → Merkleコミット",
          "Trace → interpolation → low-degree extension → Merkle commitment"
        ]
      },
      {
        "title": [
          "制約をまとめる",
          "Combine constraints"
        ],
        "body": [
          "トランスクリプトから係数を導出し，商・合成多項式を構成してコミット",
          "Derive coefficients from the transcript; construct and commit quotient/composition polynomials"
        ]
      },
      {
        "title": [
          "FRIを構成する",
          "Construct FRI"
        ],
        "body": [
          "各表のコミット後にフォールディング・チャレンジを導出",
          "Derive each folding challenge after committing its table"
        ]
      },
      {
        "title": [
          "まとめて検証する",
          "Verify jointly"
        ],
        "body": [
          "制約の関係・表の整合性・FRI・Merkle経路を検査",
          "Check constraint relations, table consistency, FRI and Merkle paths"
        ]
      }
    ]
  },
  "13-3": {
    "section": "4.1",
    "type": "matrix",
    "title": [
      "証明サイズの比較では，数える対象を揃える",
      "Compare proof sizes using consistent accounting"
    ],
    "note": [
      "模式的な比較であり，実測値や速度ランキングではない．固定した安全性パラメータを前提とし，公開入力の処理コストを別途数える．",
      "Schematic comparison, not measurements or a speed ranking. Fix security parameters and account separately for public-input processing."
    ],
    "headers": [
      [
        "方式",
        "Construction"
      ],
      [
        "主な証明の要素",
        "Main proof components"
      ],
      [
        "設計上の条件",
        "Design conditions"
      ]
    ],
    "rows": [
      [
        "Groth16",
        [
          "3個の群要素",
          "Three group elements"
        ],
        [
          "回路固有のセットアップ",
          "Circuit-specific setup"
        ]
      ],
      [
        [
          "KZG型PLONK",
          "KZG-based PLONK"
        ],
        [
          "定数個の群要素・評価値等",
          "Constant number of group elements, evaluations, etc."
        ],
        [
          "汎用SRS・Fiat–Shamir",
          "Universal SRS and Fiat–Shamir"
        ]
      ],
      [
        [
          "FRI型STARK",
          "FRI-based STARK"
        ],
        [
          "評価値・FRI・Merkle認証経路",
          "Evaluations, FRI and Merkle authentication paths"
        ],
        [
          "透明なセットアップ．全通信量を数える",
          "Transparent setup; count total communication"
        ]
      ]
    ]
  },
  "14-1": {
    "section": "1.4",
    "type": "matrix",
    "title": [
      "四つの問いで，安全性の説明を読む",
      "Read security through four questions"
    ],
    "note": [
      "いずれの方式でも，各性質を成立させる構成と仮定を個別に確認する．一つの性質だけでは他の性質を示したことにならない．",
      "For every construction, check the mechanisms and assumptions for each property separately. Establishing one property does not establish the others."
    ],
    "headers": [
      [
        "性質",
        "Property"
      ],
      [
        "確認する問い",
        "Question to ask"
      ]
    ],
    "rows": [
      [
        [
          "完全性",
          "Completeness"
        ],
        [
          "正しいウィットネスで正直に実行すれば受理されるか",
          "Does honest execution with a valid witness accept?"
        ]
      ],
      [
        [
          "健全性",
          "Soundness"
        ],
        [
          "偽の命題を誰が，どの確率で受理させられるか",
          "Who can make a false proposition be accepted, and with what probability?"
        ]
      ],
      [
        [
          "ゼロ知識性",
          "Zero-knowledge"
        ],
        [
          "ウィットネスなしでviewを再現できるか",
          "Can the view be simulated without the witness?"
        ]
      ],
      [
        [
          "知識の健全性",
          "Knowledge soundness"
        ],
        [
          "どのアクセス・仮定でウィットネスを抽出できるか",
          "Under what access and assumptions can a witness be extracted?"
        ]
      ]
    ]
  },
  "14-2": {
    "section": "2",
    "type": "method-lanes",
    "title": [
      "三方式の証明構成を，三段階で比べる",
      "Compare the three proof constructions in three stages"
    ],
    "top": [
      "計算の正しさを証明する流れは共通でも，各段階の実現方法は方式ごとに異なる．",
      "The overall goal is shared, but each system implements the stages differently."
    ],
    "methodHeader": ["方式", "System"],
    "stages": [
      ["① 計算を多項式で表す", "1. Express the computation as polynomials"],
      ["② 関係を検査する", "2. Check the relations"],
      ["③ 非対話型にする", "3. Make the proof non-interactive"]
    ],
    "note": [
      "Groth16はペアリングを使うが，KZGを部品として使わず，CRSモデルで直接非対話型にする．ここでは構成の流れを示しており，安全性の証明全体を示すものではない．",
      "Groth16 uses pairings but not KZG as a component, and is non-interactive directly in the CRS model. This diagram shows the construction flow, not the complete security proof."
    ],
    "lanes": [
      {
        "title": "Groth16",
        "cells": [
          {"title": "QAP", "body": ["回路の制約を一つの多項式関係にまとめる", "Combine circuit constraints into a polynomial relation."]},
          {"title": ["回路固有CRSとペアリング", "Circuit-specific CRS and pairings"], "body": ["QAPの関係をペアリングの検証式で確認する（KZGは使わない）", "Check the QAP relation with a pairing equation (without KZG)."]},
          {"title": ["CRSで直接", "Directly in the CRS model"], "body": ["Fiat–Shamir変換を使わず，セットアップ済みのCRSで非対話型にする", "Use the prepared CRS for non-interactivity; no Fiat–Shamir transform is used."]}
        ]
      },
      {
        "title": "PLONK",
        "cells": [
          {"title": "PLONKish", "body": ["セレクタ多項式とコピー制約で回路を表す", "Represent the circuit with selector polynomials and copy constraints."]},
          {"title": "KZG", "body": ["多項式にコミットし，必要な評価だけを開く", "Commit to polynomials and open only the required evaluations."]},
          {"title": "Fiat–Shamir", "body": ["対話型のチャレンジをハッシュから導く（ROM）", "Derive interactive challenges from hashes (ROM)."]}
        ]
      },
      {
        "title": "STARK",
        "cells": [
          {"title": "AIR", "body": ["実行トレースを遷移制約・境界制約で表す", "Represent the execution trace with transition and boundary constraints."]},
          {"title": ["Merkle木とFRI", "Merkle trees and FRI"], "body": ["表を固定し，低次数多項式との近さを検査する", "Commit to tables and test proximity to low-degree polynomials."]},
          {"title": "Fiat–Shamir", "body": ["対話型のチャレンジをハッシュから導く（ROM）", "Derive interactive challenges from hashes (ROM)."]}
        ]
      }
    ]
  },
  "14-3": {
    "section": "4",
    "type": "flow",
    "title": [
      "方式を選ぶ前に，評価条件を固定する",
      "Fix evaluation conditions before choosing a system"
    ],
    "note": [
      "選択肢は一律に順位付けできない．同じ計算・安全性条件で，全体のコストを比較する．",
      "There is no universal ranking. Compare end-to-end costs for the same computation and security conditions."
    ],
    "nodes": [
      {
        "title": [
          "要求を決める",
          "Set requirements"
        ],
        "body": [
          "秘密のセットアップは許容できるか．どの安全性が必要か．",
          "Is a secret setup acceptable? Which security properties are required?"
        ]
      },
      {
        "title": [
          "制約を決める",
          "Identify constraints"
        ],
        "body": [
          "生成時間・検証時間・通信量・メモリのどれが限界か．",
          "Which of proving time, verification time, communication or memory is limiting?"
        ]
      },
      {
        "title": [
          "条件を揃えて測る",
          "Measure under matched conditions"
        ],
        "body": [
          "回路・ハードウェア・公開入力・安全性パラメータを揃える．",
          "Match circuit, hardware, public inputs and security parameters."
        ]
      },
      {
        "title": [
          "根拠を示して選ぶ",
          "Choose with evidence"
        ],
        "body": [
          "何を改善し，何を引き受けたかを説明する．",
          "Explain the improvement and the costs or assumptions accepted."
        ]
      }
    ]
  },
  "15-1": {
    "section": "1.3",
    "type": "flow",
    "title": [
      "再帰：前の証明の検証を，次の計算に含める",
      "Recursion: include verification of the previous proof in the next computation"
    ],
    "note": [
      "各時点までの有限の履歴を扱う手順．公開状態とステップの連鎖を正しく結び付ける必要がある．検証回路の効率は群や体の選択にも依存する．",
      "Schematic for a finite history up to each step. Bind the public state and step linkage correctly. Verifier-circuit efficiency also depends on group and field choices."
    ],
    "nodes": [
      {
        "title": [
          "前の結果",
          "Previous result"
        ],
        "body": [
          "状態sᵢと，その履歴の証明πᵢ",
          "State sᵢ and proof πᵢ of its history"
        ]
      },
      {
        "title": [
          "次の証明対象",
          "Next proposition to establish"
        ],
        "body": [
          "πᵢの検証 ＋ sᵢ → sᵢ₊₁ の正しい実行",
          "Verify πᵢ and correctly execute sᵢ → sᵢ₊₁"
        ]
      },
      {
        "title": [
          "新しい結果",
          "New result"
        ],
        "body": [
          "状態sᵢ₊₁と証明πᵢ₊₁を次のステップへ",
          "Pass state sᵢ₊₁ and proof πᵢ₊₁ to the next step"
        ]
      }
    ]
  },
  "15-2": {
    "section": "2.2",
    "type": "flow",
    "title": [
      "Folding・IVC・圧縮を，別の役割として読む",
      "Separate the roles of folding, IVC and compression"
    ],
    "note": [
      "Novaを念頭に置いた概念の整理．フォールディングだけで簡潔なゼロ知識証明が完成するわけではない．FRIの次数縮小とは対象も安全性の議論も異なる．",
      "Conceptual view motivated by Nova. Folding alone is not a succinct zero-knowledge proof. Its objects and security arguments differ from FRI degree reduction."
    ],
    "nodes": [
      {
        "title": [
          "Folding",
          "Folding"
        ],
        "body": [
          "二つの緩和R1CSインスタンスを集約し，ウィットネスを更新",
          "Combine two relaxed-R1CS instances and update their witnesses"
        ]
      },
      {
        "title": [
          "IVC",
          "IVC"
        ],
        "body": [
          "各ステップと累積した関係の連鎖を保証",
          "Ensure the linkage of steps and the accumulated relation"
        ]
      },
      {
        "title": [
          "圧縮",
          "Compression"
        ],
        "body": [
          "累積した関係を，提示しやすい簡潔な証明にする",
          "Turn the accumulated relation into a succinct proof for presentation"
        ]
      }
    ]
  },
  "15-3": {
    "section": "3.1",
    "type": "flow",
    "title": [
      "Sumcheck：総和を，一つの評価の確認まで減らす",
      "Sumcheck: reduce a sum proposition to checking one evaluation"
    ],
    "note": [
      "各ラウンドで次数上限と和の整合性を検査し，メッセージの後にチャレンジを選ぶ．最後の評価の確認は省けない．GKRでは層ごとの命題の縮約にこの考え方を使う．",
      "Check degree bounds and sum consistency each round, choosing the challenge after the message. The final evaluation check is essential. GKR uses such reductions between layers."
    ],
    "nodes": [
      {
        "title": [
          "最初の命題",
          "Initial proposition"
        ],
        "formulaMath": "<math><mi>T</mi><mo>=</mo><munder><mo>∑</mo><mrow><mi mathvariant=\"bold\">b</mi><mo>∈</mo><msup><mrow><mo>{</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>}</mo></mrow><mi>n</mi></msup></mrow></munder><mi>g</mi><mo>(</mo><mi mathvariant=\"bold\">b</mi><mo>)</mo></math>",
        "body": [
          "bはn個のビットからなる組．",
          "The vector b consists of n bits."
        ]
      },
      {
        "title": [
          "一変数の多項式で確認",
          "Check a univariate polynomial"
        ],
        "body": [
          "和の一致を確かめ，ランダムな点r₁での評価へ進む．",
          "Check the sum, then evaluate at a random point r₁."
        ],
        "formula": "p₁(0) + p₁(1) = T"
      },
      {
        "title": [
          "変数を一つずつ確定",
          "Fix one variable per round"
        ],
        "body": [
          "残る和について同じ検査を繰り返す",
          "Repeat the check for the remaining sum"
        ]
      },
      {
        "title": [
          "最後の評価を確認",
          "Check the final evaluation"
        ],
        "body": [
          "この値を独立に計算するか，適切な検証手段で確認する．",
          "Compute this value independently or check it with an appropriate mechanism."
        ],
        "formula": "g(r₁, …, rₙ)"
      }
    ]
  },
  "15-4": {
    "section": "4.3",
    "type": "compare",
    "title": [
      "Ethereum：L2の証明とL1の実行証明を分ける",
      "Ethereum: distinguish L2 proofs from L1 execution proofs"
    ],
    "note": [
      "本文の2026年12月4日時点の整理を比較．EIP-8025のDraft提案では証明は任意の補助チェックで，再実行を継続する．メインネットでの有効化を示すものではない．",
      "Visual summary of the lecture’s December 4, 2026 snapshot. The Draft EIP-8025 proposal uses proofs as optional supplementary checks while re-execution continues. This does not indicate mainnet activation."
    ],
    "nodes": [
      {
        "title": [
          "L2のZKロールアップ",
          "L2 ZK rollup"
        ],
        "body": [
          "L2の計算 → 実行の正当性の証明 → Ethereum L1で検証",
          "L2 computation → validity proof → verification on Ethereum L1"
        ]
      },
      {
        "title": [
          "L1の実行証明",
          "L1 execution proof"
        ],
        "body": [
          "Ethereum本体のブロック実行が対象．EIP-8025は任意の証明の配布・検証を提案．",
          "Targets Ethereum block execution itself. EIP-8025 proposes distribution and verification of optional proofs."
        ]
      }
    ],
    "bottom": [
      "「zk」という名称だけで，取引内容が秘匿されるとは限らない",
      "The “zk” name alone does not imply transaction privacy"
    ]
  }
};
