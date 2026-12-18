import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const SITE_ORIGIN = 'https://tactical-scale.com';

const ROUTES = [
  { route: '/', outputPath: path.join(distDir, 'index.html') },
  { route: '/privacy', outputPath: path.join(distDir, 'privacy', 'index.html') },
  { route: '/terms', outputPath: path.join(distDir, 'terms', 'index.html') },
];

function escapeHtmlAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

try {
  const template = fs.readFileSync(templatePath, 'utf-8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Expected <div id="root"></div> placeholder in dist/index.html');
  }

  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  for (const { route, outputPath } of ROUTES) {
    const { html, title, description } = render(route);
    if (!html || html.trim().length === 0) {
      throw new Error(`Prerender produced empty HTML for route ${route}`);
    }

    const routeUrl = route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`;

    let pageHtml = template
      .replace(
        '<div id="root"></div>',
        () => `<div id="root" data-prerender-route="${route}">${html}</div>`
      )
      .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtmlText(title)}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta name="description" content="${escapeHtmlAttr(description)}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta property="og:url" content="${escapeHtmlAttr(routeUrl)}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta property="og:title" content="${escapeHtmlAttr(title)}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta property="og:description" content="${escapeHtmlAttr(description)}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta name="twitter:title" content="${escapeHtmlAttr(title)}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
        () => `<meta name="twitter:description" content="${escapeHtmlAttr(description)}" />`
      );

    if (pageHtml.includes('<div id="root"></div>')) {
      throw new Error(`Failed to inject prerendered markup for route ${route}`);
    }

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, pageHtml, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, outputPath)} (${pageHtml.length} bytes)`);
  }
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
