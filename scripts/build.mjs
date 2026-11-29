// Build the tidy CSVs from WRI's Aqueduct 4.0 country rankings workbook.
// Input: archive/source/aqueduct-4-0-country-rankings.zip (as downloaded by scripts/fetch.mjs).
// Output: data/baseline.csv and data/future-water-stress.csv.
// Run from the dataset root: node scripts/build.mjs
import { writeFileSync } from 'node:fs';
import { readSheet, zipEntry } from './xlsx.mjs';

const ZIP = 'archive/source/aqueduct-4-0-country-rankings.zip';
const XLSX = 'Aqueduct40_rankings_download_Y2023M07D05/Aqueduct40_rankings_download_Y2023M07D05.xlsx';
const wb = zipEntry(ZIP, XLSX);

const INDICATOR = { bws: 'water_stress', drr: 'drought_risk', rfr: 'riverine_flood_risk' };
const WEIGHT = { Tot: 'total', Dom: 'domestic', Ind: 'industrial', Irr: 'irrigation', Liv: 'livestock', One: 'none', Pop: 'population' };
const SCENARIO = { opt: 'optimistic', bau: 'business_as_usual', pes: 'pessimistic' };

// Three territories have an empty name_0 in WRI's workbook (all their rows are NoData); names from GADM 3.6.
const MISSING_NAME = { KIR: 'Kiribati', MCO: 'Monaco', MHL: 'Marshall Islands' };
// Names stored double-encoded in the workbook (UTF-8 read as Latin-1), e.g. "SÃ£o TomÃ©": decode once.
const fixName = (code, name) => {
  if (name === '' && MISSING_NAME[code]) return MISSING_NAME[code];
  if (/Ã|Â/.test(name)) return Buffer.from(name, 'latin1').toString('utf8');
  return name;
};

const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); };

function rowsOf(sheet) {
  const rows = readSheet(wb, sheet);
  const head = rows[0];
  return rows.slice(1).filter(r => r.length && r[0] !== '').map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

// A value is "no data" when WRI's cat is -9999 or the row is blank (four drought-risk rows).
function values(r, key) {
  const nodata = r.cat === -9999 || r.cat === '';
  if (nodata) {
    check(r.score === -9999 || r.score === '', `${key}: no-data row with score ${r.score}`);
    return { score: '', category: '', label: '', rank: '' };
  }
  check(typeof r.score === 'number' && r.score >= 0 && r.score <= 5, `${key}: score ${r.score} outside 0-5`);
  check(Number.isInteger(r.cat) && r.cat >= 0 && r.cat <= 4, `${key}: category ${r.cat}`);
  // WRI's categories are score bands: 0-1, 1-2, 2-3, 3-4, 4-5.
  check(Math.min(4, Math.floor(r.score)) === r.cat, `${key}: score ${r.score} not in category ${r.cat}`);
  check(typeof r.score_ranked === 'number' && r.score_ranked >= 1, `${key}: rank ${r.score_ranked}`);
  return { score: r.score, category: r.cat, label: r.label, rank: r.score_ranked };
}

const csv = (rows, cols) => [cols.join(','), ...rows.map(r => cols.map(c => {
  const v = r[c] ?? '';
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}).join(','))].join('\n') + '\n';

// Baseline
const base = rowsOf('country_baseline').map(r => {
  const country_code = r.gid_0;
  const key = `${r.gid_0}/${r.indicator_name}/${r.weight}`;
  check(INDICATOR[r.indicator_name], `${key}: unknown indicator`);
  check(WEIGHT[r.weight], `${key}: unknown weight`);
  return {
    country_code, country: fixName(country_code, r.name_0), un_region: r.un_region, wb_region: r.wb_region,
    indicator: INDICATOR[r.indicator_name], weight: WEIGHT[r.weight], ...values(r, key),
  };
});

// Future
const fut = rowsOf('country_future').map(r => {
  const key = `${r.gid_0}/${r.year}/${r.scenario}/${r.weight}`;
  check(r.indicator_name === 'bws', `${key}: future indicator ${r.indicator_name}`);
  check([2030, 2050, 2080].includes(r.year), `${key}: year ${r.year}`);
  check(SCENARIO[r.scenario], `${key}: scenario ${r.scenario}`);
  check(WEIGHT[r.weight] && r.weight !== 'Pop', `${key}: weight ${r.weight}`);
  return {
    country_code: r.gid_0, country: fixName(r.gid_0, r.name_0), year: r.year, scenario: SCENARIO[r.scenario],
    weight: WEIGHT[r.weight], ...values(r, key),
  };
});

// Structural checks
const uniq = (rows, f, what) => {
  const seen = new Set();
  for (const r of rows) { const k = f(r); check(!seen.has(k), `${what}: duplicate ${k}`); seen.add(k); }
};
uniq(base, r => [r.country_code, r.indicator, r.weight].join('|'), 'baseline');
uniq(fut, r => [r.country_code, r.year, r.scenario, r.weight].join('|'), 'future');
const names = new Map();
for (const r of [...base, ...fut]) {
  check(r.country !== '', `${r.country_code}: empty name`);
  check(!/Ã|Â/.test(r.country), `${r.country_code}: mojibake in ${r.country}`);
  if (names.has(r.country_code)) check(names.get(r.country_code) === r.country, `${r.country_code}: two names`);
  names.set(r.country_code, r.country);
}
const baseCodes = new Set(base.map(r => r.country_code));
for (const r of fut) check(baseCodes.has(r.country_code), `${r.country_code}: in future, not baseline`);
// At most the full grid per country: water stress and drought risk x 6 weights, flood risk x population.
// WRI omits some rows: no flood-risk row for CPV, MUS, TON, WSM; KIR, MCO, MHL have only a (NoData) flood-risk row.
const per = new Map();
for (const r of base) per.set(r.country_code, (per.get(r.country_code) || 0) + 1);
for (const r of base) check((r.indicator === 'riverine_flood_risk') === (r.weight === 'population'), `${r.country_code}: ${r.indicator} weighted by ${r.weight}`);
const short = [...per].filter(([, n]) => n !== 13).map(([c, n]) => `${c}:${n}`).sort().join(' ');
check(short === 'CPV:12 KIR:1 MCO:1 MHL:1 MUS:12 TON:12 WSM:12', `incomplete countries changed: ${short}`);
const perF = new Map();
for (const r of fut) perF.set(r.country_code, (perF.get(r.country_code) || 0) + 1);
for (const [c, n] of perF) check(n === 54, `${c}: ${n} future rows, expected 54 (3 years x 3 scenarios x 6 weights)`);

if (fails.length) { console.error(fails.slice(0, 30).join('\n')); console.error(`${fails.length} check(s) failed`); process.exit(1); }

const sortBase = (a, b) => a.country_code.localeCompare(b.country_code) || a.indicator.localeCompare(b.indicator) || a.weight.localeCompare(b.weight);
const sortFut = (a, b) => a.country_code.localeCompare(b.country_code) || a.year - b.year || a.scenario.localeCompare(b.scenario) || a.weight.localeCompare(b.weight);
writeFileSync('data/baseline.csv', csv(base.sort(sortBase), ['country_code', 'country', 'un_region', 'wb_region', 'indicator', 'weight', 'score', 'category', 'label', 'rank']));
writeFileSync('data/future-water-stress.csv', csv(fut.sort(sortFut), ['country_code', 'country', 'year', 'scenario', 'weight', 'score', 'category', 'label', 'rank']));
console.log(`baseline.csv: ${base.length} rows, ${per.size} countries; future-water-stress.csv: ${fut.length} rows, ${perF.size} countries`);
