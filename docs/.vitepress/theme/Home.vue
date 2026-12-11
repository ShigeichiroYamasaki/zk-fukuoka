<script setup>
import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { lessons } from "./lessons";
const acts = [
 { ja: "幕I · 目的と動機", en: "Act I · Goals and motivations", start: 1, end: 2 },
 { ja: "幕II · 道具立て", en: "Act II · Tools", start: 3, end: 10 },
 { ja: "幕III · 統合", en: "Act III · Integration", start: 11, end: 15 },
];
const rollupChapters = [
  { path: '01-ledger', ja: '残高台帳と保存則', en: 'Ledger and conservation' },
  { path: '02-state', ja: 'Merkle木と状態ルート', en: 'Merkle trees and state roots' },
  { path: '03-circuit', ja: '署名と送金回路', en: 'Signatures and transfer circuits' },
  { path: '04-batches', ja: 'バッチ証明と公開入力', en: 'Batch proofs and public inputs' },
  { path: '05-bridge', ja: 'ERC-20とL1検証', en: 'ERC-20 and L1 verification' },
  { path: '06-availability', ja: 'データ公開・退出・総合テスト', en: 'Data availability, exits and testing' },
];
const implementationSources = [
  { file: 'balance_arithmetization.rb', path: 'docs/public/examples/balance_arithmetization.rb', ja: '第4回：R1CS・QAP・AIR', en: 'Session 4: R1CS, QAP and AIR', lang: 'Ruby' },
  { file: 'fri_folding.rb', path: 'docs/public/examples/fri_folding.rb', ja: '第6回：FRIの算術例', en: 'Session 6: FRI arithmetic example', lang: 'Ruby' },
  { file: 'ledger_model.rb', path: 'docs/public/examples/rollup/ledger_model.rb', ja: 'ZK rollup：残高台帳', en: 'ZK rollup: ledger model', lang: 'Ruby' },
  { file: 'transfer_core.circom', path: 'docs/public/examples/rollup/transfer_core.circom', ja: 'ZK rollup：送金回路', en: 'ZK rollup: transfer circuit', lang: 'Circom' },
  { file: 'train.rb', path: 'docs/public/examples/zkml/train.rb', ja: 'ZKML：モデル学習', en: 'ZKML: model training', lang: 'Ruby' },
  { file: 'classifier.circom', path: 'docs/public/examples/zkml/classifier.circom', ja: 'ZKML：推論回路', en: 'ZKML: inference circuit', lang: 'Circom' },
  { file: 'run.cjs', path: 'docs/public/examples/zkml/run.cjs', ja: 'ZKML：証明の実行', en: 'ZKML: proof runner', lang: 'Node.js' },
];
const { lang, page } = useData();
const en = computed(() => lang.value === "en");
const link = (s) => withBase((en.value ? "/en/" : "/") + s);
const t = (ja, english) => (en.value ? english : ja);
const lastUpdated = computed(() => {
  if (!page.value.lastUpdated) return "";
  return new Intl.DateTimeFormat(en.value ? "en" : "ja", { dateStyle: "long" }).format(
    new Date(page.value.lastUpdated),
  );
});
</script>
<template>
  <main class="zk-home">
    <section class="share-hero">
      <h1 class="sr-only">{{ t('ZK Fukuoka ゼロ知識証明技術者になろう', 'ZK Fukuoka — Become a zero-knowledge engineer.') }}</h1>
      <img class="share-hero-image" :src="withBase('/social/zk-fukuoka-' + (en ? 'en' : 'ja') + '.png')" width="1200" height="540" fetchpriority="high" :alt="t('ZK Fukuoka．ゼロ知識証明技術者になろう．福岡で数学を学び，コードを書き，仲間とつくる．', 'ZK Fukuoka. Become a zero-knowledge engineer. Learn the math, write the code, and build together in Fukuoka.')" />
      <div class="hero-actions share-hero-actions">
        <a class="button primary" href="#lesson-materials">{{ t('授業資料を見る', 'Browse lecture materials') }} ↗</a>
        <a class="text-link" :href="link('events.html')">{{ t('イベントカレンダー', 'Event calendar') }} →</a>
        <div class="latest-event" :aria-label="t('最新のイベントの案内', 'Latest event announcement')">
          <span class="latest-event-label">{{ t('最新のイベント', 'LATEST EVENT') }}</span>
          <a class="text-link" href="https://65a6cf4bfd5d7de5e8e1979939.doorkeeper.jp/events/200684" target="_blank" rel="noopener noreferrer">{{ t('12/11 初回キックオフミーティング', 'Dec 11 · Kickoff meeting') }} ↗</a>
        </div>
        <a class="text-link" :href="link('community.html')">{{ t('コミュニティの活動記録', 'Community activity log') }} →</a>
      </div>
    </section>
    <section class="foundation-section section-pad" aria-labelledby="foundation-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">01 / START HERE</span>
          <h2 id="foundation-title">{{ t('前提知識・補助教材', 'Prerequisites & supplementary resources') }}</h2>
        </div>
      </div>
      <p class="section-intro">{{ t('授業に入る前に，必要な数学・計算理論・暗号学の基礎を分野別に確認できます。', 'Review the mathematical, computational and cryptographic foundations by topic before starting the lectures.') }}</p>
      <a class="foundation-link" :href="link('learn/foundations.html')">
        <span><strong>{{ t('分野から教材を探す', 'Browse foundations by topic') }}</strong><span>{{ t('有限体と多項式，確率論，線形代数，符号理論など', 'Finite fields, polynomials, probability, linear algebra, coding theory and more') }}</span></span>
        <span aria-hidden="true">→</span>
      </a>
    </section>
    <section id="lesson-materials" class="learn-section section-pad">
      <div class="section-heading">
        <div>
          <span class="section-kicker">02 / LEARNING PATH</span>
          <h2>
            {{
              t("各回の授業資料", "Lecture materials")
            }}
          </h2>
        </div>
        <a class="text-link" :href="link('learn/')"
          >{{ t("シラバスをすべて見る", "View the full syllabus") }} ↗</a
        >
      </div>
      <p class="section-intro">
        {{
          t(
            "全15回の資料をここから。公開済みの講義は本文へ、準備中の回はシラバスの概要へ進めます。",
            "Find all 15 sessions here. Published lectures open directly; upcoming sessions link to their syllabus outlines.",
          )
        }}
        <span class="draft-label">{{
          t("カリキュラム案", "DRAFT CURRICULUM")
        }}</span>
      </p>
      <p class="lesson-scroll-hint">{{ t('一覧内をスクロールして全15回を確認できます。', 'Scroll within the list to browse all 15 sessions.') }}</p>
      <div class="lesson-directory" tabindex="0" role="region" :aria-label="t('全15回の授業資料一覧', 'All 15 lecture sessions')">
        <section v-for="act in acts" :key="act.start" class="lesson-act">
          <h3>{{ t(act.ja, act.en) }} <span>{{ act.start }}–{{ act.end }}</span></h3>
          <ul>
            <li v-for="lesson in lessons.filter(item => item.number >= act.start && item.number <= act.end)" :key="lesson.number">
              <a :href="link(lesson.material || 'learn/#session-' + lesson.number)" class="lesson-row" :class="{ published: lesson.material }">
                <span class="lesson-number">{{ t('第' + lesson.number + '回', 'Session ' + lesson.number) }}</span>
                <span class="lesson-title">{{ t(lesson.ja, lesson.en) }}</span>
                <span class="lesson-action"><span class="lesson-status">{{ lesson.material ? t('公開済み', 'Published') : t('準備中', 'Coming soon') }}</span><span>{{ lesson.material ? t('資料を読む', 'Read lecture') : t('概要を見る', 'View outline') }} ↗</span></span>
              </a>
            </li>
          </ul>
        </section>
      </div>
      <nav class="lesson-browse-links" :aria-label="t('授業資料の別の探し方', 'Other ways to browse the course')">
        <span>{{ t('別の入口', 'Browse by') }}</span>
        <a :href="link('learn/topics.html')">{{ t('トピック別', 'Topic') }} ↗</a>
        <a :href="link('exercises/')">{{ t('演習・ツール・マニュアル', 'Exercises, tools & manuals') }} ↗</a>
      </nav>
    </section>
    <section id="implementation-sources" class="applied-section section-pad" aria-labelledby="source-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">SOURCE CODE / DOWNLOADS</span>
          <h2 id="source-title">{{ t('実装例のソースコード', 'Implementation source code') }}</h2>
        </div>
        <a class="text-link" :href="link('exercises/manuals.html')">{{ t('実行環境と操作マニュアル', 'Setup and operation manuals') }} ↗</a>
      </div>
      <p class="section-intro">{{ t('講義の計算例と応用編で使うコードをGitHubで確認できます．Rubyを基本に，回路はCircom，証明の実行はNode.jsを使います．', 'Browse the source code for lecture examples and applied courses on GitHub. Ruby is the default; circuits use Circom, and proof workflows use Node.js.') }}</p>
      <nav class="applied-chapters" :aria-label="t('実装例のソースコード一覧', 'Implementation source code files')">
        <a v-for="source in implementationSources" :key="source.file" :href="'https://github.com/ShigeichiroYamasaki/zk-fukuoka/blob/main/' + source.path" target="_blank" rel="noopener noreferrer">
          <span class="applied-number">{{ source.lang }}</span>
          <span>{{ t(source.ja, source.en) }}<small class="source-file">{{ source.file }}</small></span>
          <span aria-hidden="true">↓</span>
        </a>
      </nav>
    </section>
    <section id="applied-course" class="applied-section section-pad" aria-labelledby="applied-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">03 / APPLIED COURSE</span>
          <h2 id="applied-title">{{ t('応用編：ERC-20のZK rollupを作る', 'Applied course: build an ERC-20 ZK rollup') }}</h2>
        </div>
        <a class="text-link" :href="link('rollup/')">{{ t('応用編の全体像を見る', 'Explore the applied course') }} ↗</a>
      </div>
      <p class="section-intro">{{ t('全15回で学んだ技術を、入金・送金・出金のあるシステムへ。参照モデルと入門回路を動かしながら、6段階で状態遷移の証明、L1検証、データ公開と退出の実装に取り組みます。', 'Put the 15 lectures into practice with deposits, transfers and withdrawals. Run the reference model and introductory circuit, then work through six stages of state-transition proofs, L1 verification, data availability and exits.') }}</p>
      <nav class="applied-chapters" :aria-label="t('応用編の各章', 'Applied course chapters')">
        <a v-for="(chapter, index) in rollupChapters" :key="chapter.path" :href="link('rollup/' + chapter.path + '.html')">
          <span class="applied-number">0{{ index + 1 }}</span>
          <span>{{ t(chapter.ja, chapter.en) }}</span>
          <span aria-hidden="true">→</span>
        </a>
      </nav>
    </section>
    <section id="applied-zkml" class="applied-section section-pad" aria-labelledby="zkml-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">04 / APPLIED COURSE · ZKML</span>
          <h2 id="zkml-title">{{ t('応用編：入力を隠したAI推論を検証する', 'Applied course: verify private-input AI inference') }}</h2>
        </div>
        <a class="text-link" :href="link('zkml/')">{{ t('ZKMLの実装例を見る', 'Explore the ZKML implementation') }} ↗</a>
      </div>
      <p class="section-intro">{{ t('小さな分類モデルを学習し、入力を公開せずに推論結果の正しさを証明します。Ruby・Circom・Groth16で動かすコードと、改ざんを拒否するテストを用意しました。', 'Train a small classifier and prove its inference without revealing the input. Run the Ruby, Circom and Groth16 example, including tampering tests.') }}</p>
      <nav class="applied-chapters" :aria-label="t('ZKML応用編', 'ZKML applied course')">
        <a :href="link('zkml/')"><span class="applied-number">START</span><span>{{ t('何を隠し、何を証明するか', 'What is private, what is proven') }}</span><span aria-hidden="true">→</span></a>
        <a :href="link('zkml/01-model.html')"><span class="applied-number">01</span><span>{{ t('モデルの学習と算術化', 'Training and arithmetization') }}</span><span aria-hidden="true">→</span></a>
        <a :href="link('zkml/02-proof.html')"><span class="applied-number">02</span><span>{{ t('証明生成・検証と配布コード', 'Proving, verification and code') }}</span><span aria-hidden="true">→</span></a>
      </nav>
    </section>
    <section id="applied-tipping" class="applied-section section-pad" aria-labelledby="tipping-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">05 / APPLIED COURSE · PRIVATE TIPPING</span>
          <h2 id="tipping-title">{{ t('応用編：JPKIワレットでプライバシーを守る投げ銭', 'Applied course: privacy-preserving tips with a JPKI wallet') }}</h2>
        </div>
        <a class="text-link" :href="link('tipping/')">{{ t('設計演習を読む', 'Explore the design exercise') }} ↗</a>
      </div>
      <p class="section-intro">{{ t('本人確認を前提にしながら，支援者の氏名やウォレットとの対応を一般公開しない投げ銭の設計を考えます。法令上の義務を免れる仕組みではなく，実運用には専門家による確認が必要な教材です。', 'Explore a tipping design that avoids publicly linking supporters’ identities to wallets while retaining identity checks. This is not a way to evade legal duties; production use requires professional review.') }}</p>
      <nav class="applied-chapters" :aria-label="t('JPKIワレット投げ銭の応用編', 'JPKI wallet tipping applied course')">
        <a :href="link('tipping/')"><span class="applied-number">START</span><span>{{ t('情報の流れ・証明する条件・演習', 'Data flows, proof conditions and exercises') }}</span><span aria-hidden="true">→</span></a>
      </nav>
    </section>
    <section id="applied-data-minimization" class="applied-section section-pad" aria-labelledby="data-minimization-title">
      <div class="section-heading">
        <div>
          <span class="section-kicker">06 / APPLIED COURSE · PRIVACY</span>
          <h2 id="data-minimization-title">{{ t('応用編：ZK属性証明でランサムウェア被害を抑える', 'Applied course: reduce ransomware impact with ZK attributes') }}</h2>
        </div>
        <a class="text-link" :href="link('data-minimization/')">{{ t('教材を読む', 'Explore the lesson') }} ↗</a>
      </div>
      <p class="section-intro">{{ t('利用資格や年齢条件を満たすことだけを証明し，サービス側に本人確認書類や生年月日を重ねて保管しない設計を考えます。攻撃を止めるのではなく，侵入後に持ち出される個人情報を減らす演習です。', 'Prove only eligibility or an age threshold, without copying identity documents or dates of birth into every service. This exercise reduces personal data exposed after a breach; it does not stop ransomware.') }}</p>
      <nav class="applied-chapters" :aria-label="t('個人情報最小化の応用編', 'Data-minimization applied course')">
        <a :href="link('data-minimization/')"><span class="applied-number">START</span><span>{{ t('設計例・情報の流れ・演習', 'Design, data flows and exercise') }}</span><span aria-hidden="true">→</span></a>
      </nav>
    </section>
    <section class="community-section section-pad">
      <div class="community-copy">
        <span class="section-kicker">07 / OPEN BY DESIGN</span>
        <h2>
          {{ t("学びも、コミュニティも。", "An open community.") }}<br />{{
            t("いっしょにつくっていく。", "Built with you.")
          }}
        </h2>
        <p>
          {{
            t(
              "完成した答えを受け取るだけじゃない。疑問を持ち寄り、失敗から学び、次の人に手渡す。活動の構想と意思決定を、ここに開いていきます。",
              "Bring your questions, learn from experiments, and pass discoveries on. Our vision and decisions live in the open, ready for discussion.",
            )
          }}
        </p>
        <a class="text-link" :href="link('contribute.html')"
          >{{ t("参加・貢献のしかた", "Ways to contribute") }} ↗</a
        >
      </div>
      <div class="resource-links">
        <a :href="link('whitepaper.html')"
          ><span class="resource-icon">↗</span>
          <div>
            <span class="section-kicker">WHITEPAPER</span>
            <h3>{{ t("ZK Fukuoka の構想", "The ZK Fukuoka vision") }}</h3>
            <p>
              {{
                t(
                  "目指す未来、学びの方針、コミュニティのかたち。",
                  "Our purpose, learning approach, and community model.",
                )
              }}
            </p>
          </div>
          <span>→</span></a
        ><a :href="link('adr/')"
          ><span class="resource-icon">≡</span>
          <div>
            <span class="section-kicker">DECISION LOG / ADR</span>
            <h3>
              {{
                t(
                  "選んだ理由を、残していく。",
                  "Keep the why, not just the what.",
                )
              }}
            </h3>
            <p>
              {{
                t(
                  "技術と運営の意思決定を、背景とともに記録。",
                  "The context behind our technical and community decisions.",
                )
              }}
            </p>
          </div>
          <span>→</span></a
        >
      </div>
    </section>
    <section class="join-band">
      <span class="join-spark">✳</span>
      <div>
        <span class="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>
          {{
            t(
              "最初の一歩は、好奇心でいい。",
              "Curiosity is a great first step.",
            )
          }}
        </h2>
        <p>
          {{
            t(
              "イベントの日程と参加方法はイベントカレンダーに掲載し、開催後の資料や記録はコミュニティ活動ページにまとめます。",
              "Find event dates and participation details in the event calendar, and follow the activity log for reports and materials.",
            )
          }}
        </p>
      </div>
      <a class="button dark-button" :href="link('contribute.html')"
        >{{ t("コミュニティに関わる", "Get involved") }} ↗</a
      >
    </section>
    <footer class="home-footer">
      <a :href="link('')">ZK Fukuoka<span>LEARN. PROVE. BUILD.</span></a>
      <nav class="brand-assets" :aria-label="t('アイコン素材', 'Brand icon assets')">
        <span>{{ t('アイコン素材', 'Icon assets') }}</span>
        <a :href="withBase('/brand/zk-fukuoka-icon.svg')" download="zk-fukuoka-icon.svg">SVG</a>
        <a :href="withBase('/brand/zk-fukuoka-icon-1024.png')" download="zk-fukuoka-icon-1024.png">PNG · 1024</a>
      </nav>
      <span>{{
        t("福岡から、証明のその先へ。", "From Fukuoka, with curiosity.")
      }}</span
      ><span>EST. {{ t("設立準備中", "IN FORMATION") }}</span>
    </footer>
    <p v-if="lastUpdated" class="home-last-updated">
      {{ t("最終更新", "Last updated") }}: {{ lastUpdated }}
    </p>
  </main>
</template>
