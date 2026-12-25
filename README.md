# Hanjo Mei's Cyber Crib (`hanjomei.dpdns.org`)

Static multilingual personal website built with **Astro 5** and **MDUI v2** (Material Design 3 / Material You).

Supports 6 languages: `en-US` (default `/`), `ja-JP` (`/ja-jp/`), `ru-RU` (`/ru-ru/`), `uk-UA` (`/uk-ua/`), `zh-CN` (`/zh-cn/`), `zh-TW` (`/zh-tw/`).

---

## Commands & Deployment

```powershell
npm install          # install dependencies
npm run dev          # local preview at http://127.0.0.1:4321/
npm run build        # generate static site into dist/
npm run preview      # preview the built dist/ locally
```

### Deploying to Serv00 (or any static host)

1. Keep the website type on Serv00 set to **PHP** (*Standard PHP website with static files support*) — no Node.js server is needed.
2. Run `npm run build` locally.
3. Upload everything inside `dist/` to `/usr/home/<user>/domains/hanjomei.dpdns.org/public_html/`.
   - **Keep your existing `files/` folder untouched** on the server (it is not tracked in git).
   - If `visual_novel/` is already on the server and unchanged, you can skip re-uploading `dist/visual_novel/`.
4. In Serv00 **WWW Websites → Details → Error pages**, set `404` to `/404.html`.

---

## How to Use the Blog

Blog posts live in `src/blog-content/` and are compiled at build time by `src/lib/blog.ts`.

### 1. Create a new post folder

Create a folder named after your URL slug (lowercase letters, numbers, hyphens):

```text
src/blog-content/
└── my-new-post/
    ├── metadata.json      # required
    ├── post_en-US.md      # at least one language file required
    ├── post_zh-CN.md      # optional
    ├── post_zh-TW.md      # optional
    ├── post_ja-JP.md      # optional
    ├── post_ru-RU.md      # optional
    └── post_uk-UA.md      # optional
```

- **URL:** `/blog/my-new-post/` (and `/<lang>/blog/my-new-post/`).
- **Drafts:** Prefix the folder name with `_` (e.g. `_wip-post/`) to hide it from the site and build.

### 2. Write `metadata.json`

```json
{
  "title": {
    "en-US": "My New Post",
    "zh-CN": "我的新文章",
    "zh-TW": "我的新文章",
    "ja-JP": "新しい記事"
  },
  "description": {
    "en-US": "Short one-line summary shown on the blog card and link previews.",
    "zh-CN": "显示在博客卡片和链接预览中的简短摘要。"
  },
  "date": "2026-12-26",
  "tags": ["thoughts", "notes"]
}
```

- **Sorting:** Posts are sorted newest-first by `date` (`YYYY-MM-DD`).
- **Pinned / guide posts:** Set `"date": "1970-01-01"` — it displays as **Pinned** and stays at the bottom of the list (like `hello-world`).
- **Missing languages are fine:** You do **not** have to translate every language. Automatic fallback order:
  - `zh-TW` → `zh-CN` → `en-US`
  - `zh-CN` → `zh-TW` → `en-US`
  - `uk-UA` → `ru-RU` → `en-US`
  - `ru-RU` → `uk-UA` → `en-US`
  - Others → `en-US` (then first available language)
  - When a fallback language is shown, the page automatically displays a notice banner and language switcher chips.

### 3. Write Markdown (`post_<lang>.md`)

Supported features:
- **GitHub Flavored Markdown (GFM):** tables, task lists, strikethrough, fenced code blocks, autolinks.
- **KaTeX math:** inline `$E = mc^2$` and display blocks `$$...$$`.
- **Automatic Table of Contents:** Any post with 2 or more `##` / `###` headings gets a sticky desktop TOC sidebar and a collapsible mobile TOC automatically.
- **Read time:** Calculated automatically for both CJK characters and Latin/Cyrillic words.

### 4. Add a thumbnail or inline images

Put post images in `public/images/blog/<slug>/`:

```text
public/images/blog/
└── my-new-post/
    ├── thumb.webp         # optional cover thumbnail (thumb.webp / .png / .jpg / .jpeg)
    └── diagram.png        # inline image
```

- **`thumb.*`** is picked up automatically for the blog list card and Open Graph / social preview image.
- **Inline images** can use a simple relative path in Markdown — `![Diagram](diagram.png)` is automatically rewritten to `/images/blog/my-new-post/diagram.png`.

---

## How to Use the Wishlist

The wishlist is driven by a single JSON file: **`src/data/wishlist.json`**.

### Item schema

```json
{
  "items": [
    {
      "title": "Item Name",
      "description": "Short description.\nUse \\n for line breaks.",
      "priority": "medium",
      "price": "$199.99/mo",
      "link": "https://example.com/product",
      "added_date": "2026-12-26",
      "fulfilled": false
    }
  ]
}
```

### Field reference

| Field | Values / Format | Notes |
| --- | --- | --- |
| `title` | String | Card heading |
| `description` | String | Supports `\n` line breaks (`white-space: pre-line`) |
| `priority` | `"high"` \| `"medium"` \| `"low"` | Controls badge color and the **High Priority** filter/counter |
| `price` | String | Displayed as-is (e.g. `"$7,639"`, `"$200/mo"`, `"Any (ᗜˬᗜ)"`). Numeric digits from unfulfilled items are summed into **Total Price** (non-numeric strings count as `$0`) |
| `link` | URL, `"internal:<path>"`, or `""` | External `https://...` opens in a new tab; `"internal:donate"` links to the localized `/donate/` page; `""` hides the button |
| `added_date` | String | Displayed beside the price (e.g. `"2026-12-26"`) |
| `fulfilled` | `true` \| `false` | `true` dims the card, adds a checkmark, moves it to **Fulfilled**, and excludes its price from **Total Price** |

After editing `src/data/wishlist.json` (or any blog post), run `npm run build` and upload the updated `dist/`.

---

## Other Content Files

- **Projects, socials, donation addresses (XMR / TAO / AnonPay), About terminal text:** `src/lib/data.ts`
- **UI translations (all 6 languages):** `src/lib/i18n.ts`
- **Home hero & card artwork:** `public/images/art/` (wired in `src/pages/[...lang]/index.astro`, `src/lib/data.ts`, `src/pages/[...lang]/visual-novel.astro`)
- **Custom config file served at `/config.cfg`:** `public/config.cfg`
