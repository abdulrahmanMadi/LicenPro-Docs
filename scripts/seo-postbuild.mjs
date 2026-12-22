// Runs after `npm run build` on the prerendered pages. Gives every page its own title, description, canonical address,
// link preview and structured data, all taken from the page's own heading and lead text, and writes sitemap.xml and
// 404.html. Nothing to keep up by hand: a new page is picked up by itself.
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ORIGIN = 'https://docs.licenpro.tech';
const out = 'dist/LicenPro-Docs/browser';
const IMAGE = 'https://www.licenpro.tech/assets/seo/licenpro-og.png';

const plain = (html) =>
  html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
const attr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** At most `max` characters, ending at a sentence when one fits, else at a word. */
function clip(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '));
  return sentence > 70 ? cut.slice(0, sentence + 1) : `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–—-]$/, '')}…`;
}

function pages(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? pages(join(dir, e.name)) : e.name === 'index.html' ? [join(dir, e.name)] : []
  );
}

if (!existsSync(out)) throw new Error(`${out} is missing: did the build output folder change?`);
const urls = [];
const titles = new Map();

for (const file of pages(out)) {
  const path = `/${relative(out, file).replace(/\\/g, '/').replace(/\/?index\.html$/, '')}`;
  let html = readFileSync(file, 'utf8');
  if (/http-equiv="refresh"/i.test(html)) continue; // an old address that only forwards

  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (!h1) throw new Error(`${path} has no <h1>`);
  const heading = plain(h1[1]);
  const after = html.slice(h1.index + h1[0].length);
  const lead = after.match(/<(p|div)[^>]*class="[^"]*\blead\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/)?.[2] ?? after.match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
  const description = clip(plain(lead));
  if (description.length < 25) throw new Error(`${path} has no text to describe it ("${description}")`);

  const isHome = path === '/';
  const is404 = path === '/404';
  const title = isHome ? 'LicenPro Docs: Software Licensing Guides and API' : `${heading} | LicenPro Docs`;
  const url = ORIGIN + path;
  const data = {
    '@context': 'https://schema.org',
    '@type': isHome ? 'WebSite' : 'TechArticle',
    ...(isHome ? { name: 'LicenPro Docs' } : { headline: heading }),
    description,
    url,
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: 'LicenPro', url: 'https://www.licenpro.tech/' },
  };
  const head = is404
    ? '<meta name="robots" content="noindex">'
    : `<meta name="robots" content="index, follow"><link rel="canonical" href="${url}">` +
      `<meta property="og:url" content="${url}"><meta property="og:site_name" content="LicenPro Docs"><meta name="twitter:card" content="summary_large_image">` +
      `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

  html = html
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${attr(title)}</title>`)
    .replace(/\s*<meta name="(robots|keywords)"[^>]*>/g, '')
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${attr(description)}">`)
    .replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${attr(title)}">`)
    .replace(/<meta property="og:description"[^>]*>/, () => `<meta property="og:description" content="${attr(description)}">`)
    .replace(/<meta property="og:image"[^>]*>/, () => `<meta property="og:image" content="${IMAGE}">`)
    .replace('</head>', () => `${head}</head>`);

  if (is404) {
    writeFileSync(join(out, '404.html'), html);
    rmSync(join(out, '404'), { recursive: true });
    continue;
  }
  if (titles.has(title)) throw new Error(`${path} and ${titles.get(title)} have the same title: ${title}`);
  titles.set(title, path);
  urls.push(url);
  writeFileSync(file, html);
}

if (!existsSync(join(out, '404.html'))) throw new Error('404.html was not written');
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`
);
console.log(`SEO: ${urls.length} pages, sitemap.xml and 404.html written`);
