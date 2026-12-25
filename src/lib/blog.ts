import fs from 'node:fs';
import path from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import type { Lang } from './i18n';

interface RawMeta {
  title: Partial<Record<Lang, string>>;
  description: Partial<Record<Lang, string>>;
  date: string;
  tags: string[];
}

export interface BlogPost {
  slug: string;
  title: Partial<Record<Lang, string>>;
  description: Partial<Record<Lang, string>>;
  date: string;
  tags: string[];
  image?: string;
  availableLangs: Lang[];
  readMin: number;
  contents: Partial<Record<Lang, string>>;
}

const BLOG_ROOT = path.resolve(process.cwd(), 'src/blog-content');
const PUBLIC_BLOG_IMAGES = path.resolve(process.cwd(), 'public/images/blog');

function findPostThumb(slug: string): string | undefined {
  const dir = path.join(PUBLIC_BLOG_IMAGES, slug);
  if (!fs.existsSync(dir)) return undefined;
  for (const ext of ['webp', 'png', 'jpg', 'jpeg']) {
    const candidate = path.join(dir, `thumb.${ext}`);
    if (fs.existsSync(candidate)) return `/images/blog/${slug}/thumb.${ext}`;
  }
  return undefined;
}

function estimateReadMin(md: string): number {
  const cjk = (md.match(/[\u4e00-\u9fff\u3040-\u30ff]/g) || []).length;
  const words = (md.replace(/[\u4e00-\u9fff\u3040-\u30ff]/g, ' ').match(/\S+/g) || []).length;
  return Math.max(1, Math.round(cjk / 450 + words / 220));
}

let cachedPosts: BlogPost[] | null = null;

export function getAllPosts(): BlogPost[] {
  if (cachedPosts) return cachedPosts;
  if (!fs.existsSync(BLOG_ROOT)) return [];

  const dirs = fs
    .readdirSync(BLOG_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_'));

  const posts: BlogPost[] = [];

  for (const dir of dirs) {
    const slug = dir.name;
    const dirPath = path.join(BLOG_ROOT, slug);
    const metaPath = path.join(dirPath, 'metadata.json');
    if (!fs.existsSync(metaPath)) continue;

    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8')) as RawMeta;
    const files = fs.readdirSync(dirPath).filter((f) => /^post_.*\.md$/.test(f));
    const contents: Partial<Record<Lang, string>> = {};

    for (const file of files) {
      const m = file.match(/^post_(.+)\.md$/);
      if (!m) continue;
      const langCode = m[1] as Lang;
      contents[langCode] = fs.readFileSync(path.join(dirPath, file), 'utf-8');
    }

    const availableLangs = Object.keys(contents) as Lang[];
    const sample = contents['en-US'] || Object.values(contents)[0] || '';

    posts.push({
      slug,
      title: meta.title,
      description: meta.description,
      date: meta.date,
      tags: meta.tags || [],
      image: findPostThumb(slug),
      availableLangs,
      readMin: estimateReadMin(sample),
      contents,
    });
  }

  posts.sort((a, b) => {
    const aPinned = a.date.startsWith('1970');
    const bPinned = b.date.startsWith('1970');
    if (aPinned && !bPinned) return 1;
    if (!aPinned && bPinned) return -1;
    return b.date.localeCompare(a.date);
  });

  cachedPosts = posts;
  return posts;
}

export function resolvePostLang(post: BlogPost, requested: Lang): { lang: Lang; markdown: string; isFallback: boolean } {
  if (post.contents[requested]) {
    return { lang: requested, markdown: post.contents[requested]!, isFallback: false };
  }
  const order: Lang[] =
    requested === 'zh-TW'
      ? ['zh-CN', 'en-US']
      : requested === 'zh-CN'
        ? ['zh-TW', 'en-US']
        : requested === 'uk-UA'
          ? ['ru-RU', 'en-US']
          : requested === 'ru-RU'
            ? ['uk-UA', 'en-US']
            : ['en-US', 'zh-CN', 'zh-TW', 'ja-JP', 'ru-RU', 'uk-UA'];

  for (const cand of order) {
    if (post.contents[cand]) {
      return { lang: cand, markdown: post.contents[cand]!, isFallback: true };
    }
  }
  const first = post.availableLangs[0] || 'en-US';
  return { lang: first, markdown: post.contents[first] || '', isFallback: first !== requested };
}

export interface PostHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function stripHtmlTags(s: string): string {
  return s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export async function renderPostMarkdown(
  slug: string,
  rawMarkdown: string
): Promise<{ html: string; headings: PostHeading[] }> {
  // Rewrite relative image links like ![Alt](thumb.png) -> /images/blog/<slug>/thumb.png
  const rewritten = rawMarkdown.replace(
    /!\[([^\]]*)\]\((?!https?:\/\/|\/)([^)]+)\)/g,
    (_match, alt, relPath) => `![${alt}](/images/blog/${slug}/${relPath})`
  );

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeKatex)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(rewritten);

  const headings: PostHeading[] = [];
  const usedIds = new Map<string, number>();

  const html = String(file).replace(
    /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi,
    (_full, levelStr: string, attrs = '', inner: string) => {
      const level = Number(levelStr) as 2 | 3;
      const text = stripHtmlTags(inner);
      if (!text) return _full;
      const base = slugifyHeading(text) || `section-${headings.length + 1}`;
      const count = usedIds.get(base) || 0;
      usedIds.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count + 1}`;
      headings.push({ id, text, level });
      const cleanAttrs = attrs.replace(/\sid="[^"]*"/i, '');
      return `<h${level}${cleanAttrs} id="${id}">${inner}</h${level}>`;
    }
  );

  return { html, headings };
}
