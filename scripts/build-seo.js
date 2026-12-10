#!/usr/bin/env node
/**
 * build-seo.js — regenerates the crawler-friendly (non-JS) content of the portfolio.
 *
 *   node scripts/build-seo.js
 *
 * Reads the data files in assets/js and rewrites the blocks between the
 * <!-- SEO:... :START --> / <!-- SEO:... :END --> markers in the HTML pages:
 *   - projects.html    : JSON-LD ItemList of all projects + <noscript> project list
 *   - experience.html  : <noscript> experience & education list
 *   - credentials.html : <noscript> awards & certificates list
 * and writes sitemap.xml. Run it again whenever projects-data.js,
 * experience-data.js or credentials-data.js change. No dependencies.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BASE = 'https://lioneljevon-portofolio.vercel.app';

const load = (file, name) =>
  new Function(fs.readFileSync(path.join(ROOT, 'assets/js', file), 'utf8') + `;return ${name};`)();

const PROJECTS = load('projects-data.js', 'PROJECTS_DATA');
const EXPERIENCE = load('experience-data.js', 'EXPERIENCE_DATA');
const CREDENTIALS = load('credentials-data.js', 'CREDENTIALS_DATA');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ID = (v) => (v && typeof v === 'object' ? v.id : v);

function replaceBlock(html, tag, content) {
  const re = new RegExp(`(<!-- SEO:${tag}:START -->)[\\s\\S]*?(<!-- SEO:${tag}:END -->)`);
  if (!re.test(html)) throw new Error(`Marker SEO:${tag} not found`);
  return html.replace(re, (_, a, b) => `${a}\n${content}\n  ${b}`);
}

function writePage(file, tag, content) {
  const p = path.join(ROOT, file);
  const raw = fs.readFileSync(p, 'utf8');
  const crlf = raw.includes('\r\n');
  let html = replaceBlock(raw.replace(/\r\n/g, '\n'), tag, content);
  if (crlf) html = html.replace(/\n/g, '\r\n');
  fs.writeFileSync(p, html);
}

// ---------- projects ----------
const APP_TYPE = { web: 'WebApplication', mobile: 'MobileApplication', desktop: 'DesktopApplication' };

const itemList = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE}/projects.html#page`,
  url: `${BASE}/projects.html`,
  name: 'Proyek Software — Lionel Jevon',
  inLanguage: 'id',
  author: { '@id': `${BASE}/#person` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, i) => {
      const app = {
        '@type': 'SoftwareApplication',
        name: p.title,
        description: ID(p.summary),
        applicationCategory: APP_TYPE[p.category] || 'SoftwareApplication',
        keywords: p.tech.join(', '),
        url: `${BASE}/projects.html#${p.id}`,
        author: { '@id': `${BASE}/#person` },
      };
      if (p.award) app.award = p.award;
      return { '@type': 'ListItem', position: i + 1, item: app };
    }),
  },
};
const jsonld = `  <script type="application/ld+json">\n${JSON.stringify(itemList, null, 2)}\n  </script>`;
writePage('projects.html', 'JSONLD', jsonld);

const projectsNoscript = `  <noscript>
    <section class="max-w-6xl mx-auto px-5 lg:px-8 pt-32 pb-8">
      <p><strong>Daftar Proyek</strong></p>
      <ul>
${PROJECTS.map(
  (p) => `        <li><strong>${esc(p.title)}</strong> — ${esc(ID(p.summary))} (${esc(p.tech.join(', '))})</li>`
).join('\n')}
      </ul>
    </section>
  </noscript>`;
writePage('projects.html', 'NOSCRIPT', projectsNoscript);

// ---------- experience ----------
const join = (a) => (Array.isArray(a) ? a.join(' ') : a || '');
const expItems = [
  ...EXPERIENCE.tech.map((e) => `<li><strong>${esc(ID(e.role))}</strong>, ${esc(e.company)} (${esc(ID(e.period))}). ${esc(join(ID(e.bullets)))}</li>`),
  ...EXPERIENCE.leadership.flatMap((e) =>
    e.items
      ? e.items.map((s) => `<li><strong>${esc(ID(s.title))}</strong> (${esc(ID(s.period))}). ${esc(ID(s.desc) || '')}</li>`)
      : [`<li><strong>${esc(ID(e.role))}</strong>, ${esc(ID(e.organization) || '')} (${esc(ID(e.period))}). ${esc(ID(e.description) || join(ID(e.bullets)))}</li>`]
  ),
  ...EXPERIENCE.education.map((e) => `<li><strong>${esc(e.institution)}</strong> — ${esc(ID(e.major))} (${esc(ID(e.period))})${e.gpa ? ', IPK ' + esc(e.gpa) : ''}. ${esc(ID(e.description) || '')}</li>`),
];
writePage('experience.html', 'NOSCRIPT', `  <noscript>
    <section class="max-w-6xl mx-auto px-5 lg:px-8 pt-32 pb-8">
      <p><strong>Pengalaman, Organisasi &amp; Pendidikan</strong></p>
      <ul>
${expItems.map((l) => '        ' + l).join('\n')}
      </ul>
    </section>
  </noscript>`);

// ---------- credentials ----------
const credItems = [
  ...CREDENTIALS.awards.map((a) => `<li><strong>${esc(ID(a.title))}</strong> (${esc(a.year)}, ${esc(ID(a.team))}). ${esc(ID(a.description))}</li>`),
  ...CREDENTIALS.certificates.map((c) => `<li><strong>${esc(ID(c.title))}</strong> — ${esc(c.issuer)} (${esc(ID(c.date))}). ${esc(ID(c.description))}</li>`),
];
writePage('credentials.html', 'NOSCRIPT', `  <noscript>
    <section class="max-w-6xl mx-auto px-5 lg:px-8 pt-32 pb-8">
      <p><strong>Prestasi, Kompetisi &amp; Sertifikasi</strong></p>
      <ul>
${credItems.map((l) => '        ' + l).join('\n')}
      </ul>
    </section>
  </noscript>`);

// ---------- sitemap ----------
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/projects.html', '/experience.html', '/credentials.html'];
fs.writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url>\n    <loc>${BASE}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n') +
    `\n</urlset>\n`
);

console.log(`SEO build done: ${PROJECTS.length} projects, ${expItems.length} experience items, ${credItems.length} credentials, sitemap.xml`);
