import fs from 'node:fs';
import path from 'node:path';

const i18nDir = path.resolve('src/i18n');
const files = fs.readdirSync(i18nDir).filter((f) => f.endsWith('.json'));

if (!files.includes('en.json') || !files.includes('ar.json')) {
  console.error('Missing required en.json or ar.json in src/i18n/');
  process.exit(1);
}

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) {
      keys.push(`${next}[len:${v.length}]`);
      v.forEach((item, idx) => {
        if (item && typeof item === 'object') {
          keys.push(...collectKeys(item, `${next}[${idx}]`));
        }
      });
    } else if (v && typeof v === 'object') {
      keys.push(...collectKeys(v, next));
    } else {
      keys.push(next);
    }
  }
  return keys;
}

const baseline = JSON.parse(fs.readFileSync(path.join(i18nDir, 'en.json'), 'utf8'));
const baselineKeys = new Set(collectKeys(baseline));
let failed = false;

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(i18nDir, file), 'utf8'));
  const keys = new Set(collectKeys(data));
  for (const k of baselineKeys) {
    if (!keys.has(k)) {
      console.error(`[i18n] ${file} is missing key: ${k}`);
      failed = true;
    }
  }
  for (const k of keys) {
    if (!baselineKeys.has(k)) {
      console.error(`[i18n] ${file} has extra key not in en.json: ${k}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`[i18n] Parity verified across ${files.length} locale files (${baselineKeys.size} keys).`);
