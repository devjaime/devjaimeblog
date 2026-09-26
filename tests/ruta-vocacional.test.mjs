import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { careers, matchCareers, careerReport } from '../public/demos/ruta-vocacional/data.js';
import es from '../public/demos/ruta-vocacional/locales/es.js';
import en from '../public/demos/ruta-vocacional/locales/en.js';
test('routes interests in both languages and does not invent missing careers', () => {
  assert.equal(matchCareers('Quiero dedicarme a enfermería')[0].career.id, 'nursing');
  assert.equal(matchCareers('I want to work in nursing')[0].career.id, 'nursing');
  assert.deepEqual(matchCareers('astronauta'), []);
  assert.deepEqual(matchCareers(''), []);
});
test('reports preserve missing salaries and historical meaning', () => {
  const report = careerReport('computing', 'en');
  assert.equal(report.income_mean_band_clp_monthly_gross_year_4, null);
  assert.equal(report.individual_employment_prediction, false);
  assert.equal(report.individual_salary_distribution, false);
  assert.deepEqual(report.source.incomeYears, [2020, 2021, 2022]);
  assert.equal(careerReport('nursing', 'es').employment_percent, 95.2);
  assert.throws(() => careerReport('missing', 'es'));
  for (const c of careers) { assert.ok(c.employment >= 0 && c.employment <= 100); if (c.salary) assert.ok(c.salary[0] < c.salary[1]); }
});
test('both languages cover every UI key and career', () => {
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  const html = readFileSync(new URL('../public/demos/ruta-vocacional/index.html', import.meta.url), 'utf8');
  for (const [, key] of html.matchAll(/data-t="([^"]+)"/g)) { assert.ok(es[key], key); assert.ok(en[key], key); }
  for (const c of careers) for (const lang of ['es', 'en']) { assert.ok(c.name[lang]); assert.ok(c.experiment[lang]); }
});
