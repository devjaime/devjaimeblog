import es from './locales/es.js';
import en from './locales/en.js';
import { careers, source, matchCareers, careerReport } from './data.js';
const $ = id => document.getElementById(id);
const dictionaries = { es, en };
const params = new URLSearchParams(location.search);
let language = params.get('lang') === 'en' ? 'en' : 'es';
let selected = careers.some(c => c.id === params.get('career')) ? params.get('career') : '';
let matching = [];
let messageKey = '';
const t = () => dictionaries[language];
function updateUrl() {
  const url = new URL(location.href); url.searchParams.set('lang', language);
  if (selected) url.searchParams.set('career', selected); else url.searchParams.delete('career');
  history.replaceState(null, '', url); $('share').href = url.href;
}
function renderRouting() {
  $('routing-message').textContent = messageKey ? t()[messageKey] : '';
  $('matches').replaceChildren();
  matching.forEach(({ career }) => {
    const button = document.createElement('button'); button.className = 'secondary'; button.textContent = career.name[language];
    button.addEventListener('click', () => choose(career.id)); $('matches').append(button);
  });
}
function render() {
  document.documentElement.lang = language; document.title = t().title;
  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = t()[node.dataset.t]; });
  $('es').setAttribute('aria-pressed', String(language === 'es')); $('en').setAttribute('aria-pressed', String(language === 'en'));
  $('interest').placeholder = t().placeholder;
  $('career').replaceChildren();
  const blank = document.createElement('option'); blank.value = ''; blank.textContent = t().empty; $('career').append(blank);
  careers.forEach(c => { const option = document.createElement('option'); option.value = c.id; option.textContent = c.name[language]; $('career').append(option); });
  $('career').value = selected; $('result').hidden = !selected;
  renderRouting(); $('export-status').textContent = '';
  if (selected) {
    const c = careers.find(c => c.id === selected);
    const locale = language === 'es' ? 'es-CL' : 'en-US';
    $('career-name').textContent = c.name[language]; $('institution').textContent = source.institution;
    $('employment').textContent = new Intl.NumberFormat(locale, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(c.employment / 100);
    const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'CLP', currencyDisplay: 'code', maximumFractionDigits: 0 });
    $('salary').textContent = c.salary ? `${money.format(c.salary[0])} – ${money.format(c.salary[1])}` : t().missing;
    $('salary-note').textContent = c.salary ? t().bandNote : t().missingNote;
    $('source').href = source.url;
    $('accessed').textContent = `${t().accessed} ${new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${source.accessed}T12:00:00Z`))}.`;
    $('experiment').textContent = c.experiment[language]; $('questions').replaceChildren();
    t().questions.forEach(question => { const li = document.createElement('li'); li.textContent = question; $('questions').append(li); });
  }
  updateUrl();
}
function choose(id) { selected = id; render(); }
function explore() {
  const query = $('interest').value.trim(); matching = query ? matchCareers(query) : [];
  messageKey = !query ? 'empty' : matching.length ? 'matches' : 'noMatch';
  selected = ''; render();
}
$('career').addEventListener('change', event => { messageKey = ''; matching = []; choose(event.target.value); });
$('explore').addEventListener('click', explore);
$('example').addEventListener('click', () => { $('interest').value = language === 'es' ? 'Quiero trabajar en enfermería y cuidar pacientes' : 'I want to work in nursing and care for patients'; explore(); });
$('interest').addEventListener('input', () => { if (selected || matching.length || messageKey) { selected = ''; matching = []; messageKey = ''; render(); } });
['es', 'en'].forEach(lang => $(lang).addEventListener('click', () => { language = lang; render(); }));
$('export').addEventListener('click', () => {
  if (!selected) return;
  const report = careerReport(selected, language);
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `ruta-${selected}-${language}.json`; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); $('export-status').textContent = t().exported;
});
render();
