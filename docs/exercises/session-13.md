# 第13回の演習：STARKの透明性と実行トレース

更新日：2026年12月21日

[第13回：STARK](../learn/session-13) · [演習トップ](./)

STARKのトレース制約と，透明性・証明サイズの設計上の交換条件を確認する．演習で動かす計算例は，Ruby 4.0系（4.0.x）向けに用意したサイト内のコードを基本にする．

## 演習1：AIRのトレースを作る

$\mathbb F_{17}$ で $s_0=3$，$s_{i+1}=s_i^2$ として3回遷移する．公開された最終値が16なら，トレースと境界制約を書け．

::: details 解答例
トレースは $(3,9,13,16)$．境界制約は $s_0=3$，$s_3=16$．遷移制約は $i=0,1,2$ で $s_{i+1}-s_i^2=0$．
:::

## 演習2：不正な中間行を見つける

問1の提出トレースを $(3,9,12,16)$ に変えると，どの遷移制約が破れるか．境界制約も確認せよ．

::: details 解答例
境界はどちらも成立する．$9^2\equiv13$ は12と異なり，$12^2\equiv8$ は16と異なるので，$i=1,2$ の遷移が失敗する．
:::

## 演習3：透明性とサイズ比較

KZG型の方式とFRI型STARKのセットアップを比較せよ．証明サイズを比較する際，共通に固定する条件を二つ挙げよ．

::: details 解答例
通常のKZGは構造化参照文字列を用い，代表的なハッシュ・FRI型STARKは秘密のセットアップを必要としない．同じ計算と安全性パラメータを固定し，公開入力や認証経路など何をサイズに数えるかも揃える．
:::

### Rubyでフォールディング計算を確かめる {#ruby-folding}

[FRIのフォールディングを計算するRubyコード](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/public/examples/fri_folding.rb)をリポジトリのルートで実行する．

```sh
ruby docs/public/examples/fri_folding.rb
```

このコードは $\mathbb F_{17}$ 上の小さな評価点集合で，偶数次・奇数次の成分を組み合わせる計算，次数条件を満たす例と満たさない例を確認する．これはFRIの算術を追う教材用コードであり，Merkle木，対話，暗号学的安全性を備えたSTARK証明の実装ではない．外部のAnatomy of a STARKは，別の実装を読むための任意の参考資料として扱う．

### RubyでFRIのコミット・問い合わせ・検証を追う {#ruby-fri}

[Anatomy of a STARK](https://github.com/aszepieniec/stark-anatomy/tree/master/code)で説明されている有限体，多項式，Merkle木，FRIの考え方を，教材向けにRubyの標準ライブラリで書き直した[サンプル一式](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/public/examples/stark_anatomy_ruby)を用意した．原著のコードを逐語的に翻訳したものではなく，小さい有限体で各処理を追えるように構成している．

リポジトリのルートから次を実行する．

```sh
ruby docs/public/examples/stark_anatomy_ruby/demo.rb
```

コードは，有限体演算，Lagrange補間，Merkle木の認証経路，FRIのチャレンジ導出・フォールディング・問い合わせ・最終多項式の次数確認を順に示す．実行トレースの遷移制約と境界制約はデモ内で直接確認する．<strong>このFRI証明はトレースやAIR制約に結び付いていないため，完全なSTARK証明ではなく，ゼロ知識性も実現しない．</strong>小さな体と問い合わせ数1は学習用であり，安全性を持たない．各ファイルの読み方と適用範囲は[サンプルのREADME](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/public/examples/stark_anatomy_ruby/README.md)を参照する．

