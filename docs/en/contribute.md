# Get involved

ZK Fukuoka is in formation. Event dates, venues, and registration are not yet announced. For now, help shape the materials and community through GitHub.

## Join the Slack workspace

[Join ZK Fukuoka on Slack](https://join.slack.com/t/zkfukuoka/shared_invite/zt-4k80ik84i-Jw~0avSnKRPlMEYjgKjR2Q)

## Ways to help

- **Ask a question:** open an Issue describing what was unclear and what you tried.
- **Improve a lesson:** propose a correction or a reproducible example.
- **Translate:** update the Japanese and English pages together where possible.
- **Discuss the design:** suggest changes to the whitepaper or an ADR.

[Open an Issue](https://github.com/ShigeichiroYamasaki/zk-fukuoka/issues/new) · [Browse the repository](https://github.com/ShigeichiroYamasaki/zk-fukuoka)

## Propose lesson changes with a pull request

The normal way to contribute to the lessons is to make changes on a working branch and submit them as a pull request (a proposal for review). Do not edit the `main` branch directly. A maintainer reviews the changes before they become part of the course. Small typo fixes can be proposed in GitHub's browser editor; local editing is convenient for changes across multiple files or both languages.

### Propose a small fix in GitHub's browser editor

1. Find the lesson in the [lesson list](./learn/) and open the [Japanese materials](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/learn) or [English materials](https://github.com/ShigeichiroYamasaki/zk-fukuoka/tree/main/docs/en/learn).
2. Open the file, select the pencil icon to edit it, and check the result with Preview.
3. Select “Propose changes,” enter a clear commit message, and choose to create a new branch. Do not commit directly to `main`. GitHub may ask you to create a fork under your account.
4. Add a pull request title and description. Explain why the change is needed, what you changed, and whether you checked the rendering or build.

See GitHub's official guide to [editing files](https://docs.github.com/en/repositories/working-with-files/managing-files/editing-files).

### Edit locally and open a pull request

For changes across multiple files, clone a fork to your computer and create a working branch. This example edits Session 3. Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

First, open the [original repository](https://github.com/ShigeichiroYamasaki/zk-fukuoka) and use **Fork** to create a copy under your account. Use the URL of that fork in the `git clone` command below.

```sh
git clone https://github.com/YOUR-GITHUB-USERNAME/zk-fukuoka.git
cd zk-fukuoka
git remote add upstream https://github.com/ShigeichiroYamasaki/zk-fukuoka.git
git fetch upstream
git switch -c docs/session-03-correction upstream/main
```

`upstream` names the original ZK Fukuoka repository. If it is already configured, skip `git remote add upstream ...` and continue with `git fetch upstream`.

1. Edit the [Japanese Session 3 material](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/learn/session-03.md) and update the corresponding [English material](https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/docs/en/learn/session-03.md) to match. Replace `session-03` with the target session number for other lessons.
2. Use Node.js 24 or later to preview and build the site locally.

   ```sh
   npm ci
   npm run docs:dev
   ```

   Open the URL printed by the command. Stop the preview with `Ctrl+C`, then run these checks:

   ```sh
   npm run docs:build
   git diff --check
   ```

3. Commit only the files you changed and push the working branch to your fork.

   ```sh
   git add docs/learn/session-03.md docs/en/learn/session-03.md
   git commit -m "Clarify session 3 lesson"
   git push -u origin docs/session-03-correction
   ```

4. On GitHub, create a pull request from your fork to the original repository. Set the **base repository** to `ShigeichiroYamasaki/zk-fukuoka`, the **base branch** to `main`, and compare it with `docs/session-03-correction` in your fork. Opening a pull request does not publish the changes. After review and merge into `main`, the site is published.
5. If reviewers request changes, edit the same branch, commit, and push again. The existing pull request will show the updates.

For details, see GitHub's official guides to [forking a repository](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo) and [creating a pull request from a fork](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork).

## Working together

Respect different backgrounds, welcome questions, and offer constructive feedback. Use dummy data in examples; keep personal information and secrets out of public Issues. A full code of conduct and moderation process are still to be agreed.
