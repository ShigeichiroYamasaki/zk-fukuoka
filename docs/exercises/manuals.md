---
outline: [2, 3]
---

# 基本操作マニュアル集

更新日：2026年12月3日

幕III（第11〜15回）の演習を進めるための操作案内です．第11回で証明の生成・検証を一巡し，第12回でセットアップの違い，第13回で実行トレース，第14回で方式の比較，第15回で発展的な構成を確認します．

[演習トップ](./) · [実装・ツール一覧](./tools) · [前提知識・補助教材](../learn/foundations)

[Circomの操作マニュアル](./manuals/circom) · [snarkjsの操作マニュアル](./manuals/snarkjs) · [Foundry／Anvilの操作マニュアル](./manuals/foundry) · [SageMathの操作マニュアル](./manuals/sagemath)

公式資料の参照確認日：2026年11月20日．以下は公式手順への日本語の読み順・演習案内です．コマンドの詳細は利用する版の公式マニュアルで確認してください．参照先の確認は，その版を使ったローカル実行確認を意味しません．Rubyの版は[ADR-0006](../adr/0006-ruby-version)に従い，4.0系（4.0.x）を使います．

[応用編：ERC-20送金用ZK rollupを作る](../rollup/) — 6段階の開発教材と実行用モデル．

[応用編：入力を隠したAI推論 ZKML](../zkml/) — [実行用コードと操作マニュアル](../zkml/02-proof)．

[応用編：JPKIワレットによる投げ銭](../tipping/) と [ZK属性証明による個人情報の最小化](../data-minimization/) は，現状は設計・脅威分析の演習です．実動するJPKI連携，資格発行，匿名クレデンシャル，ZK属性証明の配布コードはありません．

## Dockerで実行環境を揃える {#docker}

リポジトリの[`compose.yaml`](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/compose.yaml)は，Ruby 4.0系，Node.js 24，および任意のFoundry／Anvil環境を別々のコンテナとして起動します．教材と生成物はローカルの作業ディレクトリに保存され，AnvilのポートはこのPC内からのみ接続できます．Docker DesktopまたはDocker EngineとCompose v2が必要です．

リポジトリのルートで次を実行します．macOS／LinuxではUIDとGIDを合わせ，コンテナが作成したファイルをホスト側でも編集できるようにします．Windowsではこの2行を省略してください．

```sh
export LOCAL_UID="$(id -u)" LOCAL_GID="$(id -g)"
docker compose pull ruby node
docker compose run --rm ruby ruby docs/public/examples/rollup/ledger_model.rb --test
docker compose run --rm node npm --prefix docs/public/examples/zkml install
docker compose run --rm node npm --prefix docs/public/examples/zkml run demo
```

ZKMLの`node_modules`は名前付きDocker volumeに置かれます．Circomの単独コマンドはNode.jsコンテナ内で`npx --yes circom2@0.2.22 --version`のように実行できます．Foundry／Anvilを使う場合は，別のターミナルで`docker compose --profile evm run --rm --service-ports foundry`を起動します．ローカルRPCは`http://127.0.0.1:8545`です．Forgeコマンドは，たとえば`docker compose --profile evm run --rm --entrypoint forge foundry --version`で確認できます．実際のコントラクト課題は各応用編の手順に従ってください．

終了時はAnvilを起動したターミナルで`Ctrl+C`を押します．Rubyは`4.0`タグで4.0系のパッチ更新に追随し，Node.jsはメジャー／マイナー版のタグを使います．Foundryは`v1.8.5`に固定しています．実験を再現可能にする場合は`docker compose images`の結果と`docker compose config`を記録し，必要なら利用したイメージをダイジェストで固定してください．ここでのAnvilはローカル学習用であり，テストネットや本番環境へ接続する設定は含みません．

### Rubyの実装例をまとめてテストする {#ruby-tests}

[`test/ruby/test_examples.rb`](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/test/ruby/test_examples.rb)は，配布しているRubyの計算例・台帳モデル・学習コードとSTARK概算モデルを，標準ライブラリのMinitestで確認します．Rubyをローカルに用意している場合はリポジトリのルートで次を実行します．Dockerを使う場合は後者を実行してください．

