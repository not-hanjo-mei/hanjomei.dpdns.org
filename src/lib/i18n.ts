export type Lang = 'en-US' | 'zh-CN' | 'zh-TW' | 'ja-JP' | 'ru-RU' | 'uk-UA';
export type Localized = Partial<Record<Lang, string>> & { 'en-US': string };

export const LANGUAGES: { code: Lang; slug?: string; short: string; label: string }[] = [
  { code: 'en-US', slug: undefined, short: 'EN', label: 'English (United States)' },
  { code: 'ja-JP', slug: 'ja-jp', short: '日', label: '日本語（日本）' },
  { code: 'ru-RU', slug: 'ru-ru', short: 'RU', label: 'Русский (Россия)' },
  { code: 'uk-UA', slug: 'uk-ua', short: 'UK', label: 'Українська (Україна)' },
  { code: 'zh-CN', slug: 'zh-cn', short: '简', label: '中文（简体，中国）' },
  { code: 'zh-TW', slug: 'zh-tw', short: '繁', label: '中文（繁體，台灣）' },
];

export function langFromParam(param?: string): Lang {
  if (!param) return 'en-US';
  const norm = param.toLowerCase();
  const found = LANGUAGES.find((l) => l.slug === norm);
  return found ? found.code : 'en-US';
}

export function langStaticPaths() {
  return LANGUAGES.map((l) => ({
    params: { lang: l.slug },
    props: { lang: l.code },
  }));
}

export function localePath(lang: Lang, subPath = ''): string {
  const entry = LANGUAGES.find((l) => l.code === lang);
  const clean = subPath.replace(/^\/+|\/+$/g, '');
  const prefix = entry?.slug ? `/${entry.slug}` : '';
  if (!clean) return prefix ? `${prefix}/` : '/';
  return `${prefix}/${clean}/`;
}

export function pickLang(map: Partial<Record<Lang, string>>, lang: Lang): string {
  if (map[lang]) return map[lang]!;
  if (lang === 'zh-TW' && map['zh-CN']) return map['zh-CN']!;
  if (lang === 'zh-CN' && map['zh-TW']) return map['zh-TW']!;
  if (lang === 'uk-UA' && map['ru-RU']) return map['ru-RU']!;
  if (lang === 'ru-RU' && map['uk-UA']) return map['uk-UA']!;
  return map['en-US'] ?? Object.values(map).find(Boolean) ?? '';
}

