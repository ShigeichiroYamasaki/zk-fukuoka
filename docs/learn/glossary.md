# 専門用語集

**著者名：山崎重一郎**<br>
作成日付：2026年12月15日<br>
最終更新日付：2026年12月16日

[各回の授業](./sessions) · [トピック別](./topics) · [シラバス](./)

このページは，第1回から第4回までの授業で使う専門用語を探すための一覧である．用語の定義を短く示し，詳しい説明は初出の授業または関連教材へ案内する．授業本文では，英語表記は授業全体で最初に説明する箇所だけに記す．同じ英語表記を各回で繰り返さない．

## 第1回：証明と計算量理論

| English | 用語 | 簡潔な説明 | 初出 |
| --- | --- | --- | --- |
| proposition | 命題 | 真または偽と評価できる論理的な内容である． | [第1回](./session-01) |
| language | 言語 | 判定問題で答えが yes となる入力を集めた文字列の集合である． | [第1回](./session-01) |
| witness | ウィットネス | 命題が成り立つことを検査するための補助情報である． | [第1回](./session-01) |
| verifier | 検証者 | 入力や対話記録を調べ，受理または拒否を決める手続きである． | [第1回](./session-01) |
| polynomial-time many-one reduction | 多項式時間 many-one 還元 | 一つの問題の入力を多項式時間で別の問題の入力へ変換し，答えを保つ方法である． | [第1回](./session-01) |
| P | P | 決定的な多項式時間で判定できる問題のクラスである． | [第1回](./session-01) |
| NP | NP | 答えが yes となる入力に対する多項式長のウィットネスを，多項式時間で検査できる問題のクラスである． | [第1回](./session-01) |
| NP-complete | NP完全 | NPに属し，NPのすべての問題から多項式時間で還元できる問題である． | [第1回](./session-01) |
| PSPACE | PSPACE | 多項式量の作業領域を使って判定できる問題のクラスである． | [第1回](./session-01) |
| interactive proof system | 対話型証明系 | 証明者と検証者が複数回メッセージを交換し，検証者が命題の真偽を判定する手続きである． | [第1回](./session-01) |
| completeness | 完全性 | 真の命題について，正直な証明者との対話で検証者が受理する性質である． | [第1回](./session-01) |
| soundness | 健全性 | 偽の命題について，不正な証明者が検証者に受理させる確率を抑える性質である． | [第1回](./session-01) |
| zero-knowledge | ゼロ知識性 | 命題の正しさを確かめる対話から，ウィットネスに関する余分な情報が得られない性質である． | [第1回](./session-01) |
| proof / argument | 証明／アーギュメント | 証明は無制限の証明者に対する保証を指し，アーギュメントは計算能力が限られた証明者に対する計算量的な保証を指す． | [第1回](./session-01) |
| Arthur–Merlin game | Arthur–Merlinゲーム | ランダムな質問と応答を使う対話型検証モデルである． | [第1回](./session-01) |
| IP = PSPACE | IP = PSPACE | 対話型証明で判定できる問題のクラスIPが，多項式空間で判定できる問題のクラスPSPACEと等しいという定理である． | [第1回](./session-01) |
| graph isomorphism | グラフ同型性 | 頂点の対応によって辺と非辺を保つ二つのグラフの関係である． | [第1回](./session-01) |

## 第2回：ゼロ知識性とウィットネス

