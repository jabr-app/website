import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const requiredFiles = [
  'index.html',
  '404.html',
  'ar/index.html',
  'en/index.html',
  'ar/privacy/index.html',
  'en/privacy/index.html',
  'ar/download/index.html',
  'en/download/index.html',
  'ar/changelog/index.html',
  'en/changelog/index.html',
  '_headers',
  '_redirects',
  'robots.txt',
  'llms.txt',
  'sitemap-index.xml',
  '.well-known/assetlinks.json',
];

let failed = false;
for (const rel of requiredFiles) {
  if (!fs.existsSync(path.join(distDir, rel))) {
    console.error(`[audit] Missing required output file: ${rel}`);
    failed = true;
  }
}

const MAX_CF_BYTES = 25 * 1024 * 1024;
let totalBytes = 0;
let fileCount = 0;
let allHtml = '';

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else {
      fileCount += 1;
      const size = fs.statSync(full).size;
      totalBytes += size;
      if (size > MAX_CF_BYTES) {
        console.error(`[audit] Exceeds 25 MiB Cloudflare Pages limit: ${full} (${size} bytes)`);
        failed = true;
      }
      if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(full, 'utf8');
        allHtml += html;
        if (/fonts\.googleapis\.com|fonts\.gstatic\.com|googletagmanager\.com|google-analytics\.com/i.test(html)) {
          console.error(`[audit] External tracker or font CDN detected in ${full}`);
          failed = true;
        }
        const ldMatches = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi);
        for (const match of ldMatches) {
          try {
            const parsed = JSON.parse(match[1]);
            if (!parsed['@context'] || (!parsed['@type'] && !Array.isArray(parsed['@graph']))) {
              console.error(`[audit] Invalid JSON-LD structure in ${full}`);
              failed = true;
            }
          } catch (err) {
            console.error(`[audit] Malformed JSON-LD in ${full}: ${err.message}`);
            failed = true;
          }
        }
      }
    }
  }
}

walk(distDir);

// Verify zero orphaned/unused images in dist/brand and dist/screens
for (const file of fs.readdirSync(path.join(distDir, 'brand'))) {
  if (!allHtml.includes(`/brand/${file}`)) {
    console.error(`[audit] Unused image in dist/brand: ${file}`);
    failed = true;
  }
}
const screenLocales = ['en', 'ar'];
const screenIdMap = {};
for (const loc of screenLocales) {
  const locDir = path.join(distDir, 'screens', loc);
  if (!fs.existsSync(locDir)) {
    console.error(`[audit] Missing localized screenshot folder: dist/screens/${loc}`);
    failed = true;
    continue;
  }
  const ids = new Set(
    fs.readdirSync(locDir).map((f) => f.replace(/(-1x|-2x)?\.(avif|webp|jpg)$/i, ''))
  );
  screenIdMap[loc] = ids;

  const locIndexPath = path.join(distDir, loc, 'index.html');
  const locHtml = fs.existsSync(locIndexPath) ? fs.readFileSync(locIndexPath, 'utf8') : '';
  const wrongLoc = loc === 'ar' ? 'en' : 'ar';
  if (locHtml.includes(`/screens/${wrongLoc}/`)) {
    console.error(`[audit] Cross-locale screenshot leak detected in ${loc}/index.html`);
    failed = true;
  }
  for (const id of ids) {
    if (!locHtml.includes(`/screens/${loc}/${id}`) && !locHtml.includes(`data-id="${id}"`)) {
      console.error(`[audit] Unused screenshot in dist/screens/${loc}: ${id}`);
      failed = true;
    }
  }
}

if (screenIdMap.en && screenIdMap.ar) {
  for (const id of screenIdMap.en) {
    if (!screenIdMap.ar.has(id)) {
      console.error(`[audit] Screenshot "${id}" missing in dist/screens/ar`);
      failed = true;
    }
  }
  for (const id of screenIdMap.ar) {
    if (!screenIdMap.en.has(id)) {
      console.error(`[audit] Screenshot "${id}" missing in dist/screens/en`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);

const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);
console.log(`[audit] Passed: ${fileCount} files, ${totalMb} MiB total, zero external trackers, all Cloudflare edge files present.`);
