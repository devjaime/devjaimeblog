import { analyze, normalize, summary, effectiveStatus, buildJevRequest, POLICY_VERSION } from './engine.js';

const $ = id => document.getElementById(id);
let state = null;
let prepared = false;
const labels = { pending: 'Pendiente', supports: 'Respaldada por el fragmento', contradicts: 'Contradicha por el fragmento', insufficient: 'Evidencia insuficiente', not_factual: 'Opinión / fuera de la revisión' };
const exampleText = `En el mundo actual, esta herramienta va a revolucionar la industria sin precedentes.
Jev no genera texto libre ni escribe código.
Jev garantiza decisiones correctas en todos los casos.
Adoptar Jev duplica la productividad de cualquier equipo de desarrollo.
En el mundo actual, esta herramienta va a revolucionar la industria sin precedentes.`;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function message(text, error = false) { $('message').textContent = text; $('message').classList.toggle('error', error); }
function updateCounts() {
  if (!state) return;
  const counts = summary(state.claims);
  $('coverage').textContent = counts.coverage === null ? '—' : `${counts.coverage}%`;
  $('coverage-detail').textContent = `${counts.reviewed} de ${counts.total} afirmaciones incluidas`;
  $('verdict-counts').replaceChildren();
  for (const key of ['supports', 'contradicts', 'insufficient', 'pending']) {
    const p = el('p'); p.append(el('strong', counts[key]), document.createTextNode(labels[key])); $('verdict-counts').append(p);
  }
  $('sample-note').hidden = !state.claims.some(c => c.review_origin === 'prepared_example');
}
function signals() {
  $('signals').replaceChildren();
  if (!state.analysis.signals.length) $('signals').append(el('p', 'No se encontraron coincidencias con estas reglas. Eso no demuestra calidad, verdad ni autoría humana.', 'muted'));
  state.analysis.signals.forEach(signal => {
    const box = el('section', undefined, 'signal');
    box.append(el('h4', `${signal.name} · ${signal.passages.length}`), el('p', signal.advice));
    signal.passages.slice(0, 3).forEach(text => box.append(el('blockquote', text)));
    if (signal.passages.length > 3) box.append(el('p', `Y ${signal.passages.length - 3} coincidencias más; consulta el informe descargable.`));
    $('signals').append(box);
  });
}
function renderClaims() {
  $('claims').replaceChildren();
  state.claims.forEach((claim, i) => {
    const card = el('section', undefined, 'claim panel');
    const head = el('div', undefined, 'claim-head');
    head.append(el('h3', `Afirmación ${i + 1}`), el('span', 'Revisión humana'));
    card.append(head);
    const fields = {};
    for (const [key, title, tag] of [['text', 'Afirmación concreta (puedes editarla)', 'textarea'], ['url', 'URL de la fuente (no se abre automáticamente)', 'input'], ['evidence', 'Fragmento y contexto aportados por ti', 'textarea']]) {
      const id = `${claim.id}-${key}`;
      const label = el('label', title); label.htmlFor = id;
      const input = el(tag); input.id = id; input.value = claim[key]; input.maxLength = key === 'url' ? 2000 : 6000;
      if (key === 'url') { input.type = 'url'; input.placeholder = 'https://fuente-original.example/documento'; }
      else input.rows = 3;
      fields[key] = input;
      input.addEventListener('input', () => {
        claim[key] = input.value; claim.status = 'pending'; claim.review_origin = 'human'; fields.status.value = 'pending'; prepared = false; updateCard(); updateCounts();
      });
      card.append(label, input);
    }
    const label = el('label', 'Tu conclusión después de leer la fuente'); label.htmlFor = `${claim.id}-status`;
    const select = el('select'); select.id = `${claim.id}-status`; fields.status = select;
    Object.entries(labels).forEach(([value, text]) => { const option = el('option', text); option.value = value; select.append(option); });
    select.value = claim.status;
    const hint = el('p', undefined, 'hint');
    const literal = el('p', undefined, 'literal');
    function updateCard() {
      const valid = effectiveStatus(claim);
      hint.textContent = claim.status !== 'pending' && valid === 'pending' ? 'No cuenta como revisada: añade una afirmación, una URL http(s) válida y al menos 20 caracteres de evidencia.' : valid === 'not_factual' ? 'Excluida del denominador. Su clasificación es una decisión de quien revisa.' : 'Registrar una conclusión no acredita la fiabilidad de la fuente ni verifica automáticamente el hecho.';
      const needle = normalize(claim.text);
      literal.textContent = needle.length >= 20 && normalize(claim.evidence).includes(needle) ? 'Coincidencia literal normalizada: la afirmación aparece en el fragmento. No demuestra que sea verdadera.' : '';
    }
    select.addEventListener('change', () => { claim.status = select.value; claim.review_origin = 'human'; prepared = false; updateCard(); updateCounts(); });
    card.append(label, select, hint, literal); updateCard(); $('claims').append(card);
  });
  $('add-claim').disabled = state.claims.length >= 20;
}
function run(example = false) {
  try {
    const article = $('article').value;
    const analysis = analyze(article);
    state = { article, analysis, claims: analysis.candidates.map(c => ({ ...c })) };
    prepared = example;
    if (example) {
      state.claims.forEach(claim => {
        claim.review_origin = 'prepared_example';
        if (claim.text.startsWith('En el mundo')) claim.status = 'not_factual';
        if (claim.text.startsWith('Jev no genera')) Object.assign(claim, { status: 'supports', url: 'https://docs.typesafe.ai/introduction/coding-agents', evidence: 'Resumen de la documentación: Jev devuelve respuestas estructuradas y no genera texto, no escribe código ni mantiene conversaciones.' });
        if (claim.text.startsWith('Jev garantiza')) Object.assign(claim, { status: 'contradicts', url: 'https://docs.typesafe.ai/model-jaggedness/jev-1.13', evidence: 'Resumen de la documentación: Jev 1.13 presenta limitaciones con cálculos, fechas, contenido adversarial e instrucciones indirectas; puede producir decisiones incorrectas.' });
        if (claim.text.startsWith('Adoptar Jev')) Object.assign(claim, { status: 'insufficient', url: 'https://evals.typesafe.ai/', evidence: 'Resumen de la metodología: se comparan costo, tiempo y acuerdo con etiquetas de consenso en cuatro workflows. Ese estudio no mide la productividad de equipos de desarrollo.' });
      });
    }
    $('empty').hidden = true; $('report').hidden = false; $('evidence-section').hidden = false;
    $('words').textContent = analysis.wordCount.toLocaleString('es'); $('repetition').textContent = `${analysis.repetitionPercent}%`;
    $('candidate-note').textContent = `Se propusieron ${state.claims.length} fragmentos. ${analysis.omitted ? `${analysis.omitted} fragmentos adicionales quedaron fuera del muestreo automático. ` : ''}Revisa si contienen hechos; separa afirmaciones compuestas y añade las que falten. No es una revisión exhaustiva.`;
    signals(); renderClaims(); updateCounts();
    message(example ? 'Ejemplo cargado con conclusiones preparadas. Modificar una afirmación o su evidencia invalida su conclusión.' : 'Análisis local completo. Las afirmaciones empiezan pendientes hasta que documentes una revisión.');
  } catch (error) { message(error.message, true); }
}
$('analyze').addEventListener('click', () => run());
$('example').addEventListener('click', () => { $('article').value = exampleText; $('char-count').textContent = `${exampleText.length.toLocaleString('es')} / 40.000 caracteres`; run(true); });
$('article').addEventListener('input', () => {
  $('char-count').textContent = `${$('article').value.length.toLocaleString('es')} / 40.000 caracteres`;
  if (state) { state = null; prepared = false; $('report').hidden = true; $('evidence-section').hidden = true; $('empty').hidden = false; message('El texto cambió: vuelve a analizar. Se invalidaron las conclusiones de la versión anterior.'); }
});
$('add-claim').addEventListener('click', () => {
  if (!state || state.claims.length >= 20) return;
  state.claims.push({ id: `claim_${state.claims.length + 1}`, text: '', status: 'pending', url: '', evidence: '' }); prepared = false; renderClaims(); updateCounts();
});
function download(name, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const link = el('a'); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('download-report').addEventListener('click', () => {
  if (!state) return;
  download('lupa-informe.json', { policy: POLICY_VERSION, created_at: new Date().toISOString(), mode: 'local-human-review', contains_prepared_example: state.claims.some(c => c.review_origin === 'prepared_example'), ai_authorship: 'not_estimated', automated_factual_verification: false, article: state.article, editorial: state.analysis, summary: summary(state.claims), claims: state.claims.map(c => ({ ...c, effective_status: effectiveStatus(c) })), limitations: ['No búsqueda web ni consulta a Jev.', 'Etiquetas humanas relativas a fragmentos aportados, no verdad universal.', 'Candidatos heurísticos; cobertura no exhaustiva.', 'Señales editoriales no indican autoría por IA.'] });
  message('Informe descargado. Incluye el texto y la evidencia que aportaste.');
});
$('download-jev').addEventListener('click', () => {
  if (!state) return;
  try { download('lupa-jev-request.json', buildJevRequest(state.article, state.claims)); message('Consulta exportada. Aún no se ha enviado a Jev; requiere un backend con credenciales y evaluación de resultados.'); }
  catch (error) { message(error.message, true); $('message').scrollIntoView({ block: 'center' }); }
});