```sh
ruby test/ruby/test_examples.rb
docker compose run --rm ruby ruby test/ruby/test_examples.rb
```

このテストはコードの振る舞いを確認するもので，ゼロ知識性や暗号学的安全性を証明するものではありません．

## 応用編で使うツールを選ぶ {#applied}

応用編ごとに，配布済みコードと，受講者が実装する課題を分けて確認します．**すべてのツールを導入する必要はありません**．実データ・実資産・実際のJPKIを使わず，架空データとローカル環境から始めます．

| 応用編 | 現在の教材で実行できる範囲 | 主なツール | 未実装・注意点 |
| --- | --- | --- | --- |
| [ERC-20 ZK rollup](../rollup/) | Ruby残高台帳モデル，送金算術のCircom入門回路 | Ruby 4.0.x，Circom／circomlib／snarkjs，Solidity／Foundry（Forge・Anvil），OpenZeppelin Contracts | オフチェーン参照モデルはRuby 4.0.xを基本にする．署名・Merkle木・バッチ証明・L1コントラクトを結んだ完成E2Eは受講者の実装課題．独立復元用TypeScriptのRPCクライアントは未指定 |
| [入力を隠した推論 ZKML](../zkml/) | Ruby配布コードで小さな整数分類器を学習し，Circom／snarkjsで証明・検証・改ざん拒否を実行 | Ruby 4.0.x，Node.js LTS／npm，`circom2` 0.2.22（Circom 2.2.2），`snarkjs` 0.7.5 | オフチェーンの学習例はRuby 4.0.xを基本にする．証明ツールの版は配布`package.json`に固定．EZKL／ONNXは参考情報のみで，配布コードでは未使用 |
| [JPKIワレットの投げ銭](../tipping/) | データフロー，公開範囲，脅威・制度上の前提を設計する | 架空データ，表計算またはMarkdown，脅威分析表．将来の試作候補はCircom／snarkjsとFoundry／Anvil | 実装コード・資格形式・署名方式・失効方式は未提供／未決定．本物のJPKI，個人番号，実資産は使わない |
| [個人情報の最小化](../data-minimization/) | 架空利用者データで，従来方式と最小化方式の保存項目・漏えい時の露出を比較 | 表計算ソフトまたはRuby 4.0.x標準ライブラリ（`csv`） | Ruby 4.0.xを補助プログラムの基本言語にする．ZK属性証明の回路・資格署名形式・発行／失効基盤は未提供／未決定．この課題自体は設計演習 |

### Rollup：参照モデルからローカルL1まで {#rollup-tools}

