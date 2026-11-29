// Downloads WRI's Aqueduct 4.0 country rankings (the keyless zip linked from
// https://www.wri.org/data/aqueduct-40-country-rankings and from the WRI open
// data portal, datasets.wri.org), plus the pages that give the licence, the
// data dictionary and the methodology (technical note), into archive/.
// Each file is recorded with its URL, size and SHA-256 in archive/sources.json.
// Run from the dataset root: node scripts/fetch.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const UA = 'datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)';
const FILES = [
  // path under archive/, url
  ['source/aqueduct-4-0-country-rankings.zip', 'https://files.wri.org/aqueduct/aqueduct-4-0-country-rankings.zip'],
  ['source/aqueduct-40-technical-note.pdf', 'https://files.wri.org/d8/s3fs-public/2023-08/aqueduct-40-technical-note.pdf'],
  ['pages/wri-aqueduct-40-country-rankings.html', 'https://www.wri.org/data/aqueduct-40-country-rankings'],
  ['pages/datasets-wri-org-package.json', 'https://datasets.wri.org/api/3/action/package_show?id=aqueduct-40-current-and-future-country-rankings'],
  ['pages/data_dictionary_country-rankings.md', 'https://raw.githubusercontent.com/wri/Aqueduct40/master/data_dictionary_country-rankings.md'],
  ['pages/wri-open-data-commitment.html', 'https://www.wri.org/data/open-data-commitment'],
  ['pages/wri-general-terms-of-use.html', 'https://www.wri.org/about/legal/general-terms-use'],
];

mkdirSync('archive/source', { recursive: true });
mkdirSync('archive/pages', { recursive: true });
const files = [];
for (const [name, url] of FILES) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  let buf = Buffer.from(await res.arrayBuffer());
  // Redactions (see PROVENANCE): Drupal per-page tokens in WRI's HTML, and the
  // maintainer's email address in the portal's metadata record.
  if (name.endsWith('.html')) buf = Buffer.from(buf.toString('utf8')
    .replace(/(data-contextual-token=")[^"]*/g, '$1REDACTED')
    .replace(/("theme_token":")[^"]*/g, '$1REDACTED')
    .replace(/("permissionsHash":")[^"]*/g, '$1REDACTED'));
  if (name.endsWith('.json')) {
    const strip = o => Array.isArray(o) ? o.map(strip) : o && typeof o === 'object'
      ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, /email/i.test(k) ? '' : strip(v)])) : o;
    buf = Buffer.from(JSON.stringify(strip(JSON.parse(buf.toString('utf8'))), null, 1) + '\n');
  }
  writeFileSync(`archive/${name}`, buf);
  files.push({ name, url, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex') });
  console.log(name, buf.length);
  await new Promise(r => setTimeout(r, 1500));
}
writeFileSync('archive/sources.json', JSON.stringify({ retrieved: new Date().toISOString().slice(0, 10), files }, null, 2) + '\n');
