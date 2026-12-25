import type { Lang, Localized } from './i18n';
import { localePath } from './i18n';

export const EMAIL = 'hanjomei@hanjomei.dpdns.org';
export const HANDLE = 'not_hanjo_mei';

export const SEED_PRESETS = [
  { id: 'violet', name: 'M3 Purple', hex: '#6750A4' },
  { id: 'cobalt', name: 'Blue', hex: '#3B6090' },
  { id: 'teal', name: 'Teal', hex: '#006A6A' },
  { id: 'sage', name: 'Green', hex: '#4B662B' },
  { id: 'terracotta', name: 'Orange', hex: '#9A4523' },
  { id: 'rose', name: 'Rose', hex: '#984061' },
] as const;

export interface SocialLink {
  id: string;
  name: Localized;
  url: string;
  iconSvg?: string;
  materialIcon?: string;
}

export const SOCIALS: SocialLink[] = [
  { id: 'twitter', name: { 'en-US': 'X / Twitter' }, url: 'https://twitter.com/not_hanjo_mei', iconSvg: '/images/icons/x-twitter.svg' },
  { id: 'instagram', name: { 'en-US': 'Instagram' }, url: 'https://instagram.com/not_hanjo_mei', iconSvg: '/images/icons/instagram.svg' },
  {
    id: 'discord',
    name: { 'en-US': 'Discord Server', 'zh-CN': 'Discord服务器', 'zh-TW': 'Discord伺服器', 'ja-JP': 'Discordサーバー', 'ru-RU': 'Discord сервер', 'uk-UA': 'Discord сервер' },
    url: 'https://discord.gg/GGtAM42A4S',
    iconSvg: '/images/icons/discord.svg',
  },
  { id: 'youtube', name: { 'en-US': 'YouTube' }, url: 'https://youtube.com/@not_hanjo_mei', iconSvg: '/images/icons/youtube.svg' },
  { id: 'reality', name: { 'en-US': 'REALITY' }, url: 'https://reality.app/profile/be1378b4-5aa0-4534-b0be-2e7084c610e3', iconSvg: '/images/icons/reality.svg' },
  {
    id: 'bilibili',
    name: { 'en-US': 'Bilibili', 'zh-CN': '哔哩哔哩', 'zh-TW': '嗶哩嗶哩', 'ja-JP': 'ビリビリ' },
    url: 'https://space.bilibili.com/1838177170',
    iconSvg: '/images/icons/bilibili.svg',
  },
  { id: 'github', name: { 'en-US': 'GitHub' }, url: 'https://github.com/not-hanjo-mei', iconSvg: '/images/icons/github.svg' },
  {
    id: 'email',
    name: { 'en-US': 'Email', 'zh-CN': '发送电子邮件', 'zh-TW': '寄送電子郵件', 'ja-JP': 'メールを送る', 'ru-RU': 'Отправить письмо', 'uk-UA': 'Надіслати електронного листа' },
    url: `mailto:${EMAIL}`,
    materialIcon: 'mail',
  },
];

export interface ProjectLink {
  label: Localized;
  href?: string | ((lang: Lang) => string);
  icon?: string;
  external?: boolean;
  comingSoon?: boolean;
}

export interface Project {
  id: string;
  title: Localized;
  description: Localized;
  bgImage?: string;
  links: ProjectLink[];
}

