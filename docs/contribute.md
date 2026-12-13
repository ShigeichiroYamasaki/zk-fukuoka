# 参加・貢献する

ZK Fukuoka は設立準備中です。開催日程、会場、参加申込はまだ公開していません。まずは GitHub で教材やコミュニティの構想づくりに関わることができます。

## Slack ワークスペースに参加する

[ZK Fukuoka の Slack に参加する](https://join.slack.com/t/zkfukuoka/shared_invite/zt-4k80ik84i-Jw~0avSnKRPlMEYjgKjR2Q)

## できること

- **質問する：** 分からなかった箇所と試したことを Issue に書く。
- **教材を改善する：** 誤記の修正や再現できる例題を提案する。
- **翻訳する：** できる範囲で日本語版と英語版を一緒に更新する。
- **構想を議論する：** ホワイトペーパーや ADR に改善案を寄せる。

[Issue を作成する](https://github.com/ShigeichiroYamasaki/zk-fukuoka/issues/new) · [リポジトリを見る](https://github.com/ShigeichiroYamasaki/zk-fukuoka)

## 授業資料をPull Requestで提案する

授業資料への貢献は，変更を作業用ブランチにまとめ，Pull Request（変更を確認してもらうための提案）として提出するのが基本です．`main` ブランチへ直接変更を加えず，メンテナーのレビューを経てから教材に反映します．小さな誤記修正はGitHubのブラウザー上でも提案でき，複数ファイルの変更や日英の同時編集にはローカル環境が便利です．

### GitHubのブラウザーで短い修正を提案する

1. [授業資料一覧](./learn/)から修正したい回を見つけ，[日本語資料](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/learn)または[英語資料](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/en/learn)を開きます．
2. 対象ファイルを開き，鉛筆アイコンの編集ボタンを選びます．文章を直したら，プレビューで表示を確認します．
3. 「変更を提案」または「Propose changes」を選び，説明的なコミットメッセージを入力します．新しいブランチを作成する選択肢を選び，`main` へ直接コミットしないようにします．必要に応じて，自分のアカウントにフォークを作成します．
4. Pull Requestのタイトルと説明を書いて作成します．説明には，変更の目的，修正した内容，表示やビルドを確認したかを記載します．

GitHub公式の[ファイル編集ガイド](https://docs.github.com/ja/repositories/working-with-files/managing-files/editing-files)も参照してください．

### ローカルで編集してPull Requestを作成する

複数のファイルを編集する場合は，フォークしたリポジトリをローカルに複製し，作業用ブランチを作ります．以下の例では，第3回の授業資料を編集します．`YOUR-GITHUB-USERNAME` は自分のGitHubユーザー名に置き換えてください．

はじめに[元のリポジトリ](https://github.com/ShigeichiroYamasaki/zk-fukuoka)を開き，`Fork`から自分のアカウントにフォークを作成します．次の`git clone`では，そのフォークのURLを使います．

```sh
git clone https://github.com/YOUR-GITHUB-USERNAME/zk-fukuoka.git
cd zk-fukuoka
git remote add upstream https://github.com/ShigeichiroYamasaki/zk-fukuoka.git
git fetch upstream
git switch -c docs/session-03-correction upstream/main
```

`upstream` は元のZK Fukuokaリポジトリを指す名前です．すでに設定済みなら，`git remote add upstream ...` は実行せず，`git fetch upstream` から進めます．

1. [第3回の日本語資料](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/learn/session-03.md)を修正し，対応する[英語資料](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/en/learn/session-03.md)も同じ内容に揃えます．ほかの回も `session-03` の番号を対象回に読み替えます．
2. Node.js 24以上を使い，ローカルでプレビューとビルドを確認します．

   ```sh
   npm ci
   npm run docs:dev
   ```

   表示されたURLをブラウザーで開きます．プレビューを終了したら `Ctrl+C` を押し，次の確認を実行します．

   ```sh
   npm run docs:build
   git diff --check
   ```

3. 変更したファイルだけをコミットし，自分のフォークに作業ブランチをpushします．

   ```sh
   git add docs/learn/session-03.md docs/en/learn/session-03.md
   git commit -m "Clarify session 3 lesson"
   git push -u origin docs/session-03-correction
   ```

4. GitHubで自分のフォークから元のリポジトリへPull Requestを作成します．**base repository**は`ShigeichiroYamasaki/zk-fukuoka`，**base branch**は`main`，比較対象には自分のフォークの`docs/session-03-correction`を指定します．Pull Requestは変更を公開サイトに直接反映する操作ではありません．レビューとマージの後，`main`への反映を経てサイトに公開されます．
5. レビューで修正を求められた場合は，同じブランチを修正して再度コミット・pushします．既存のPull Requestに更新が表示されます．

フォークとPull Requestの作成方法は，GitHub公式の[フォークのガイド](https://docs.github.com/ja/pull-requests/how-tos/work-with-forks/fork-a-repo)と[フォークからPull Requestを作成するガイド](https://docs.github.com/ja/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork)も参照してください．

## 一緒に活動するために

異なる背景を尊重し、質問を歓迎し、建設的なフィードバックを心がけます。例題にはダミーデータを使用し、公開 Issue に個人情報や秘密情報を含めないでください。正式な行動規範とモデレーション体制は今後合意します。
