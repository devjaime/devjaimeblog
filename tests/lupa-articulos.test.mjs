import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, summary, safeSourceUrl, effectiveStatus, buildJevRequest } from '../public/demos/lupa-articulos/engine.js';

test('empty and oversized input fail instead of inventing a score', () => {
  assert.throws(() => analyze('   ')); assert.throws(() => analyze('a'.repeat(40001)));
});
test('duplicate sentences counted only after the first and accent normalized', () => {
  const r = analyze('Esta oración suficientemente larga está repetida.\nESTA ORACION SUFICIENTEMENTE LARGA ESTA REPETIDA.');
  assert.equal(r.repetitionPercent, 50); assert.equal(r.signals.at(-1).passages.length, 1);
});
test('no keyword match does not create an authorship score or factual verdict', () => {
  const r = analyze('El informe describe una muestra de cincuenta casos observados.');
  assert.equal(r.signals.length, 0); assert.equal(r.candidates[0].status, 'pending'); assert.equal(r.aiScore, undefined);
});
test('missing or unsafe evidence cannot count as reviewed', () => {
  for (const url of ['javascript:alert(1)', 'data:text/html,test', 'file:///secret', 'https://user:pass@example.com']) {
    assert.equal(safeSourceUrl(url), null);
    assert.equal(effectiveStatus({ text: 'Afirmación a revisar.', status: 'supports', url, evidence: 'Texto suficientemente largo como evidencia.' }), 'pending');
  }
});
test('coverage distinguishes insufficient evidence from supported and excludes opinions', () => {
  const evidence = { text: 'Una afirmación evaluada.', url: 'https://example.org/source', evidence: 'Una fuente con contexto que no resuelve el hecho.' };
  const r = summary([{ ...evidence, status: 'insufficient' }, { text: 'Pendiente', status: 'pending' }, { text: 'Opinión', status: 'not_factual' }]);
  assert.equal(r.coverage, 50); assert.equal(r.supports, 0); assert.equal(r.total, 2);
  assert.equal(summary([{ text: 'Opinión', status: 'not_factual' }]).coverage, null);
  assert.equal(effectiveStatus({ ...evidence, text: '', status: 'supports' }), 'pending');
});
test('sampling discloses omitted candidates', () => {
  const r = analyze(Array.from({ length: 18 }, (_, i) => `Esta afirmación número ${i} contiene suficiente texto para revisión.`).join('\n'));
  assert.equal(r.candidates.length, 12); assert.equal(r.omitted, 6);
});
test('Jev request includes only evidenced candidates and never pretends to browse', () => {
  const r = buildJevRequest('', [{ id: 'claim_1', text: 'Texto a revisar', status: 'pending', url: 'https://example.org', evidence: 'Fuente de prueba con suficientes caracteres.' }, { id: 'claim_2', text: 'Sin evidencia', status: 'pending', url: '', evidence: '' }]);
  assert.equal(r.model, 'jev-1.13.0'); assert.equal(r.state.citations.length, 1);
  assert.deepEqual(Object.keys(r.questions), ['claim_1']); assert.match(r.questions.claim_1.instructions, /No asumas haber abierto/);
  assert.throws(() => buildJevRequest('', []));
});
