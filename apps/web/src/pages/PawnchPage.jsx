import { Link, useLocation } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';

// Pages de l'app iOS 貓拳 Pawnch : support, confidentialité, conditions. Chinois traditionnel d'abord, anglais ensuite.
const email = 'aleflonpro@gmail.com';
const updated = '2026-12-03';

const docs = {
  support: {
    title: '貓拳 Pawnch · 支援 Support',
    description: '貓拳 Pawnch 每日肯定語 App 的支援、隱私權政策與使用條款。',
    zh: [
      ['聯絡我們', [`有任何問題或建議，歡迎寫信到 ${email}，我們會盡快回覆。`]],
      ['訂閱與退款', [
        '訂閱由 Apple 處理。取消訂閱：iPhone「設定」› 妳的名字 › 訂閱 › 貓拳。',
        '退款請透過 Apple 申請：reportaproblem.apple.com。',
        '換了新手機？在 App 的「我的」頁面點「恢復購買」即可。',
      ]],
    ],
    en: [
      ['Contact', [`Questions or feedback: ${email}. We reply as soon as we can.`]],
      ['Subscriptions and refunds', [
        'Subscriptions are handled by Apple. To cancel: iPhone Settings › your name › Subscriptions › 貓拳 Pawnch.',
        'Refunds are requested from Apple at reportaproblem.apple.com.',
        'New phone? Tap “恢復購買” (Restore purchases) in the app’s 我的 tab.',
      ]],
    ],
  },
  privacy: {
    updated: '2026-12-20',
    title: '貓拳 Pawnch · 隱私權政策 Privacy policy',
    description: '貓拳 Pawnch 隱私權政策：不需帳號，個人資料留在妳的 iPhone 上，只收集匿名使用統計；經妳同意才衡量 TikTok 廣告成效。',
    zh: [
      ['簡單說', ['貓拳不需要帳號，沒有我們自己的伺服器，App 裡不放廣告。我們只收集匿名的使用統計；只有在妳同意後，才會用 TikTok 衡量我們的廣告成效。']],
      ['留在妳 iPhone 上的資料', [
        '妳在 App 裡填的內容（名字、性別、出生年份、星座、MBTI、選的主題、收藏、提醒時間、外觀設定）只存在妳的 iPhone 上，用來挑選句子和顯示小工具，不會傳給我們。刪除 App 就會一起刪除。',
        '提醒通知是在妳的 iPhone 上排定的本機通知。',
      ]],
      ['購買與訂閱', [
        '付款由 Apple 處理，我們看不到妳的付款資料。',
        '我們使用 RevenueCat 管理訂閱狀態。RevenueCat 會收到一個匿名的 App 使用者代號、購買紀錄，以及基本的裝置資訊（例如系統版本、App 版本、國家地區），只用於確認訂閱、恢復購買和統計銷售。RevenueCat 的隱私權政策：revenuecat.com/privacy。',
      ]],
      ['匿名使用統計', [
        '為了知道哪裡好用、哪裡要改，貓拳會把匿名的使用事件傳給 PostHog（伺服器在歐盟）：打開 App 和連續天數、走到開場問答的哪一頁、妳回答在哪裡發現貓拳、付費頁面和購買結果、哪一句被收藏或打開分享，以及基本的裝置資訊（型號、系統版本、App 版本、語言、時區）。',
        '這些資料只連到一個隨機代號，不包含妳的名字、生日或其他問答內容，不做定位，不錄製畫面，也不用於廣告。妳回答的「在哪裡發現貓拳」也會附在 RevenueCat 的訂閱紀錄上。PostHog 的隱私權政策：posthog.com/privacy。',
      ]],
      ['廣告成效（需要妳同意）', [
        '我們在 TikTok 上宣傳貓拳。iPhone 會先問妳是否允許追蹤；只有妳選擇允許，App 才會啟動 TikTok 的工具，把安裝、打開 App、購買或開始試用，以及裝置資訊（廣告識別碼 IDFA、供應商識別碼 IDFV、IP 位址、型號、系統版本、語言）傳給 TikTok，用來了解廣告帶來多少安裝和訂閱。妳的名字、生日和問答內容不會傳給 TikTok。',
        '選擇不允許，App 的功能完全一樣，TikTok 的工具也不會啟動；只會使用 Apple 的 SKAdNetwork，它回報的安裝數不包含妳的身分。妳可以隨時在 iPhone「設定」› 隱私權與安全性 › 追蹤 中更改，下次打開 App 時生效。TikTok 的隱私權政策：tiktok.com/legal/privacy-policy。',
      ]],
      ['分享', ['妳分享的句子圖片只透過妳選擇的 App 傳送，我們不會收到。']],
      ['兒童', ['貓拳不是為 13 歲以下的兒童設計的。']],
      ['妳的權利', [`想查詢或刪除與購買或使用統計相關的資料，請寫信到 ${email}。本政策若有更新，會公布在這個頁面。`]],
    ],
    en: [
      ['In short', ['貓拳 Pawnch needs no account, has no server of its own, and shows no ads. It collects anonymous usage statistics and, only if you agree, uses TikTok to measure how our own ads perform.']],
      ['Data kept on your iPhone', [
        'What you enter in the app (name, gender, birth year, star sign, MBTI, chosen themes, favorites, reminder times, appearance settings) stays on your iPhone. It is used to pick phrases and render the widget, and is never sent to us. Deleting the app deletes it.',
        'Reminders are local notifications scheduled on your iPhone.',
      ]],
      ['Purchases and subscriptions', [
        'Payments are processed by Apple. We never see your payment details.',
        'We use RevenueCat to manage subscription status. RevenueCat receives an anonymous app user ID, purchase history and basic device information (such as OS version, app version, country), used only to validate subscriptions, restore purchases and report sales. RevenueCat privacy policy: revenuecat.com/privacy.',
      ]],
      ['Anonymous usage statistics', [
        'To learn what works and what to fix, 貓拳 Pawnch sends anonymous usage events to PostHog (hosted in the EU): app opens and day streak, which onboarding screen was reached, your answer to where you found the app, paywall views and purchase results, which phrase was favorited or opened for sharing, and basic device information (model, OS version, app version, language, time zone).',
        'These events are linked only to a random identifier. They do not include your name, birth date or your other answers, and involve no geolocation, no screen recording and no advertising. Your answer to where you found the app is also attached to your RevenueCat subscription record. Legal basis under the GDPR: legitimate interest in improving the app. PostHog privacy policy: posthog.com/privacy.',
      ]],
      ['Ad measurement (only if you agree)', [
        'We advertise 貓拳 Pawnch on TikTok. Your iPhone first asks whether you allow tracking. Only if you allow it does the app start TikTok’s tool, which sends TikTok the install, app opens, purchases or trial starts, and device information (advertising identifier IDFA, vendor identifier IDFV, IP address, model, OS version, language), so we know how many installs and subscriptions our ads bring. Your name, birth date and answers are never sent to TikTok. Legal basis under the GDPR: your consent.',
        'If you decline, the app works exactly the same and TikTok’s tool never starts; only Apple’s SKAdNetwork is used, which reports installs without identifying you. You can change your mind anytime in iPhone Settings › Privacy & Security › Tracking; it applies the next time the app starts. TikTok privacy policy: tiktok.com/legal/privacy-policy.',
      ]],
      ['Sharing', ['Phrase images you share go only through the app you choose. We do not receive them.']],
      ['Children', ['貓拳 Pawnch is not directed at children under 13.']],
      ['Your rights', [`To access or delete purchase-related or usage data, or to object to usage statistics, write to ${email}. Under the GDPR you may also complain to the CNIL (cnil.fr). Updates to this policy are published on this page.`]],
      ['Publisher', ['Antoine Leflon, sole proprietor trading as ATL Corporation, France. See the legal notice: antoineleflon.com/en/legal-notice.']],
    ],
  },
  terms: {
    updated: '2026-12-20',
    title: '貓拳 Pawnch · 使用條款 Terms of use',
    description: '貓拳 Pawnch 使用條款與訂閱說明。',
    zh: [
      ['授權', ['使用貓拳即表示妳同意 Apple 的標準授權條款（Apple Standard EULA）及以下條款。']],
      ['訂閱', [
        '貓拳提供免費版和「Pro」訂閱。Pro 年費方案含 7 天免費試用，試用結束後自動以 App 內顯示的價格按年收費。Pro 月費方案沒有免費試用，購買時即以 App 內顯示的價格收費，並按月自動續訂。',
        '費用會在確認購買時從 Apple ID 帳號扣款。除非在目前期間結束前至少 24 小時取消，否則訂閱會自動續訂。可以隨時在 iPhone「設定」› 妳的名字 › 訂閱 中管理或取消。',
        '試用期間取消不會收費。',
      ]],
      ['內容', [
        '句子是為了陪伴和打氣，不是醫療、心理治療或專業建議。如果妳正在經歷困難，請找專業人士或信任的人聊聊。',
        '句子、插圖和小貓角色屬於 Antoine Leflon。妳可以用 App 的分享功能分享句子圖片，供個人使用。',
      ]],
      ['其他', [`本服務依「現況」提供。條款若有更新，會公布在這個頁面。問題請寫信到 ${email}。`]],
    ],
    en: [
      ['License', ['By using 貓拳 Pawnch you agree to Apple’s Standard End User License Agreement (apple.com/legal/internet-services/itunes/dev/stdeula) and to these terms.']],
      ['Subscriptions', [
        '貓拳 Pawnch has a free tier and a “Pro” subscription. The yearly Pro plan includes a 7-day free trial, then renews yearly at the price shown in the app. The monthly Pro plan has no free trial: it is charged at purchase at the price shown in the app, then renews monthly.',
        'Payment is charged to your Apple ID at confirmation of purchase. The subscription renews automatically unless cancelled at least 24 hours before the end of the current period. Manage or cancel anytime in iPhone Settings › your name › Subscriptions.',
        'Cancelling during the trial costs nothing.',
      ]],
      ['Content', [
        'Phrases are meant for encouragement. They are not medical, psychological or professional advice. If you are going through a hard time, please talk to a professional or someone you trust.',
        'Phrases, illustrations and the cat character belong to Antoine Leflon. You may share phrase images through the app’s share feature for personal use.',
      ]],
      ['Other', [`The service is provided “as is”. These terms are governed by French law. Updates are published on this page. Questions: ${email}.`]],
    ],
  },
};

const nav = [['/pawnch', '支援 Support'], ['/pawnch/privacy', '隱私權政策 Privacy'], ['/pawnch/terms', '使用條款 Terms']];

export default function PawnchPage({ doc }) {
  const { pathname } = useLocation();
  const t = docs[doc];
  const render = sections => sections.map(([title, paragraphs]) =>
    <section key={title}><h2>{title}</h2>{paragraphs.map(text => <p key={text}>{text}</p>)}</section>);
  return <>
    <PageMeta title={t.title} description={t.description} />
    <article className="legal-page container" lang="zh-Hant-TW">
      <header>
        <p className="eyebrow">貓拳 Pawnch</p>
        <h1>{t.title}</h1>
        <p className="legal-page__updated">最後更新 Last updated: {t.updated ?? updated}</p>
        <nav className="legal-page__nav">{nav.map(([to, label]) =>
          <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}>{label}</Link>)}</nav>
      </header>
      {render(t.zh)}
      <div lang="en">{render(t.en)}</div>
    </article>
  </>;
}