export const UI = {
  siteName: {
    'en-US': "Hanjo Mei's Cyber Crib",
    'zh-CN': '半条命的网络小屋',
    'zh-TW': '半条命的網路小屋',
    'ja-JP': '半条 命のサイバー小屋',
    'ru-RU': 'Чернобыльский реактор №4 компании Hanjo Mei',
    'uk-UA': 'Чорнобильський реактор №4 компанії Hanjo Mei',
  },
  shortSiteName: {
    'en-US': 'Hanjo Mei',
    'zh-CN': '半条命',
    'zh-TW': '半条命',
    'ja-JP': '半条 命',
    'ru-RU': 'Hanjo Mei',
    'uk-UA': 'Hanjo Mei',
  },
  home: { 'en-US': 'Home', 'zh-CN': '首页', 'zh-TW': '首頁', 'ja-JP': 'ホーム', 'ru-RU': 'Главная', 'uk-UA': 'Головна' },
  about: { 'en-US': 'About', 'zh-CN': '关于', 'zh-TW': '關於', 'ja-JP': '私について', 'ru-RU': 'Обо мне', 'uk-UA': 'Про мене' },
  projects: { 'en-US': 'Projects', 'zh-CN': '项目', 'zh-TW': '專案', 'ja-JP': 'プロジェクト', 'ru-RU': 'Проекты', 'uk-UA': 'Проєкти' },
  blog: { 'en-US': 'Blog', 'zh-CN': '博客', 'zh-TW': '部落格', 'ja-JP': 'ブログ', 'ru-RU': 'Блог', 'uk-UA': 'Блог' },
  visualNovel: { 'en-US': 'Visual Novel', 'zh-CN': '视觉小说', 'zh-TW': '視覺小說', 'ja-JP': '視覚小説', 'ru-RU': 'Новеллы', 'uk-UA': 'Новели' },
  wishlist: { 'en-US': 'Wishlist', 'zh-CN': '愿望清单', 'zh-TW': '願望清單', 'ja-JP': '欲しい物', 'ru-RU': 'Желания', 'uk-UA': 'Бажання' },
  donate: { 'en-US': 'Donate', 'zh-CN': '捐赠', 'zh-TW': '贊助', 'ja-JP': '寄付', 'ru-RU': 'Донат', 'uk-UA': 'Донат' },
  contact: { 'en-US': 'Contact', 'zh-CN': '联系', 'zh-TW': '聯絡', 'ja-JP': '連絡先', 'ru-RU': 'Контакты', 'uk-UA': 'Контакти' },
  more: { 'en-US': 'More', 'zh-CN': '更多', 'zh-TW': '更多', 'ja-JP': 'その他', 'ru-RU': 'Ещё', 'uk-UA': 'Ще' },
  theme: { 'en-US': 'Appearance', 'zh-CN': '外观与配色', 'zh-TW': '外觀與配色', 'ja-JP': '外観とテーマ', 'ru-RU': 'Оформление', 'uk-UA': 'Оформлення' },
  themeMode: { 'en-US': 'Theme mode', 'zh-CN': '明暗模式', 'zh-TW': '明暗模式', 'ja-JP': 'テーマモード', 'ru-RU': 'Режим темы', 'uk-UA': 'Режим теми' },
  seedColor: { 'en-US': 'Material You seed color', 'zh-CN': 'Material You 主题种子色', 'zh-TW': 'Material You 主題種子色', 'ja-JP': 'Material You シードカラー', 'ru-RU': 'Цвет темы Material You', 'uk-UA': 'Колір теми Material You' },
  customColor: { 'en-US': 'Custom color', 'zh-CN': '自定义颜色', 'zh-TW': '自訂顏色', 'ja-JP': 'カスタム色', 'ru-RU': 'Свой цвет', 'uk-UA': 'Власний колір' },
  auto: { 'en-US': 'Auto', 'zh-CN': '跟随系统', 'zh-TW': '跟隨系統', 'ja-JP': '自動', 'ru-RU': 'Авто', 'uk-UA': 'Авто' },
  light: { 'en-US': 'Light', 'zh-CN': '浅色', 'zh-TW': '淺色', 'ja-JP': 'ライト', 'ru-RU': 'Светлая', 'uk-UA': 'Світла' },
  dark: { 'en-US': 'Dark', 'zh-CN': '深色', 'zh-TW': '深色', 'ja-JP': 'ダーク', 'ru-RU': 'Тёмная', 'uk-UA': 'Темна' },
  close: { 'en-US': 'Close', 'zh-CN': '关闭', 'zh-TW': '關閉', 'ja-JP': '閉じる', 'ru-RU': 'Закрыть', 'uk-UA': 'Закрити' },
  language: { 'en-US': 'Language', 'zh-CN': '语言', 'zh-TW': '語言', 'ja-JP': '言語', 'ru-RU': 'Язык', 'uk-UA': 'Мова' },
  welcome: {
    'en-US': 'Welcome to My Personal Website',
    'zh-CN': '欢迎来到我的个人网站',
    'zh-TW': '歡迎來到我的個人網站',
    'ja-JP': '私の個人ウェブサイトへようこそ',
    'ru-RU': 'Добро пожаловать на мой личный сайт',
    'uk-UA': 'Ласкаво просимо на мій особистий сайт',
  },
  intro: {
    'en-US': "Hi, I'm Hanjo Mei. This is my cyber crib where I share my thoughts, projects, and connect with others.",
    'zh-CN': '你好，我是半条命。这是我的网络小屋，我在这里分享我的想法、项目，并与他人联系。',
    'zh-TW': '你好，我是半条命。這是我的網路小屋，我在這裡分享我的想法、專案，並與他人聯繫。',
    'ja-JP': 'こんにちは、半条 命です。ここは私のサイバー小屋で、私の考えやプロジェクトを共有し、他の人とつながる場所です。',
    'ru-RU': 'Привет, я Hanjo Mei. Это моя киберхата, где я делюсь мыслями, проектами и общаюсь с другими.',
    'uk-UA': 'Привіт, я Hanjo Mei. Це моя кіберхатина, де я ділюся думками, проєктами і спілкуюся з іншими.',
  },
  aboutMe: { 'en-US': 'About Me', 'zh-CN': '关于我', 'zh-TW': '關於我', 'ja-JP': '私について', 'ru-RU': 'Обо мне', 'uk-UA': 'Про мене' },
  aboutMeDesc: {
    'en-US': "I'm a passionate creator, always exploring new technologies and ideas.",
    'zh-CN': '我是一个充满激情的创作者，总是在探索新技术和新想法。',
    'zh-TW': '我是一位充滿熱情的創作者，總是在探索新技術與新想法。',
    'ja-JP': '私は情熱的なクリエイターであり、常に新しい技術やアイデアを探求しています。',
    'ru-RU': 'Я увлечённый создатель, всегда изучаю новые технологии и идеи.',
    'uk-UA': 'Я пристрасний творець, який завжди досліджує нові технології та ідеї.',
  },
  recentProjects: { 'en-US': 'Recent Projects', 'zh-CN': '最近的项目', 'zh-TW': '最近的專案', 'ja-JP': '最近のプロジェクト', 'ru-RU': 'Последние проекты', 'uk-UA': 'Останні проєкти' },
  recentProjectsDesc: {
    'en-US': 'Here are some of my recent works and experiments:',
    'zh-CN': '以下是我的一些最新作品和实验：',
    'zh-TW': '以下是我的一些最新作品和實驗：',
    'ja-JP': '以下は、私の最新の作品や実験のいくつかです：',
    'ru-RU': 'Вот некоторые из моих последних работ и экспериментов:',
    'uk-UA': 'Ось деякі з моїх останніх робіт та експериментів:',
  },
  viewMoreProjects: { 'en-US': 'View More Projects', 'zh-CN': '查看更多项目', 'zh-TW': '查看更多專案', 'ja-JP': 'さらにプロジェクトを見る', 'ru-RU': 'Посмотреть больше проектов', 'uk-UA': 'Переглянути більше проєктів' },
  latestPosts: { 'en-US': 'Latest from the Blog', 'zh-CN': '最新博客文章', 'zh-TW': '最新部落格文章', 'ja-JP': '最新のブログ記事', 'ru-RU': 'Новое в блоге', 'uk-UA': 'Нове в блозі' },
  allPosts: { 'en-US': 'All Posts', 'zh-CN': '全部文章', 'zh-TW': '全部文章', 'ja-JP': 'すべての記事', 'ru-RU': 'Все записи', 'uk-UA': 'Всі дописи' },
  socialMedia: { 'en-US': 'Links', 'zh-CN': '链接', 'zh-TW': '連結', 'ja-JP': 'リンク', 'ru-RU': 'Ссылки', 'uk-UA': 'Посилання' },
  socialMediaDesc: { 'en-US': 'Connect with me on various platforms:', 'zh-CN': '在各种平台上与我联系：', 'zh-TW': '在各種平台上與我聯繫：', 'ja-JP': 'さまざまなプラットフォームで私とつながりましょう：', 'ru-RU': 'Свяжитесь со мной на различных платформах:', 'uk-UA': "Зв'яжіться зі мною на різних платформах:" },
  getInTouch: { 'en-US': 'Get in Touch', 'zh-CN': '保持联系', 'zh-TW': '保持聯繫', 'ja-JP': 'お問い合わせ', 'ru-RU': 'Свяжитесь со мной', 'uk-UA': 'Зв’яжіться зі мною' },
  contactDesc: {
    'en-US': 'Feel free to reach out to me for collaborations or just to say hi!',
    'zh-CN': '欢迎随时与我联系进行合作！只是打个招呼也行！',
    'zh-TW': '歡迎隨時與我聯絡討論合作！或者只是打個招呼也行！',
    'ja-JP': 'コラボレーションの相談や、ただ挨拶だけでもお気軽にご連絡ください！',
    'ru-RU': 'Не стесняйтесь обращаться для сотрудничества или просто сказать привет!',
    'uk-UA': 'Не соромтеся звертатися до мене для співпраці або просто сказати привіт!',
  },
  copyEmail: { 'en-US': 'Copy Email', 'zh-CN': '复制邮箱', 'zh-TW': '複製信箱', 'ja-JP': 'メールをコピー', 'ru-RU': 'Копировать email', 'uk-UA': 'Скопіювати email' },
  copied: { 'en-US': 'Copied to clipboard!', 'zh-CN': '已复制到剪贴板！', 'zh-TW': '已複製到剪貼簿！', 'ja-JP': 'クリップボードにコピーしました！', 'ru-RU': 'Скопировано в буфер обмена!', 'uk-UA': 'Скопійовано в буфер обміну!' },
  all: { 'en-US': 'All', 'zh-CN': '全部', 'zh-TW': '全部', 'ja-JP': 'すべて', 'ru-RU': 'Все', 'uk-UA': 'Всі' },
  web: { 'en-US': 'Web', 'zh-CN': '网站', 'zh-TW': '網站', 'ja-JP': 'Web', 'ru-RU': 'Веб', 'uk-UA': 'Веб' },
  tool: { 'en-US': 'Tools', 'zh-CN': '工具', 'zh-TW': '工具', 'ja-JP': 'ツール', 'ru-RU': 'Инструменты', 'uk-UA': 'Інструменти' },
  creative: { 'en-US': 'Creative', 'zh-CN': '创作', 'zh-TW': '創作', 'ja-JP': 'クリエイティブ', 'ru-RU': 'Творчество', 'uk-UA': 'Творчість' },
  comingSoon: { 'en-US': 'More details soon', 'zh-CN': '详情敬请期待', 'zh-TW': '詳情敬請期待', 'ja-JP': '詳細は近日公開', 'ru-RU': 'Подробности скоро', 'uk-UA': 'Подробиці скоро' },
  youAreHere: { 'en-US': 'You are here', 'zh-CN': '你就在这里', 'zh-TW': '你就在這裡', 'ja-JP': '今ここ', 'ru-RU': 'Вы здесь', 'uk-UA': 'Ви тут' },
  sensitive: { 'en-US': '18+ Humor', 'zh-CN': '18+ 成人幽默', 'zh-TW': '18+ 成人幽默', 'ja-JP': '18+ ジョーク', 'ru-RU': '18+ юмор', 'uk-UA': '18+ гумор' },
  aboutRescueTitle: { 'en-US': 'Booting into rescue mode…', 'zh-CN': '正在进入救援模式……', 'zh-TW': '正在進入救援模式……', 'ja-JP': 'レスキューモード起動中…', 'ru-RU': 'Загрузка в режиме восстановления…', 'uk-UA': 'Завантаження в режимі відновлення…' },
  aboutRescueLead: { 'en-US': 'Who needs a bio when you can cat config.cfg?', 'zh-CN': '能直接 cat config.cfg，谁还写自我介绍？', 'zh-TW': '能直接 cat config.cfg，誰還寫自我介紹？', 'ja-JP': 'cat config.cfgできるのに自己紹介なんて必要？', 'ru-RU': 'Зачем биография, если есть cat config.cfg?', 'uk-UA': 'Навіщо біографія, коли є cat config.cfg?' },
  rawConfig: { 'en-US': 'Raw config.cfg', 'zh-CN': '查看原版 config.cfg', 'zh-TW': '檢視原版 config.cfg', 'ja-JP': '元の config.cfg', 'ru-RU': 'Открыть config.cfg', 'uk-UA': 'Відкрити config.cfg' },
  replay: { 'en-US': 'Replay', 'zh-CN': '重播', 'zh-TW': '重播', 'ja-JP': 'リプレイ', 'ru-RU': 'Повторить', 'uk-UA': 'Повторити' },
  interests: { 'en-US': 'Interests', 'zh-CN': '兴趣爱好', 'zh-TW': '興趣愛好', 'ja-JP': '好きなこと', 'ru-RU': 'Интересы', 'uk-UA': 'Інтереси' },
  languagesTitle: { 'en-US': 'Languages', 'zh-CN': '语言能力', 'zh-TW': '語言能力', 'ja-JP': '言語', 'ru-RU': 'Языки', 'uk-UA': 'Мови' },
  timeline: { 'en-US': 'Timeline', 'zh-CN': '时间线', 'zh-TW': '時間線', 'ja-JP': 'タイムライン', 'ru-RU': 'Хронология', 'uk-UA': 'Хронологія' },
  characterCaption: { 'en-US': 'Avatar — also rigged as an Inochi 2D model.', 'zh-CN': '我的形象——同时也绑定为 Inochi 2D 模型。', 'zh-TW': '我的形象——同時也綁定為 Inochi 2D 模型。', 'ja-JP': 'アバター — Inochi 2Dモデルとしてもリグ済み。', 'ru-RU': 'Аватар — также работает как 2D-модель Inochi.', 'uk-UA': 'Аватар — також працює як 2D-модель Inochi.' },
  blogSubtitle: {
    'en-US': 'Thoughts, works, and random sparkles.',
    'zh-CN': '随想、作品，还有零星火花。',
    'zh-TW': '隨想、作品，還有零星火花。',
    'ja-JP': '思いつき、作品、そしてちょっとしたきらめき。',
    'ru-RU': 'Мысли, работы и случайные искры.',
    'uk-UA': 'Думки, роботи та випадкові іскри.',
  },
  minRead: { 'en-US': 'min read', 'zh-CN': '分钟阅读', 'zh-TW': '分鐘閱讀', 'ja-JP': '分', 'ru-RU': 'мин', 'uk-UA': 'хв' },
  backToBlog: { 'en-US': 'Back to Blog', 'zh-CN': '返回博客', 'zh-TW': '返回部落格', 'ja-JP': 'ブログに戻る', 'ru-RU': 'Назад в блог', 'uk-UA': 'Назад до блогу' },
  fallbackNotice: {
    'en-US': 'Not yet translated into your current language — showing:',
    'zh-CN': '本文暂未翻译为当前语言，正在显示：',
    'zh-TW': '本文尚未翻譯為目前語言，正在顯示：',
    'ja-JP': 'この記事は現在の言語に未翻訳のため次を表示中:',
    'ru-RU': 'Запись пока не переведена на выбранный язык — показано:',
    'uk-UA': 'Допис ще не перекладено обраною мовою — показано:',
  },
  availableIn: { 'en-US': 'Read in', 'zh-CN': '可用语言', 'zh-TW': '可用語言', 'ja-JP': '言語切替', 'ru-RU': 'Доступно на', 'uk-UA': 'Читати мовою' },
  onThisPage: { 'en-US': 'On this page', 'zh-CN': '本页目录', 'zh-TW': '本頁目錄', 'ja-JP': '目次', 'ru-RU': 'Содержание', 'uk-UA': 'Зміст' },
  morePosts: { 'en-US': 'More Posts', 'zh-CN': '更多文章', 'zh-TW': '更多文章', 'ja-JP': 'その他の記事', 'ru-RU': 'Другие записи', 'uk-UA': 'Інші дописи' },
  wishlistTitle: { 'en-US': 'My Wishlist', 'zh-CN': '我的愿望清单', 'zh-TW': '我的願望清單', 'ja-JP': '私のウィッシュリスト', 'ru-RU': 'Мой список желаний', 'uk-UA': 'Мій список бажань' },
  wishlistDesc: { 'en-US': "Things I'm hoping to get someday", 'zh-CN': '我希望有一天能得到的东西', 'zh-TW': '我希望有一天能得到的東西', 'ja-JP': 'いつか手に入れたいもの', 'ru-RU': 'Вещи, которые я надеюсь получить когда-нибудь', 'uk-UA': 'Речі, які я сподіваюся отримати колись' },
  filterPending: { 'en-US': 'Pending', 'zh-CN': '待实现', 'zh-TW': '待實現', 'ja-JP': '保留中', 'ru-RU': 'В ожидании', 'uk-UA': 'В очікуванні' },
  filterFulfilled: { 'en-US': 'Fulfilled', 'zh-CN': '已实现', 'zh-TW': '已實現', 'ja-JP': '達成済み', 'ru-RU': 'Выполнено', 'uk-UA': 'Виконано' },
  filterHighPriority: { 'en-US': 'High Priority', 'zh-CN': '高优先级', 'zh-TW': '高優先級', 'ja-JP': '高優先度', 'ru-RU': 'Высокий приоритет', 'uk-UA': 'Високий пріоритет' },
  statTotal: { 'en-US': 'Total Items', 'zh-CN': '总计', 'zh-TW': '總計', 'ja-JP': '総アイテム数', 'ru-RU': 'Всего предметов', 'uk-UA': 'Всього предметів' },
  statTotalPrice: { 'en-US': 'Total Price', 'zh-CN': '总价格', 'zh-TW': '總價格', 'ja-JP': '総価格', 'ru-RU': 'Общая стоимость', 'uk-UA': 'Загальна вартість' },
  priorityHigh: { 'en-US': 'High', 'zh-CN': '高', 'zh-TW': '高', 'ja-JP': '高', 'ru-RU': 'Высокий', 'uk-UA': 'Високий' },
  priorityMedium: { 'en-US': 'Medium', 'zh-CN': '中', 'zh-TW': '中', 'ja-JP': '中', 'ru-RU': 'Средний', 'uk-UA': 'Середній' },
  priorityLow: { 'en-US': 'Low', 'zh-CN': '低', 'zh-TW': '低', 'ja-JP': '低', 'ru-RU': 'Низкий', 'uk-UA': 'Низький' },
  viewItem: { 'en-US': 'View', 'zh-CN': '查看', 'zh-TW': '查看', 'ja-JP': '表示', 'ru-RU': 'Просмотр', 'uk-UA': 'Перегляд' },
  fulfilledStatus: { 'en-US': 'Done', 'zh-CN': '已完成', 'zh-TW': '已完成', 'ja-JP': '達成', 'ru-RU': 'Готово', 'uk-UA': 'Виконано' },
  noItemsFound: { 'en-US': 'No items found', 'zh-CN': '未找到项目', 'zh-TW': '未找到項目', 'ja-JP': 'アイテムが見つかりません', 'ru-RU': 'Предметы не найдены', 'uk-UA': 'Предмети не знайдені' },
  donateTitle: { 'en-US': 'Donate with Crypto', 'zh-CN': '使用加密货币捐赠', 'zh-TW': '使用加密貨幣贊助', 'ja-JP': '暗号通貨で寄付', 'ru-RU': 'Пожертвовать криптовалютой', 'uk-UA': 'Пожертвувати криптовалютою' },
  donateDesc: { 'en-US': 'Thank you for supporting me! You can donate using the following cryptocurrencies:', 'zh-CN': '感谢您的支持！您可以使用以下加密货币进行捐赠：', 'zh-TW': '感謝您的支持！您可以使用以下加密貨幣進行贊助：', 'ja-JP': 'ご支援ありがとうございます！以下の暗号通貨で寄付できます：', 'ru-RU': 'Спасибо за вашу поддержку! Вы можете сделать пожертвование, используя следующие криптовалюты:', 'uk-UA': 'Дякую за вашу підтримку! Ви можете зробити пожертву, використовуючи наступні криптовалюти:' },
  monero: { 'en-US': 'Monero (XMR)', 'zh-CN': '门罗币 (XMR)', 'zh-TW': '門羅幣 (XMR)', 'ja-JP': 'Monero (XMR)', 'ru-RU': 'Monero (XMR)', 'uk-UA': 'Monero (XMR)' },
  sendMonero: { 'en-US': 'Send Monero to the following subaddress:', 'zh-CN': '发送门罗币到以下子地址：', 'zh-TW': '發送門羅幣到以下子地址：', 'ja-JP': '以下のサブアドレスにMoneroを送金：', 'ru-RU': 'Отправьте Monero на следующий субадрес:', 'uk-UA': 'Відправте Monero на наступну субадресу:' },
  bittensor: { 'en-US': 'Bittensor (TAO)', 'zh-CN': 'Bittensor (TAO)', 'zh-TW': 'Bittensor (TAO)', 'ja-JP': 'Bittensor (TAO)', 'ru-RU': 'Bittensor (TAO)', 'uk-UA': 'Bittensor (TAO)' },
  sendBittensor: {
    'en-US': 'Send Bittensor (TAO) to the following address:',
    'zh-CN': '发送 Bittensor (TAO) 到以下地址：',
    'zh-TW': '發送 Bittensor (TAO) 到以下地址：',
    'ja-JP': '以下のアドレスにBittensor (TAO)を送金：',
    'ru-RU': 'Отправьте Bittensor (TAO) на следующий адрес:',
    'uk-UA': 'Відправте Bittensor (TAO) на наступну адресу:',
  },
  anonpayTitle: {
    'en-US': 'Other Crypto (Trocador AnonPay)',
    'zh-CN': '其他加密货币（Trocador AnonPay）',
    'zh-TW': '其他加密貨幣（Trocador AnonPay）',
    'ja-JP': 'その他の暗号通貨（Trocador AnonPay）',
    'ru-RU': 'Другая криптовалюта (Trocador AnonPay)',
    'uk-UA': 'Інша криптовалюта (Trocador AnonPay)',
  },
  anonpayDesc: {
    'en-US': 'Pay with BTC, ETH, LTC, or 100+ other coins — privately swapped to XMR via Trocador AnonPay.',
    'zh-CN': '使用 BTC、ETH、LTC 或 100+ 种其他币种捐赠，通过 Trocador AnonPay 隐私兑换为 XMR。',
    'zh-TW': '使用 BTC、ETH、LTC 或 100+ 種其他幣種贊助，透過 Trocador AnonPay 隱私兌換為 XMR。',
    'ja-JP': 'BTC・ETH・LTCなど100種類以上の通貨から、Trocador AnonPay経由でXMRに匿名スワップして寄付できます。',
    'ru-RU': 'Оплатите в BTC, ETH, LTC или 100+ других монетах — приватный обмен в XMR через Trocador AnonPay.',
    'uk-UA': 'Сплатіть у BTC, ETH, LTC або 100+ інших монетах — приватний обмін у XMR через Trocador AnonPay.',
  },
  anonpayButton: {
    'en-US': 'Donate via Trocador AnonPay',
    'zh-CN': '前往 Trocador AnonPay 捐赠',
    'zh-TW': '前往 Trocador AnonPay 贊助',
    'ja-JP': 'Trocador AnonPayで寄付',
    'ru-RU': 'Открыть Trocador AnonPay',
    'uk-UA': 'Відкрити Trocador AnonPay',
  },
  payWith: {
    'en-US': 'Pay with',
    'zh-CN': '支付币种',
    'zh-TW': '支付幣種',
    'ja-JP': '支払い通貨',
    'ru-RU': 'Монета',
    'uk-UA': 'Монета',
  },
  amountLabel: {
    'en-US': 'Amount',
    'zh-CN': '金额',
    'zh-TW': '金額',
    'ja-JP': '金額',
    'ru-RU': 'Сумма',
    'uk-UA': 'Сума',
  },
  unitLabel: {
    'en-US': 'Unit',
    'zh-CN': '单位',
    'zh-TW': '單位',
    'ja-JP': '単位',
    'ru-RU': 'Валюта',
    'uk-UA': 'Валюта',
  },
  otherCoins: {
    'en-US': 'Other (1,000+ coins on Trocador)',
    'zh-CN': '其他币种（Trocador 支持 1,000+）',
    'zh-TW': '其他幣種（Trocador 支援 1,000+）',
    'ja-JP': 'その他（Trocadorで1,000+通貨）',
    'ru-RU': 'Другая (1000+ монет на Trocador)',
    'uk-UA': 'Інша (1000+ монет на Trocador)',
  },
  youSend: {
    'en-US': 'Send',
    'zh-CN': '支付',
    'zh-TW': '支付',
    'ja-JP': '送金',
    'ru-RU': 'Отправка',
    'uk-UA': 'Надсилання',
  },
  estReceive: {
    'en-US': 'Est. receive',
    'zh-CN': '预计到账',
    'zh-TW': '預計到帳',
    'ja-JP': '受取目安',
    'ru-RU': 'К получению',
    'uk-UA': 'Орієнтовно',
  },
  rateLoading: {
    'en-US': 'Fetching live rates…',
    'zh-CN': '正在获取实时汇率…',
    'zh-TW': '正在取得即時匯率…',
    'ja-JP': 'レート取得中…',
    'ru-RU': 'Загрузка курсов…',
    'uk-UA': 'Завантаження курсів…',
  },
  rateUnavailable: {
    'en-US': 'Live rates unavailable — enter coin amount directly or pick on Trocador.',
    'zh-CN': '实时汇率暂不可用——可直接输入币种数量，或在 Trocador 页面选择。',
    'zh-TW': '即時匯率暫不可用——可直接輸入幣種數量，或在 Trocador 頁面選擇。',
    'ja-JP': 'レート取得失敗 — 通貨数量を直接入力するかTrocador側で指定してください。',
    'ru-RU': 'Курсы недоступны — введите сумму в монете или выберите на Trocador.',
    'uk-UA': 'Курси недоступні — введіть суму в монеті або оберіть на Trocador.',
  },
  rateNote: {
    'en-US': 'Spot estimate · final swap rate quoted on Trocador',
    'zh-CN': '参考现价估算 · 最终兑换汇率以 Trocador 为准',
    'zh-TW': '參考現價估算 · 最終兌換匯率以 Trocador 為準',
    'ja-JP': '参考レート · 最終レートはTrocador上で確定',
    'ru-RU': 'Оценка по споту · итоговый курс на Trocador',
    'uk-UA': 'Оцінка за спотом · підсумковий курс на Trocador',
  },
  minSwapHint: {
    'en-US': 'Trocador swaps usually require ~$3.50+',
    'zh-CN': 'Trocador 兑换通常需约 $3.50 以上',
    'zh-TW': 'Trocador 兌換通常需約 $3.50 以上',
    'ja-JP': 'Trocadorスワップは通常 $3.50 以上が必要です',
    'ru-RU': 'Для обмена на Trocador обычно нужно от ~$3.50',
    'uk-UA': 'Для обміну на Trocador зазвичай потрібно від ~$3.50',
  },
  chooseOnTrocador: {
    'en-US': 'Pick any of 1,000+ coins directly on Trocador checkout.',
    'zh-CN': '直接在 Trocador 结账页选择 1,000+ 种任意加密货币。',
    'zh-TW': '直接在 Trocador 結帳頁選擇 1,000+ 種任意加密貨幣。',
    'ja-JP': 'Trocadorの画面で1,000種類以上の通貨から直接選べます。',
    'ru-RU': 'Выберите любую из 1000+ монет прямо на странице Trocador.',
    'uk-UA': 'Оберіть будь-яку з 1000+ монет прямо на сторінці Trocador.',
  },
  refreshRates: {
    'en-US': 'Refresh rates',
    'zh-CN': '刷新汇率',
    'zh-TW': '重新整理匯率',
    'ja-JP': 'レートを更新',
    'ru-RU': 'Обновить курсы',
    'uk-UA': 'Оновити курси',
  },
  copyAddress: { 'en-US': 'Copy Address', 'zh-CN': '复制地址', 'zh-TW': '複製地址', 'ja-JP': 'アドレスをコピー', 'ru-RU': 'Копировать адрес', 'uk-UA': 'Скопіювати адресу' },
  showQr: { 'en-US': 'Show QR Code', 'zh-CN': '显示二维码', 'zh-TW': '顯示 QR 碼', 'ja-JP': 'QRコードを表示', 'ru-RU': 'Показать QR-код', 'uk-UA': 'Показати QR-код' },
  vnDesc: { 'en-US': 'An attempt at writing my own story.', 'zh-CN': '尝试写自己的故事。', 'zh-TW': '嘗試寫自己的故事。', 'ja-JP': '自分の物語を書く試み。', 'ru-RU': 'Попытка написать свою собственную историю.', 'uk-UA': 'Спроба написати свою власну історію.' },
  vnDemoTitle: { 'en-US': 'Demo', 'zh-CN': '演示', 'zh-TW': '演示', 'ja-JP': 'デモ', 'ru-RU': 'Демо', 'uk-UA': 'Демо' },
  vnDemoDesc: { 'en-US': "It's just a demo! Playable directly in your browser.", 'zh-CN': '这只是个演示！可以直接在浏览器中游玩。', 'zh-TW': '這只是個演示！可以直接在瀏覽器中遊玩。', 'ja-JP': 'ただのデモだよ！ブラウザでそのまま遊べます。', 'ru-RU': 'Это всего лишь демо-версия! Запускается прямо в браузере.', 'uk-UA': 'Це лише демо-версія! Запускається прямо в браузері.' },
  launch: { 'en-US': 'Launch', 'zh-CN': '启动', 'zh-TW': '啟動', 'ja-JP': '開始', 'ru-RU': 'Запустить', 'uk-UA': 'Запустити' },
  mirrorVercel: { 'en-US': 'Mirror - Vercel', 'zh-CN': '镜像 - Vercel', 'zh-TW': '鏡像 - Vercel', 'ja-JP': 'ミラー - Vercel', 'ru-RU': 'Зеркало - Vercel', 'uk-UA': 'Дзеркало - Vercel' },
  readStory: { 'en-US': 'Read The Fifty Yen Guide', 'zh-CN': '阅读《五十円引路人》', 'zh-TW': '閱讀《五十円引路人》', 'ja-JP': '物語を読む', 'ru-RU': 'Читать The Fifty Yen Guide', 'uk-UA': 'Читати The Fifty Yen Guide' },
  error404Title: { 'en-US': 'Page Not Found', 'zh-CN': '找不到页面', 'zh-TW': '找不到頁面', 'ja-JP': 'ページが見つかりません', 'ru-RU': 'Страница не найдена', 'uk-UA': 'Сторінку не знайдено' },
  error404Desc: { 'en-US': "Oops! The page you're looking for doesn't exist or has been moved.", 'zh-CN': '哎呀！您寻找的页面不存在或已被移动。', 'zh-TW': '哎呀！您尋找的頁面不存在或已被移動。', 'ja-JP': 'お探しのページは存在しないか移動しました。', 'ru-RU': 'Упс! Страница не существует или была перемещена.', 'uk-UA': 'Ой! Сторінка не існує або була переміщена.' },
  backToHome: { 'en-US': 'Back to Home', 'zh-CN': '返回首页', 'zh-TW': '返回首頁', 'ja-JP': 'ホームへ戻る', 'ru-RU': 'На главную', 'uk-UA': 'На головну' },
  goBack: { 'en-US': 'Go Back', 'zh-CN': '返回上一页', 'zh-TW': '返回上一頁', 'ja-JP': '戻る', 'ru-RU': 'Назад', 'uk-UA': 'Назад' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;

export function t(key: UiKey, lang: Lang): string {
  return pickLang(UI[key], lang);
}

export function formatDate(date: string, lang: Lang): string {
  if (date.startsWith('1970')) {
    return pickLang(
      { 'en-US': 'Pinned', 'zh-CN': '置顶', 'zh-TW': '置頂', 'ja-JP': '固定', 'ru-RU': 'Закреплено', 'uk-UA': 'Закріплено' },
      lang
    );
  }
  const d = new Date(`${date}T00:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric' }).format(d);
}