| English | 用語 | 簡潔な説明 | 初出 |
| --- | --- | --- | --- |
| relation | 関係 | どの公開入力とウィットネスの組が条件を満たすかを定めるものである． | [第2回](./session-02) |
| simulator paradigm | シミュレータパラダイム | 実際の対話記録と，ウィットネスなしで作った記録を比較してゼロ知識性を定義する考え方である． | [第2回](./session-02) |
| view | ビュー | 検証者が対話で得る乱数やメッセージなど，観測記録の全体である． | [第2回](./session-02) |
| distinguisher | 識別器 | 観測記録を入力として受け取り，その出所などを判定するアルゴリズムである． | [第2回](./session-02) |
| perfect / statistical / computational zero-knowledge | 完全／統計的／計算量的ゼロ知識 | 実際の記録と模擬記録が完全一致するか，統計的に近いか，効率的な識別器に見分けられないかによる分類である． | [第2回](./session-02) |
| honest verifier | 正直な検証者 | プロトコルで指定された乱数選択や検証手順に従う検証者である． | [第2回](./session-02) |
| knowledge soundness | 知識の健全性 | 十分な確率で受理させる証明者から，有効なウィットネスを抽出できることを求める性質である． | [第2回](./session-02) |
| extractor | 抽出器 | 安全性の定義や証明で使い，証明者の実行から有効なウィットネスを出力する仮想的なアルゴリズムである． | [第2回](./session-02) |
| knowledge error | 知識誤差 | 証明者がウィットネスなしでも受理させうる確率の基準である． | [第2回](./session-02) |
| Schnorr identification protocol | Schnorr識別プロトコル | 離散対数関係を使い，秘密の指数を明かさずに公開値との関係を確かめる対話方式である． | [第2回](./session-02) |
| special soundness | 特殊健全性 | 同じコミットメントに対する異なるチャレンジへの受理応答からウィットネスを計算できる性質である． | [第2回](./session-02) |
| Σ-protocol | Σプロトコル | コミットメント，チャレンジ，応答の三段階を持つ対話型証明の形式である． | [第2回](./session-02) |
| Fiat–Shamir transform | Fiat–Shamir変換 | 検証者との対話を省くため，チャレンジを先行メッセージなどから暗号学的ハッシュ関数で導く変換である． | [第2回](./session-02) |
| succinctness | 簡潔性 | 元の計算に比べて，証明の長さや検証のコストを小さくする性質である． | [第2回](./session-02) |
| computational cost | コスト | 計算量や処理量など，計算資源の消費を表す．金銭的な支出とは区別する． | [第2回](./session-02) |
| arithmetization | 算術化 | 計算を回路や多項式制約など，代数的に検査できる表現へ変換する方法である． | [第2回](./session-02) |
| R1CS (Rank-1 Constraint System) / QAP (Quadratic Arithmetic Program) / AIR (Algebraic Intermediate Representation) | R1CS／QAP／AIR | 計算の制約や実行トレースを表す算術化の代表的な形式である． | [第2回](./session-02) |

## 第3回：計算を表す多項式と確率的検査

| English | 用語 | 簡潔な説明 | 初出 |
| --- | --- | --- | --- |
| finite field | 有限体 | 元が有限個で，加減乗除を厳密に行える体である． | [第3回](./session-03) |
| polynomial ring | 多項式環 | 指定した係数の体を使って作る多項式全体の代数構造である． | [第3回](./session-03) |
| arithmetic circuit | 算術回路 | 加算・乗算などの演算ゲートをつないで計算を表したものである． | [第3回](./session-03) |
| execution trace | 実行トレース | 計算中の状態や値をステップ順に記録した表である． | [第3回](./session-03) |
| evaluation table | 評価表 | 選んだ入力点と，その点で多項式を評価した値を並べた表である． | [第3回](./session-03) |
| arithmetic constraint | 算術制約 | ゲートや計算ステップの入力と出力の関係を表す多項式等式である． | [第3回](./session-03) |
| assignment / residual | 候補割当／残差 | ワイヤに値を割り当てた組と，その値を制約式に代入した結果である． | [第3回](./session-03) |
| Lagrange interpolation | Lagrange補間 | 指定した相異なる点と値を通る多項式を構成する方法である． | [第3回](./session-03) |
| Lagrange basis polynomial | Lagrange基底多項式 | 指定点の一つで1，ほかの指定点で0となる補間用の多項式である． | [第3回](./session-03) |
| Vandermonde matrix | ヴァンデルモンド行列 | 多項式係数から指定点での評価値を得る線形写像を表す行列である． | [第3回](./session-03) |
| vanishing polynomial | 消失多項式 | 指定したすべての点を根に持つ多項式である． | [第3回](./session-03) |
| factor theorem | 因数定理 | 多項式が点 $a$ で0になることと，$X-a$ で整除されることが同値だと述べる定理である． | [第3回](./session-03) |
| residual polynomial | 残差多項式 | 各算術制約の残差を，対応する制約点での値として表す多項式である． | [第3回](./session-03) |
| Hadamard product | アダマール積 | 二つのベクトルの同じ位置の成分どうしを掛ける演算である． | [第3回](./session-03) |
| Reed–Solomon code | Reed–Solomon符号 | 次数を制限した多項式の評価列を符号語とする誤り訂正符号である． | [第3回](./session-03) |
| symbol / length / dimension / alphabet | シンボル／長さ／次元／アルファベット | 符号語の一要素，符号語の要素数，多項式自由度，使用する記号集合を表す用語である． | [第3回](./session-03) |
| multiplicative subgroup | 乗法部分群 | 体の0以外の元の乗法で閉じ，単位元と各元の逆元を含む部分集合である． | [第3回](./session-03) |
| IOP (Interactive Oracle Proof) | IOP（対話型オラクル証明） | 対話を行いながら，証明者が提示する大きな表の一部だけを問い合わせる証明枠組みである． | [第3回](./session-03) |
| FRI (Fast Reed–Solomon IOP of Proximity) | FRI | 評価表が低次数多項式の評価表に近いかを調べる対話型近接性検査である． | [第3回](./session-03) |
| proximity testing | 近接性検査 | 対象がある性質を満たす対象集合から，どの程度離れているかも調べる検査である． | [第3回](./session-03) |
| low-degree testing | 低次数検定 | 提出された評価表が，次数上限を満たす多項式の評価表に一致するか，または近いかを調べる検査である． | [第3回](./session-03) |
| Hamming distance / relative Hamming distance | ハミング距離／相対ハミング距離 | 異なる位置の数，または全位置に占める異なる位置の割合である． | [第3回](./session-03) |
| Schwartz–Zippel lemma | Schwartz–Zippel補題 | 0でない多項式がランダムな点で0になる確率を次数と標本集合の大きさで上から抑える補題である． | [第3回](./session-03) |
| polynomial identity testing (PIT) | 多項式恒等性検査 | 多項式が恒等的に0かどうかを，評価などで判定する問題である． | [第3回](./session-03) |