// Verified working projects (compact copy across all 6 languages)
export const PROJECTS: Project[] = [
  {
    id: 'voiceweak',
    bgImage: '/images/art/proj-voiceweak.webp',
    title: {
      'en-US': 'voiceweak',
      'zh-CN': 'voiceweak',
      'zh-TW': 'voiceweak',
      'ja-JP': 'voiceweak',
      'ru-RU': 'voiceweak',
      'uk-UA': 'voiceweak',
    },
    description: {
      'en-US': 'Standalone pure-Go offline TTS engine — CLI, OpenAI-compatible API, TUI, native MD3 GUI, and Android.',
      'zh-CN': '独立、快速的纯 Go 离线 TTS 引擎——支持 CLI、OpenAI 兼容 API、TUI、原生 MD3 GUI 与 Android。',
      'zh-TW': '獨立、快速的純 Go 離線 TTS 引擎——支援 CLI、OpenAI 相容 API、TUI、原生 MD3 GUI 與 Android。',
      'ja-JP': '純Go製の高速オフラインTTSエンジン。CLI、OpenAI互換API、TUI、MD3 GUI、Androidに対応。',
      'ru-RU': 'Автономный оффлайн TTS-движок на чистом Go — CLI, OpenAI-совместимый API, TUI, MD3 GUI и Android.',
      'uk-UA': 'Автономний офлайн TTS-рушій на чистому Go — CLI, OpenAI-сумісний API, TUI, MD3 GUI та Android.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/voiceweak',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'ezyapper',
    title: {
      'en-US': 'EZyapper',
      'zh-CN': 'EZyapper',
      'zh-TW': 'EZyapper',
      'ja-JP': 'EZyapper',
      'ru-RU': 'EZyapper',
      'uk-UA': 'EZyapper',
    },
    description: {
      'en-US': 'A Discord group chatbot that sees, remembers, and may occasionally roast you. Written in Go.',
      'zh-CN': '一个看得见、记得住，偶尔还会吐槽你的 Discord 群聊机器人，用 Go 编写。',
      'zh-TW': '一個看得見、記得住，偶爾還會吐槽你的 Discord 群聊機器人，用 Go 編寫。',
      'ja-JP': '見て、覚えて、たまにツッコミも入れてくる Go 製の Discord グループチャットボット。',
      'ru-RU': 'Групповой Discord-бот на Go, который видит, помнит и иногда подкалывает.',
      'uk-UA': 'Груповий Discord-бот на Go, який бачить, пам’ятає і часом підколює.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/ezyapper',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'mt32-web',
    bgImage: '/images/art/proj-mt32.webp',
    title: {
      'en-US': 'MT-32 Web Player',
      'zh-CN': 'MT-32 网页播放器',
      'zh-TW': 'MT-32 網頁播放器',
      'ja-JP': 'MT-32 Web プレーヤー',
      'ru-RU': 'MT-32 Web Player',
      'uk-UA': 'MT-32 Web Player',
    },
    description: {
      'en-US': 'Static-site Roland MT-32 / CM-32L MIDI player powered by libmt32emu WASM, TinySoundFont, and a 3D panel.',
      'zh-CN': '纯静态 Roland MT-32 / CM-32L 网页 MIDI 播放器，内置 libmt32emu WASM、TinySoundFont 与 3D 面板。',
      'zh-TW': '純靜態 Roland MT-32 / CM-32L 網頁 MIDI 播放器，內建 libmt32emu WASM、TinySoundFont 與 3D 面板。',
      'ja-JP': 'libmt32emu WASM・TinySoundFont・3Dパネル搭載の Roland MT-32 / CM-32L 静的Web MIDIプレーヤー。',
      'ru-RU': 'Веб-плеер MIDI для Roland MT-32 / CM-32L на libmt32emu WASM, TinySoundFont и 3D-панели.',
      'uk-UA': 'Вебплеєр MIDI для Roland MT-32 / CM-32L на libmt32emu WASM, TinySoundFont та 3D-панелі.',
    },
    links: [
      {
        label: { 'en-US': 'View Website', 'zh-CN': '查看网站', 'zh-TW': '檢視網站', 'ja-JP': 'ウェブサイトを見る', 'ru-RU': 'Посмотреть сайт', 'uk-UA': 'Переглянути сайт' },
        href: 'https://not-hanjo-mei.github.io/mt32-web/',
        icon: 'open_in_new',
        external: true,
      },
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/mt32-web',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'gptsovits-v2pp-cpu',
    bgImage: '/images/art/vn-lab.webp',
    title: {
      'en-US': 'gptsovits-v2pp-cpu',
      'zh-CN': 'gptsovits-v2pp-cpu',
      'zh-TW': 'gptsovits-v2pp-cpu',
      'ja-JP': 'gptsovits-v2pp-cpu',
      'ru-RU': 'gptsovits-v2pp-cpu',
      'uk-UA': 'gptsovits-v2pp-cpu',
    },
    description: {
      'en-US': 'Native C++ x86-64 CPU-only inference engine for GPT-SoVITS v2ProPlus — no Python, no ONNX Runtime, no GPU.',
      'zh-CN': '原生 C++ x86-64 纯 CPU 的 GPT-SoVITS v2ProPlus 推理引擎——无需 Python、ONNX Runtime 或 GPU。',
      'zh-TW': '原生 C++ x86-64 純 CPU 的 GPT-SoVITS v2ProPlus 推理引擎——無需 Python、ONNX Runtime 或 GPU。',
      'ja-JP': 'Python・ONNX Runtime・GPU不要のネイティブC++ x86-64 CPU専用 GPT-SoVITS v2ProPlus 推論エンジン。',
      'ru-RU': 'Нативный C++ x86-64 CPU-движок инференса для GPT-SoVITS v2ProPlus без Python, ONNX и GPU.',
      'uk-UA': 'Нативний C++ x86-64 CPU-рушій інференсу для GPT-SoVITS v2ProPlus без Python, ONNX та GPU.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/gptsovits-v2pp-cpu',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'mocopi-toolkit',
    title: {
      'en-US': 'mocopi-toolkit',
      'zh-CN': 'mocopi-toolkit',
      'zh-TW': 'mocopi-toolkit',
      'ja-JP': 'mocopi-toolkit',
      'ru-RU': 'mocopi-toolkit',
      'uk-UA': 'mocopi-toolkit',
    },
    description: {
      'en-US': 'Toolkit for converting VMD+PMX and streaming BVH motion data to Sony mocopi for REALITY avatars.',
      'zh-CN': '用于转换 VMD+PMX 并向 Sony mocopi 串流 BVH 动捕数据以驱动 REALITY 形象的工具集。',
      'zh-TW': '用於轉換 VMD+PMX 並向 Sony mocopi 串流 BVH 動捕資料以驅動 REALITY 形象的工具集。',
      'ja-JP': 'VMD+PMX変換とBVHモーション送信でREALITYアバターを動かす Sony mocopi ツールキット。',
      'ru-RU': 'Набор утилит для конвертации VMD+PMX и стриминга BVH-движений в Sony mocopi для REALITY.',
      'uk-UA': 'Набір утиліт для конвертації VMD+PMX і стрімінгу BVH-рухів у Sony mocopi для REALITY.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/mocopi-toolkit',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'phantom-frida-magisk',
    title: {
      'en-US': 'Phantom Frida Magisk',
      'zh-CN': 'Phantom Frida Magisk',
      'zh-TW': 'Phantom Frida Magisk',
      'ja-JP': 'Phantom Frida Magisk',
      'ru-RU': 'Phantom Frida Magisk',
      'uk-UA': 'Phantom Frida Magisk',
    },
    description: {
      'en-US': 'Magisk / KernelSU / APatch module that runs anti-detection phantom-frida on boot.',
      'zh-CN': '在开机时自动运行反检测版 phantom-frida 的 Magisk / KernelSU / APatch 模块。',
      'zh-TW': '在開機時自動執行反偵測版 phantom-frida 的 Magisk / KernelSU / APatch 模組。',
      'ja-JP': '起動時にアンチ検知版 phantom-frida を実行する Magisk / KernelSU / APatch モジュール。',
      'ru-RU': 'Модуль Magisk / KernelSU / APatch для автозапуска phantom-frida с защитой от обнаружения.',
      'uk-UA': 'Модуль Magisk / KernelSU / APatch для автозапуску phantom-frida із захистом від виявлення.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/phantom-frida-magisk',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'yartat',
    title: {
      'en-US': 'YARTAT - Yet Another REALITY Auto Translation',
      'zh-CN': 'YARTAT - 又一个REALITY自动翻译工具',
      'zh-TW': 'YARTAT - 又一個REALITY自動翻譯工具',
      'ja-JP': 'YARTAT - もう一つのREALITY自動翻訳',
      'ru-RU': 'YARTAT - Ещё один автоматический переводчик для REALITY',
      'uk-UA': 'YARTAT - Ще один автоматичний перекладач для REALITY',
    },
    description: {
      'en-US': 'Real-time chat translation tool for the REALITY app, supporting multiple engines with a terminal UI.',
      'zh-CN': '强大的 REALITY 实时聊天翻译工具，支持多种翻译引擎与终端用户界面。',
      'zh-TW': '強大的 REALITY 即時聊天翻譯工具，支援多種翻譯引擎與終端使用者介面。',
      'ja-JP': '複数エンジンとTUIに対応した REALITY アプリ向けリアルタイム翻訳ツール。',
      'ru-RU': 'Инструмент перевода чата REALITY в реальном времени с несколькими движками и TUI.',
      'uk-UA': 'Інструмент перекладу чату REALITY у реальному часі з кількома рушіями та TUI.',
    },
    links: [
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/YARTAT',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'yahmei',
    title: {
      'en-US': 'YAH Mei, a friendly REALITY chatbot',
      'zh-CN': 'YAH Mei，一个友好的REALITY聊天机器人',
      'zh-TW': 'YAH Mei，一個友好的REALITY聊天機器人',
      'ja-JP': 'YAH Mei、フレンドリーなREALITYチャットボット',
      'ru-RU': 'YAH Mei, дружелюбный чат-бот REALITY',
      'uk-UA': 'YAH Mei, дружній чат-бот REALITY',
    },
    description: {
      'en-US': 'AI-powered automated chat system and digital presence for YAH Mei on REALITY live streams.',
      'zh-CN': '由半条命打造的 REALITY 直播间 AI 自动聊天机器人 YAH Mei。',
      'zh-TW': '由半条命打造的 REALITY 直播間 AI 自動聊天機器人 YAH Mei。',
      'ja-JP': '半条 命が制作した REALITY ライブ配信向け AI チャットボット YAH Mei。',
      'ru-RU': 'ИИ чат-бот YAH Mei для прямых трансляций в REALITY.',
      'uk-UA': 'ШІ чат-бот YAH Mei для прямих трансляцій у REALITY.',
    },
    links: [
      {
        label: { 'en-US': 'View Website', 'zh-CN': '查看网站', 'zh-TW': '檢視網站', 'ja-JP': 'ウェブサイトを見る', 'ru-RU': 'Посмотреть сайт', 'uk-UA': 'Переглянути сайт' },
        href: 'https://yahmei.hanjomei.dpdns.org/',
        icon: 'open_in_new',
        external: true,
      },
      {
        label: { 'en-US': 'View on GitHub', 'zh-CN': '在GitHub上查看', 'zh-TW': '在GitHub上查看', 'ja-JP': 'GitHubで見る', 'ru-RU': 'Смотреть на GitHub', 'uk-UA': 'Дивитися на GitHub' },
        href: 'https://github.com/not-hanjo-mei/RTAR',
        icon: 'code',
        external: true,
      },
    ],
  },
  {
    id: 'novel',
    bgImage: '/images/art/vn-rooftop.webp',
    title: {
      'en-US': 'Visual Novel',
      'zh-CN': '视觉小说',
      'zh-TW': '視覺小說',
      'ja-JP': '視覚小説',
      'ru-RU': 'Визуальные новеллы',
      'uk-UA': 'Візуальні новели',
    },
    description: {
      'en-US': 'An attempt at writing my own story — playable Ren\'Py web demo.',
      'zh-CN': '尝试写自己的故事——可在线游玩的 Ren\'Py 演示。',
      'zh-TW': '嘗試寫自己的故事——可線上遊玩的 Ren\'Py 演示。',
      'ja-JP': '自分の物語を書く試み。ブラウザで遊べる Ren\'Py デモ。',
      'ru-RU': 'Попытка написать свою собственную историю — веб-демо на Ren\'Py.',
      'uk-UA': 'Спроба написати свою власну історію — веб-демо на Ren\'Py.',
    },
    links: [
      {
        label: { 'en-US': 'Check it Out!', 'zh-CN': '查看', 'zh-TW': '查看', 'ja-JP': 'チェックする！', 'ru-RU': 'Посмотреть!', 'uk-UA': 'Перевірити!' },
        href: (lang) => localePath(lang, 'visual-novel'),
        icon: 'arrow_forward',
      },
    ],
  },
  {
    id: 'youtube',
    bgImage: '/images/art/sunset.webp',
    title: {
      'en-US': 'Live streaming on YouTube',
      'zh-CN': '在YouTube上进行直播',
      'zh-TW': '在 YouTube 上進行直播',
      'ja-JP': 'YouTubeでのライブ配信',
      'ru-RU': 'Стриминг на YouTube',
      'uk-UA': 'Стримінг на YouTube',
    },
    description: {
      'en-US': 'A collection of videos showcasing my random doodads. ✌︎(ツ)ɔ',
      'zh-CN': '展示我的随便什么玩意儿的视频集合。✌︎(ツ)ɔ',
      'zh-TW': '展示我隨興創作的影片集合。✌︎(ツ)ɔ',
      'ja-JP': '私のランダムな作品を集めたビデオのコレクションです。✌︎(ツ)ɔ',
      'ru-RU': 'Коллекция видео с моими случайными поделками. ✌︎(ツ)ɔ',
      'uk-UA': 'Колекція відео з моїми випадковими саморобками. ✌︎(ツ)ɔ',
    },
    links: [
      {
        label: { 'en-US': 'Watch Videos', 'zh-CN': '观看视频', 'zh-TW': '觀看影片', 'ja-JP': 'ビデオを見る', 'ru-RU': 'Смотреть видео', 'uk-UA': 'Дивитися відео' },
        href: 'https://www.youtube.com/@not_hanjo_mei',
        icon: 'play_circle',
        external: true,
      },
    ],
  },
];

export const XMR_DONATION = {
  symbol: 'XMR',
  address: '8BTXacN8vb3T6CEJQxmvwT6bx1Z5RzAGFBVKbfgD6eNwJUM8p24wXWk2F1LNEQpkk6MTAiEpBPFxa2VGk9TtzjFu3YNtsiv',
  qr: '/images/monero-qr.webp',
  anonPayName: 'Hanjo Mei',
  anonPayDescription: 'Donation',
};

export const TAO_DONATION = {
  symbol: 'TAO',
  address: '5GugPC8U8eMpVrhpGC9SxGSv224JYy5aijKSzSBUMcFoimvo',
  qr: '/images/bittensor-qr.webp',
};

export interface AnonPayCoin {
  id: string;
  ticker: string;
  network: string;
  label: string;
  cgId: string;
  cbSymbol: string;
  decimals: number;
}

// Verified Trocador AnonPay ticker_from / network_from pairs
export const ANONPAY_COINS: AnonPayCoin[] = [
  { id: 'btc-mainnet', ticker: 'btc', network: 'Mainnet', label: 'BTC · Bitcoin', cgId: 'bitcoin', cbSymbol: 'BTC', decimals: 6 },
  { id: 'btc-ln', ticker: 'btc', network: 'Lightning', label: 'BTC · Lightning', cgId: 'bitcoin', cbSymbol: 'BTC', decimals: 6 },
  { id: 'eth-erc20', ticker: 'eth', network: 'ERC20', label: 'ETH · Ethereum', cgId: 'ethereum', cbSymbol: 'ETH', decimals: 6 },
  { id: 'ltc-mainnet', ticker: 'ltc', network: 'Mainnet', label: 'LTC · Litecoin', cgId: 'litecoin', cbSymbol: 'LTC', decimals: 4 },
  { id: 'sol-mainnet', ticker: 'sol', network: 'Mainnet', label: 'SOL · Solana', cgId: 'solana', cbSymbol: 'SOL', decimals: 4 },
  { id: 'usdt-trc20', ticker: 'usdt', network: 'TRC20', label: 'USDT · TRC20', cgId: 'tether', cbSymbol: 'USDT', decimals: 2 },
  { id: 'usdt-erc20', ticker: 'usdt', network: 'ERC20', label: 'USDT · ERC20', cgId: 'tether', cbSymbol: 'USDT', decimals: 2 },
  { id: 'usdt-sol', ticker: 'usdt', network: 'SOL', label: 'USDT · Solana', cgId: 'tether', cbSymbol: 'USDT', decimals: 2 },
  { id: 'usdc-sol', ticker: 'usdc', network: 'SOL', label: 'USDC · Solana', cgId: 'usd-coin', cbSymbol: 'USDC', decimals: 2 },
  { id: 'usdc-base', ticker: 'usdc', network: 'base', label: 'USDC · Base', cgId: 'usd-coin', cbSymbol: 'USDC', decimals: 2 },
  { id: 'usdc-erc20', ticker: 'usdc', network: 'ERC20', label: 'USDC · ERC20', cgId: 'usd-coin', cbSymbol: 'USDC', decimals: 2 },
  { id: 'trx-mainnet', ticker: 'trx', network: 'Mainnet', label: 'TRX · TRON', cgId: 'tron', cbSymbol: 'TRX', decimals: 2 },
  { id: 'doge-mainnet', ticker: 'doge', network: 'Mainnet', label: 'DOGE · Dogecoin', cgId: 'dogecoin', cbSymbol: 'DOGE', decimals: 2 },
  { id: 'bnb-bep20', ticker: 'bnb', network: 'BEP20', label: 'BNB · BSC (BEP20)', cgId: 'binancecoin', cbSymbol: 'BNB', decimals: 4 },
  { id: 'zec-shielded', ticker: 'zec', network: 'Shielded', label: 'ZEC · Zcash (Shielded)', cgId: 'zcash', cbSymbol: 'ZEC', decimals: 4 },
  { id: 'xrp-mainnet', ticker: 'xrp', network: 'Mainnet', label: 'XRP · Ripple', cgId: 'ripple', cbSymbol: 'XRP', decimals: 2 },
  { id: 'ada-mainnet', ticker: 'ada', network: 'Mainnet', label: 'ADA · Cardano', cgId: 'cardano', cbSymbol: 'ADA', decimals: 2 },
];

export const ABOUT_RESCUE_LINES = `−−−エラー発生−−−
----Booting into Rescue Mode----`;

export const ABOUT_TERMINAL_TEXT = `login as Мэй
Welcome to Soviet Leninux 13 "Tripoloski"!
MayPC > cat config.cfg
gender=armed_helikopter
en_us=true
zh_cn=真
ja_jp=否
ru_ru=нет
games=Earth_Online
status=keep_breathing
#世界是你們的，也是我們的，但是歸根結底是你們的。你們青年人朝氣蓬勃，正在興旺時期，好像早晨八九點鐘的太陽。希望寄託在你們身上。
#這是最後的鬥爭，團結起來到明天，英特納雄耐爾就一定要實現！
#yt@not_hanjo_mei
#ig=dc=X=not_hanjo_mei 「λ」
MayPC > sudo rm -rf /*
[sudo] password for Мэй: 
Permission denied: Nice try, comrade.
This incident will be reported to the KGB.
MayPC > `;
