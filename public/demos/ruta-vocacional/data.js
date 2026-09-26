export const source = {
  url: 'https://www.uc.cl/transparencia/',
  institution: 'Pontificia Universidad Católica de Chile',
  country: 'CL', currency: 'CLP', accessed: '2026-09-26', incomeYears: [2020, 2021, 2022], monetaryReference: '2023-09',
  employmentGraduateCohorts: [2019, 2020, 2021], salaryGraduateCohorts: [2016, 2017, 2018],
};
export const careers = [
  { id: 'computing', name: { es: 'Ingeniería Civil de Computación', en: 'Computer Engineering' }, employment: 90.6, salary: null, terms: ['software', 'programar', 'programacion', 'computacion', 'informatica', 'videojuegos', 'coding', 'programming', 'computer', 'developer', 'desarrollador'], experiment: { es: 'Construye una pequeña aplicación y conversa con dos profesionales sobre su trabajo cotidiano.', en: 'Build a small application and talk with two professionals about their daily work.' } },
  { id: 'nursing', name: { es: 'Enfermería', en: 'Nursing' }, employment: 95.2, salary: [1800000, 1900000], terms: ['enfermeria', 'enfermero', 'enfermera', 'pacientes', 'cuidar', 'salud', 'nursing', 'nurse', 'patients', 'health', 'care'], experiment: { es: 'Investiga turnos, prácticas clínicas y responsabilidades; entrevista a un profesional de enfermería.', en: 'Explore shifts, clinical placements and responsibilities; interview a nursing professional.' } },
  { id: 'design', name: { es: 'Diseño', en: 'Design' }, employment: 72.6, salary: [1300000, 1400000], terms: ['diseno', 'disenar', 'design', 'ux', 'ui', 'grafico', 'graphic', 'ilustracion', 'illustration'], experiment: { es: 'Resuelve un encargo pequeño de diseño y pide feedback sobre tu proceso y resultado.', en: 'Complete a small design brief and ask for feedback on your process and result.' } },
  { id: 'psychology', name: { es: 'Psicología', en: 'Psychology' }, employment: 73.6, salary: [1300000, 1400000], terms: ['psicologia', 'psicologo', 'psicologa', 'mente', 'mental', 'psychology', 'psychologist', 'mind'], experiment: { es: 'Compara áreas clínica, organizacional y educacional antes de elegir un itinerario.', en: 'Compare clinical, organisational and educational fields before choosing a pathway.' } },
  { id: 'industrial', name: { es: 'Ingeniería Civil de Industrias', en: 'Industrial Engineering' }, employment: 94.4, salary: [2500000, 3000000], terms: ['industrial', 'industrias', 'procesos', 'logistica', 'logistics', 'process', 'operations', 'operaciones'], experiment: { es: 'Modela un proceso sencillo y evalúa qué cambiarías para reducir tiempos o desperdicio.', en: 'Model a simple process and evaluate changes that could reduce time or waste.' } },
  { id: 'electrical', name: { es: 'Ingeniería Civil Electricista', en: 'Electrical Engineering' }, employment: 94.8, salary: [2500000, 3000000], terms: ['electricidad', 'electricista', 'electrical', 'electricity', 'energia', 'energy', 'circuitos', 'circuits'], experiment: { es: 'Explora una simulación segura de circuitos y revisa la formación matemática del programa.', en: 'Explore a safe circuit simulation and review the programme’s mathematics requirements.' } },
  { id: 'teaching', name: { es: 'Pedagogía en Educación General Básica', en: 'Primary Education' }, employment: 94, salary: [1100000, 1200000], terms: ['ensenar', 'profesor', 'profesora', 'pedagogia', 'educacion', 'teaching', 'teacher', 'education', 'teach'], experiment: { es: 'Prepara una actividad educativa breve y conversa con docentes sobre aula y planificación.', en: 'Prepare a short learning activity and talk with teachers about classroom work and planning.' } },
  { id: 'pharmacy', name: { es: 'Química y Farmacia', en: 'Chemistry and Pharmacy' }, employment: 98, salary: [2100000, 2200000], terms: ['farmacia', 'farmaceutico', 'farmaceutica', 'medicamentos', 'pharmacy', 'pharmacist', 'medicines'], experiment: { es: 'Compara el trabajo en farmacia comunitaria, hospitales e industria y revisa las exigencias formativas.', en: 'Compare community pharmacy, hospital and industry work, and review training requirements.' } },
];
const normalize = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
export function matchCareers(query) {
  const tokens = new Set(normalize(query).split(' '));
  return careers.map(c => ({ career: c, matches: c.terms.filter(term => tokens.has(term)) })).filter(c => c.matches.length > 0).sort((a, b) => b.matches.length - a.matches.length);
}
export function careerReport(id, language) {
  const career = careers.find(c => c.id === id);
  if (!career) throw new Error('Unknown career');
  return { type: 'historical-career-reference', language, career_id: id, career: career.name[language], employment_percent: career.employment, employment_measure: 'Income at least minimum wage in first year after graduation, among graduates with income information', income_mean_band_clp_monthly_gross_year_4: career.salary, individual_salary_distribution: false, individual_employment_prediction: false, source };
}