## 第4回：算術化の技法と計算量理論

| English | 用語 | 簡潔な説明 | 初出 |
| --- | --- | --- | --- |
| constraint satisfaction problem (CSP) | 制約充足問題 | 複数の条件を同時に満たす値の割当が存在するかを問う問題である． | [第4回](./session-04) |
| constraint system / constraint relation | 制約系／制約関係 | 計算条件を集めたものと，公開入力に対してどの割当が条件を満たすかを定める関係である． | [第4回](./session-04) |
| program semantics | プログラム意味論 | プログラムがどの入力にどの結果を対応させ，どの実行を正しいとするかを数学的に定める枠組みである． | [第4回](./session-04) |
| denotational semantics | 表示的意味論 | プログラムの意味を，入力と出力の関数など数学的対象で定める方法である． | [第4回](./session-04) |
| operational semantics | 操作的意味論 | プログラムの実行を状態間の一ステップ遷移として定める方法である． | [第4回](./session-04) |
| Cook–Levin theorem | Cook–Levin定理 | 任意のNP問題をブール充足可能性問題へ多項式時間で変換できることを支えるNP完全性の定理である． | [第4回](./session-04) |
| Boolean circuit / CircuitSAT | ブール回路／CircuitSAT | 論理ゲートの有向グラフと，出力を1にする入力が存在するかを問う問題である． | [第4回](./session-04) |
| computation tableau | 計算履歴 | 計算機の各時刻の構成を並べ，計算過程を表す記録である． | [第4回](./session-04) |
| evaluation point / degree bound | 評価点／次数上限 | 多項式を評価する入力点と，多項式の次数に許される上限である． | [第4回](./session-04) |
| circuit family / uniformity | 回路族／一様性 | 入力長ごとの回路の列と，その回路を規則的に生成できる性質である． | [第4回](./session-04) |
| NC | NC | 多項式サイズで対数多項式の深さを持つ一様回路で解ける問題のクラスであり，並列計算との関係が深い． | [第4回](./session-04) |
| P/poly | P/poly | 多項式サイズの回路族で判定できる問題のクラスであり，回路を効率よく生成できることは要求しない． | [第4回](./session-04) |
| transition / boundary constraint | 遷移制約／境界制約 | AIRで，連続する状態間の関係と，初期・最終など指定位置の値を定める制約である． | [第4回](./session-04) |
| cryptographic commitment | 暗号学的コミットメント | データを先に固定し，後から指定部分を同じデータのものとして開示できる暗号学的な仕組みである． | [第4回](./session-04) |
| Merkle tree | Merkle木 | データを暗号学的ハッシュ関数で木状にまとめ，ルート値と認証パスで部分データを検証する構造である． | [第4回](./session-04) |
| Merkle authentication path | Merkle認証パス | ある値からMerkleルートまでのハッシュを示し，その値が固定されたデータに含まれることを検証する情報である． | [第4回](./session-04) |
| fixed-point semantics | 不動点意味論 | ループなどを，状態変換の不動点として定める意味論である． | [第4回](./session-04) |
| zkEVM | zkEVM | EVM互換の実行や状態遷移をゼロ知識証明で検証する仮想マシン／アーキテクチャの総称である． | [第4回](./session-04) |

### 関連ページ

- [第4回を読むための用語ガイド](./terms/)
- [言語と計算理論](./computation-theory)
- [プログラムの意味：算術化を読むための前提](./program-semantics)
- [有限体と多項式：ZKを学ぶための最小チュートリアル](./finite-fields-tutorial)
- [各回の授業](./sessions)