1. [台帳モデル](../rollup/01-ledger#run)の`ledger_model.rb`を保存し，`ruby ledger_model.rb`と`ruby ledger_model.rb --test`を実行します．まず残高保存則と異常系テストを確認します．外部gemは不要です．
2. [送金回路](../rollup/03-circuit#core)の`transfer_core.circom`でCircomコンパイル，ウィットネス生成，R1CS検査を行います．署名やMerkleパスはこの入門回路には含まれません．[Circom公式導入手順](https://docs.circom.io/getting-started/installation/)と[Circomlibの回路](https://github.com/iden3/circomlib)を参照し，Node／npmとCircomの版を記録します．
3. L1側は[Foundry／Anvilの日本語操作マニュアル](./manuals/foundry)に従い，`forge build`でコンパイル，`forge test`で状態遷移を確認します．接続試験はAnvilのローカルチェーンだけで行います．[OpenZeppelin ERC-20／SafeERC20 API](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20)も参照します．テストネットへの送信は基本演習に不要です．
4. 運営者停止後の独立復元では[第6段階](../rollup/06-availability)の`operator/replay.ts`を実装します．教材はTypeScript実行環境とEthereum JSON-RPCクライアントを指定していないため，チームで選んでバージョンを固定し，RPCクライアントを使う範囲を記録してください．

### ZKML：配布コードを再現する {#zkml-tools}

1. [証明を動かすページ](../zkml/02-proof)から`train.rb`，`classifier.circom`，`package.json`，`run.cjs`を同じ新規フォルダへ保存します．
2. RubyとNode.js LTS／npmを用意し，`ruby train.rb`，`npm install`，`npm run demo`の順で実行します．`package.json`の指定版を使い，生成された`package-lock.json`も記録します．
3. 正常な証明の検証と，公開分類結果を変更した場合の拒否を確認します．検証者だけに渡す手順は[単独検証の案内](../zkml/02-proof#検証者に渡すもの)を使います．
4. より大きなニューラルネットワークを検討するときは，量子化後の出力差と，候補の証明ツールが対応する演算を確認します．[EZKL](https://docs.ezkl.xyz/)はONNXモデルを用いる参考例で，このCircom演習では使いません．[開発元の告知](https://github.com/zkonduit/ezkl/commit/cc270a38b72ad435f0fb18551da6ea1b07fbd772)（2026年12月7日）では，公開版を非推奨とし，安全性が重要な用途には使わないよう案内しています．

### 投げ銭・個人情報最小化：設計演習と試作の境界 {#privacy-tools}

- 投げ銭では[設計ページ](../tipping/)の段階に従い，架空の本人確認結果と資格だけを用いて，発行者・利用者端末・検証者・決済事業者が保持する情報を表にします．現在，実際のJPKI連携や匿名資格発行を実行するコードはありません．
- 将来ローカル試作を加える場合は，偽の発行者鍵・架空資格・ローカルAnvil上のテストトークンに限定します．資格署名・失効・nullifierをどう構成するか決めてから，Circom／snarkjsで証明回路を実装します．ライブラリを入れるだけでは資格の正当性やプライバシーは実現しません．
- 個人情報最小化では[設計演習](../data-minimization/#演習-漏えい時に見えるデータを比較する)に沿い，架空10件のデータで保存項目を比較します．表計算ソフトを使うか，Ruby標準ライブラリの`csv`でCSVを扱います．実在の氏名・生年月日・本人確認書類は入力しません．
- 資格署名方式や失効確認を含む実装に進む場合は，現行のページに確定済みツールとして追加せず，方式・版・脅威モデルを先に設計記録へ明記します．


## 幕IIIの演習ルート {#route}

| 授業 | 演習で行うこと | このページの操作案内 | 完了の目安 |
| --- | --- | --- | --- |
| [第11回・Groth16](../learn/session-11) | 回路から証明を作り，検証する | [Groth16](#groth16) | 回路・ウィットネス・鍵・証明を区別できる |
| [第12回・PLONK](../learn/session-12) | 同じ計算を別の方式で証明する | [PLONK](#plonk) | 汎用SRSと回路ごとの前処理を区別できる |
| [第13回・STARK](../learn/session-13) | 実行トレースと制約を追う | [STARK](#stark) | 遷移制約・境界制約と検証結果を対応づけられる |
| [第14回・統合](../learn/session-14) | 条件を揃えて記録・比較する | [比較と考察](#comparison) | 実測値と理論的性質を分けて説明できる |
| [第15回・発展](../learn/session-15) | 再帰・フォールディング・sumcheckの役割を調べる | [発展演習](#advanced) | 何を集約し，どの負担を減らすか説明できる |

本サイトの演習用計算コードと応用編で自作するオフチェーンの台帳・学習・集計モデルはRuby 4.0系（4.0.x）を基本にします．ローカルでは利用時点の最新安定パッチ版を使ってください．証明回路にはCircom，L1コントラクトにはSolidity，証明ツールにはNode.jsが必要なため，これらは目的に応じて併用します．第13回ではRubyで有限体・多項式・Merkle木・FRIのコードを読み，必要ならAnatomy of a STARK（Python），Winterfell（Rust），Miden VMを外部実装の参考として読み進めます．すべて導入する必要はありません．

## 共通の準備と回路の作成 {#circuits}

### 作業環境を揃える

演習用フォルダを作り，選んだ実装のリリースまたはコミット，言語・コンパイラの版を記録します．コード例とAPIマニュアルは同じ版を使います．入力は公開してよい小さなサンプルから始めます．

| 使う環境 | 導入・操作マニュアル | 最初に確認すること |
| --- | --- | --- |
| Circom＋snarkjs | [Circomの操作マニュアル](./manuals/circom) → [snarkjsの操作マニュアル](./manuals/snarkjs) | Node.js，Circom，snarkjsが起動し，ヘルプを参照できる |
| Goの実装 | [gnark導入](https://docs.gnark.consensys.com/how-to/get_started) | 例と依存モジュールの版が一致する |
| Rustの実装 | [Rust導入（日本語）](https://doc.rust-jp.rs/book-ja/ch01-01-installation.html)と選んだ実装のREADME | Rust/Cargoの版，必要な機能フラグを記録する |
| Rubyの実装 | [Rubyのインストール](https://www.ruby-lang.org/ja/documentation/installation/)，[20分ではじめるRuby](https://www.ruby-lang.org/ja/documentation/quickstart/)，[リファレンスマニュアル](https://docs.ruby-lang.org/ja/)，[ADR-0006](../adr/0006-ruby-version) | Ruby 4.0系の最新安定パッチ版を使う．応用編の配布Rubyコードは標準ライブラリで動く |
| 任意の外部Python教材 | [Anatomy of a STARKのコード](https://github.com/aszepieniec/stark-anatomy/tree/master/code) | 外部教材の言語選択です．サイト内のRuby演習を置き換えるものではありません |

### Circomで共通の入力を用意する

| 順番 | 操作と公式手順 | 確認する生成物 |
| --- | --- | --- |
| 1 | [日本語手順：回路を書く](./manuals/circom#write-circuit) | `.circom`．何を公開し，何をウィットネスとして扱うか |
| 2 | [日本語手順：回路をコンパイルする](./manuals/circom#compile-circuit) | `.r1cs`，ウィットネス計算用のWasmなど |
| 3 | [日本語手順：ウィットネスを計算する](./manuals/circom#compute-witness) | 入力JSONと`.wtns`．制約を満たす割当であること |

各手順の英語原文は[Circom公式ガイド](https://docs.circom.io/getting-started/writing-circuits/)，[コンパイル](https://docs.circom.io/getting-started/compiling-circuits/)，[ウィットネス計算](https://docs.circom.io/getting-started/computing-the-witness/)です．証明生成・検証は[snarkjsの日本語手順](./manuals/snarkjs)へ進みます．

## 証明を生成・検証する {#proofs}

以下の第11〜13回の手順から，使用する方式を選びます．**証明・公開入力・検証鍵（または検証用パラメータ）の組**を保存し，正常な検証と，公開入力を変えた場合の検証を分けて記録してください．

### 第11回：Groth16 {#groth16}

主ルートはCircom＋snarkjsです．[実装例の一覧](./#groth16)からZoKrates・gnark・bellmanを選ぶ場合も，同じ確認項目を使えます．

| 順番 | 操作 | 公式マニュアル | 確認すること |
| --- | --- | --- | --- |
| 1 | 共通の回路とウィットネスを用意する | [共通準備](#circuits) | 公開入力とウィットネスの役割 |
| 2 | Powers of Tauを確認し，Groth16の回路固有のセットアップを進める | [snarkjsの日本語手順](./manuals/snarkjs#groth16) · [公式README](https://github.com/iden3/snarkjs#readme) | `.ptau`と回路に対応する`.zkey`の違い．貢献・検証の記録 |
| 3 | 検証鍵を出力し，証明を生成する | [snarkjsの日本語手順](./manuals/snarkjs#groth16) | 検証鍵，証明JSON，公開入力JSON |
| 4 | 検証し，公開入力のコピーを変更して再検証する | [snarkjsの日本語手順](./manuals/snarkjs#verify-as-verifier) · [公式README](https://github.com/iden3/snarkjs#readme) | 元の組は受理し，改ざんした公開入力は拒否されること |

**完了後の確認**：制約を変更したら，どの生成物を作り直す必要があるでしょうか．回路固有のセットアップを第11回と結びつけて説明します．ローカルで作るセットアップは学習用として扱います．

### 第12回：PLONK {#plonk}

第11回と同じ回路・入力を使い，snarkjsの**PLONK用**の手順を選びます．出力先をGroth16と分けて，鍵や証明の取り違えを防ぎます．

| 順番 | 操作 | 公式マニュアル | 確認すること |
| --- | --- | --- | --- |
| 1 | 回路の規模・曲線などに適合するPowers of Tauを用意する | [snarkjsの日本語手順](./manuals/snarkjs#powers-of-tau) · [公式README](https://github.com/iden3/snarkjs#readme) | 第11回のSRSを再利用できる条件 |
| 2 | `plonk setup`で回路に対応する鍵を生成する | [snarkjsの日本語手順](./manuals/snarkjs#plonk) | 汎用SRSがあっても回路ごとの前処理は残る |
| 3 | 検証鍵を出力し，証明生成・検証を行う | [snarkjsの日本語手順](./manuals/snarkjs#plonk) | 各節でPLONKのコマンドを使う |
| 4 | 公開入力を変更して再検証し，回路変更後の鍵も作り直す | 同じ公式手順で再実行 | 不正な公開入力の拒否と，SRS再利用・回路前処理の違い |

Groth16用の第2段階の貢献手順をPLONKへそのまま当てはめないようにします．[gnark・Dusk PLONKの操作案内](./#plonk)は，GoやRustで実装を読む場合の選択肢です．CircomのR1CSを入力する経路と，PLONKishなゲート・コピー制約を直接記述する経路も区別しましょう．

演習ログには，チャレンジの有限体への変換方法，検査ごとの誤受理確率と全体上界，公開値・ウィットネスの範囲制約も記録します．単純な剰余変換の偏りを避けているかは方式の仕様で確認し，失敗テストだけで健全性が証明されたとは扱いません．整数を表す回路では，法による桁あふれを防ぐ範囲制約も確認します．

### 第13回：STARK {#stark}

まずサイト内のRuby計算例を実行します．その後，必要に応じて目的に合う外部実装を一つ選び，公式の小さい例から始めます．

| 学び方 | 実装と操作マニュアル | 追いかける箇所 |
| --- | --- | --- |
| RubyでFRIの仕組みを追う | [第13回演習のコードと手順](./session-13#ruby-fri) | 有限体，多項式，Merkle認証，FRIのコミット・問い合わせ・検証．AIRに結び付いた完全なSTARKではない |
| 外部Python実装を読む（任意） | [Anatomy of a STARK](https://aszepieniec.github.io/stark-anatomy/)，[Part 5](https://aszepieniec.github.io/stark-anatomy/rescue-prime)，[コードとテスト](https://github.com/aszepieniec/stark-anatomy/tree/master/code) | Rescue-Primeの計算，トレース，制約，証明生成・検証を含む別実装．外部教材はPython |
| RustでAIRを書く | [Winterfellの利用手順](https://github.com/meta/winterfell#usage)，[実装例](https://github.com/meta/winterfell/tree/main/examples)，[API](https://docs.rs/winterfell/latest/winterfell/) | トレースの作成，遷移制約，境界の指定，証明・検証 |
| VMで実行を証明する | [Miden VMのCLIと例](https://github.com/0xMiden/miden-vm/blob/next/miden-vm/README.md) | 命令列，入力，実行結果，実行証明．`next`の手順と利用リリースの差を確認する |

1. 公式の例を実行し，正常な証明の検証結果を保存する．
2. 公開入力・出力と，トレース・制約を対応づける．VMでは，利用者のプログラムとVM内部のAIRを分けて読む．
3. 証明を固定し，公開出力など検証対象のコピーを変更する．検証が拒否することを確認する．
4. 同じ実装・安全性設定のままトレース長を変え，証明サイズと処理時間を記録する．

**完了後の確認**：Merkle木によるデータの固定，FRIによる近接性検査，AIRの制約は，それぞれ何を確認するためのものでしょうか．透明性とゼロ知識性も分けて説明します．WinterfellのREADMEは完全ゼロ知識性を提供していないと明記しているため，実装の保証範囲を第13回の理論と照合してください．

## 第14回：結果を比較して考察する {#comparison}

[第14回](../learn/session-14)の比較表に，自分の実験結果を対応づけます．同じ計算を実装できない場合は，数値を優劣の根拠として並べず，構成と生成物の違いを比較します．

| 記録項目 | 記録する内容 |
| --- | --- |
| 実行条件 | 実装・コミット，OS・CPU・メモリ，言語の版，ビルド設定 |
| 計算と入力 | 回路またはプログラム，公開入力の数，制約数またはトレース長 |
| 安全性の設定 | 曲線・体・暗号学的ハッシュ関数，SRSの由来，FRIの設定など |
| 正常系・変更時 | 受理／拒否，変更した公開入力，実行ログ |
| 証明サイズ | バイト数と保存形式．JSONとバイナリの違いも明記 |
| 処理時間 | セットアップ，ウィットネス／トレース生成，証明生成，検証を別々に計測．反復回数と集計方法を記録 |
| 理論との対応 | 完全性・健全性・ゼロ知識性，必要な仮定，セットアップの違い |

一度の成功・失敗テストは，完全性や健全性の数学的証明ではありません．ゼロ知識性も「画面に秘密が表示されなかった」だけでは判断できません．観測した動作と，論文・実装文書が保証する性質を分けてまとめましょう．

## 第15回：発展演習へ進む {#advanced}

以下は基本演習を終えた後の選択課題です．

| テーマ | 操作・読み方 | 成果としてまとめること |
| --- | --- | --- |
| 再帰・フォールディング | [Nova公式のTests and examples](https://github.com/microsoft/Nova#tests-and-examples)から，選んだ版の`minroot`例を実行し，ステップ数を変える | 状態の引き継ぎ，フォールディング，最終的な証明・検証を区別する．圧縮を含む場合はそのコストも分ける |
| Sumcheck・GKR | [第15回の説明](../learn/session-15)と[Thalerの教科書](https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.html)を読み，二変数の小さな多項式の総和を手計算またはRubyで確認する | 全点で直接計算する方法と，変数を一つずつ減らす検証の流れを対応づける．完成した証明実装とは区別する |
| Ethereumへの応用 | [第15回の研究地図](../learn/session-15)にあるzkEVM・EIP-8025の一次資料を読む | 何の実行を誰が検証するか，必要な性能指標，提案の状態と参照日を整理する |

## 結果を保存し，共有する {#git}

作業フォルダのREADMEに，選んだ例のURL・版，実行コマンド，公開サンプル入力，結果と考察を残します．方式ごとにフォルダを分け，使用した鍵・証明・公開入力が対応するようにファイル名を付けます．大きな生成物やウィットネスはGitの記録対象から外し，再生成手順を残す方法も使えます．

- [Pro Git 日本語版](https://git-scm.com/book/ja/v2)：`status`・`diff`で変更を確認し，`commit`で記録する．
- [ZK Fukuoka 文書の編集・更新ガイド](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/CONTRIBUTING.md)：教材のローカル編集とプレビュー．

## 数学の操作を復習する {#math}

有限体・多項式・行列の計算は，[SageMathの日本語操作マニュアル](./manuals/sagemath)に沿ってSageMathCellで試せます．法7の逆元の結果を[有限体のチュートリアル](../learn/finite-fields-tutorial)の手計算と比べてください．

[SageMath公式チュートリアル](https://doc.sagemath.org/html/en/tutorial/) · [導入ガイド](https://doc.sagemath.org/html/en/installation/) · [日本語の前提知識・補助教材](../learn/foundations)
