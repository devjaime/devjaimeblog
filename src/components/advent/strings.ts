// UI copy for the advent calendar. Placeholders like {n} are filled with fmt(),
// both at build time and in the client script.
import type { AdventLocale } from "../../data/adventAiEngineer";

export const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

export interface AdventUi {
  meta: { title: string; description: string };
  pageUrl: string;
  status: { published: string; draft: string; planned: string };
  hero: { pill: string; progressGroup: string; draftsReady: string; draftsLabel: string; publishedNote: string; flowTitle: string };
  calendar: {
    title: string;
    hint: string;
    opened: string;
    completed: string;
    reset: string;
    legend: string;
    doorLabel: string;
    day: string;
    finalTag: string;
  };
  diploma: {
    eyebrow: string;
    title: string;
    intro: string;
    progress: string;
    progressLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    download: string;
    shareImage: string;
    shareSeries: string;
    locked: string;
    fine: string;
    previewLabel: string;
  };
  subscribe: {
    title: string;
    intro: string;
    honeypot: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    consent: string;
    finePrefix: string;
    contactLabel: string;
    contactHref: string;
  };
  phasesTitle: string;
  dialog: {
    kicker: string;
    close: string;
    draftNote: string;
    readArticle: string;
    case: string;
    objective: string;
    challenge: string;
    deliverable: string;
    connection: string;
    howTo: string;
    sources: string;
    sourcesChecked: string;
    solvedBy: string;
    problem: string;
    classification: string;
    complete: string;
    prev: string;
    next: string;
  };
  // Strings used only by the client script.
  client: {
    dateLocale: string;
    fileSlug: string;
    shareText: string;
    noShare: string;
    downloaded: string;
    marked: string;
    unmarked: string;
    reset: string;
    sending: string;
    subscribed: string;
    subscribeError: string;
    canvas: {
      kicker: string;
      title: string;
      awardedTo: string;
      defaultName: string;
      line1: string;
      line2: string;
      dateLabel: string;
      signature: string;
      site: string;
      disclaimer: string;
      lockedCount: string;
      lockedHint: string;
    };
  };
}

export const ADVENT_UI: Record<AdventLocale, AdventUi> = {
  es: {
    meta: {
      title: "De 0 a AI Engineer: calendario de adviento • devjaime",
      description:
        "Calendario de adviento técnico con 24 días para construir con inteligencia artificial hasta llegar a Agent Workflow Lab. Serie en curso.",
    },
    pageUrl: "https://jaimehernandez.dev/adviento-ai-engineer",
    status: { published: "Publicado", draft: "Borrador", planned: "Planificado" },
    hero: {
      pill: "Serie en curso · nuevas puertas en revisión",
      progressGroup: "Avance de borradores",
      draftsReady: "{n} de {total} días escritos",
      draftsLabel: "Días escritos",
      publishedNote: "Publicados: {p}. Los demás días escritos son borradores en revisión.",
      flowTitle: "El proyecto que se acumula",
    },
    calendar: {
      title: "Calendario",
      hint: "Abre una puerta para ver el día. Funciona con clic, Enter o Espacio.",
      opened: "de {total} puertas abiertas",
      completed: "de {total} desafíos completados",
      reset: "Reiniciar calendario",
      legend: "Fases de la serie",
      doorLabel: "Día {day}: {title} ({status})",
      day: "Día",
      finalTag: "Proyecto final",
    },
    diploma: {
      eyebrow: "Al finalizar",
      title: "Tu diploma para compartir",
      intro:
        "Marca cada desafío como completado desde su puerta. Cuando completes los {total}, podrás descargar un diploma con tu nombre para compartirlo en LinkedIn, X u otras redes.",
      progress: "de {total} desafíos completados",
      progressLabel: "Desafíos completados",
      nameLabel: "Nombre que aparecerá en el diploma",
      namePlaceholder: "Tu nombre",
      download: "Descargar diploma (PNG)",
      shareImage: "Compartir imagen",
      shareSeries: "Compartir la serie:",
      locked: "Se desbloquea al completar los {total} desafíos.",
      fine: "Es un diploma de participación autodeclarado, generado en tu navegador. No es una certificación acreditada.",
      previewLabel: "Vista previa del diploma",
    },
    subscribe: {
      title: "Te aviso cuando se publique cada día",
      intro: "La serie está en curso. Deja tu correo y te escribo cuando salga cada entrega.",
      honeypot: "No completar:",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@correo.com",
      submit: "Avisarme",
      consent: "Acepto recibir correos sobre esta serie y sé que puedo darme de baja cuando quiera.",
      finePrefix:
        "Tu correo se guarda en Netlify Forms y solo se usará para avisarte sobre esta serie. Para borrarlo, escríbeme desde",
      contactLabel: "contacto",
      contactHref: "/contact",
    },
    phasesTitle: "Las cuatro fases",
    dialog: {
      kicker: "Día",
      close: "Cerrar detalle",
      draftNote: "Borrador en revisión — aún no publicado.",
      readArticle: "Leer el artículo del día",
      case: "El caso",
      objective: "Objetivo",
      challenge: "Desafío",
      deliverable: "Entregable / evidencia",
      connection: "Qué construyes para Agent Workflow Lab",
      howTo: "Cómo resolverlo",
      sources: "Fuentes oficiales",
      sourcesChecked: "Enlaces verificados el {date}.",
      solvedBy: "Ejemplo resuelto por",
      problem: "Problema.",
      classification: "Clasificación:",
      complete: "Completé el desafío de este día",
      prev: "Día anterior",
      next: "Día siguiente",
    },
    client: {
      dateLocale: "es-CL",
      fileSlug: "diploma-de-0-a-ai-engineer",
      shareText: "Completé los 24 desafíos de «De 0 a AI Engineer», un calendario de adviento técnico sobre IA y agentes.",
      noShare: "Tu navegador no permite compartir imágenes. Descarga el diploma y súbelo a tu red.",
      downloaded: "Diploma descargado.",
      marked: "Día {day} marcado como completado. Llevas {done} de {total}.",
      unmarked: "Día {day} desmarcado.",
      reset: "Calendario reiniciado. Todas las puertas están cerradas y los desafíos sin marcar.",
      sending: "Enviando…",
      subscribed: "¡Listo! Te avisaré cuando se publique cada día.",
      subscribeError: "No se pudo registrar tu correo. Intenta de nuevo más tarde.",
      canvas: {
        kicker: "DIPLOMA DE FINALIZACIÓN",
        title: "De 0 a AI Engineer",
        awardedTo: "Se otorga a",
        defaultName: "Tu nombre",
        line1: "por completar los 24 desafíos del calendario de adviento técnico",
        line2: "y construir el recorrido hasta Agent Workflow Lab.",
        dateLabel: "Fecha",
        signature: "Jaime Hernández · devjaime",
        site: "jaimehernandez.dev/adviento-ai-engineer",
        disclaimer: "Diploma de participación autodeclarado · no es una certificación acreditada",
        lockedCount: "{done} / {total} desafíos",
        lockedHint: "Completa todos para desbloquear tu diploma",
      },
    },
  },
  en: {
    meta: {
      title: "From 0 to AI Engineer: advent calendar • devjaime",
      description:
        "A technical advent calendar with 24 days of building with artificial intelligence, leading up to Agent Workflow Lab. Series in progress.",
    },
    pageUrl: "https://jaimehernandez.dev/en/advent-ai-engineer",
    status: { published: "Published", draft: "Draft", planned: "Planned" },
    hero: {
      pill: "Series in progress · new doors under review",
      progressGroup: "Draft progress",
      draftsReady: "{n} of {total} days written",
      draftsLabel: "Days written",
      publishedNote: "Published: {p}. The other written days are drafts under review. Articles are in Spanish.",
      flowTitle: "The project you build up",
    },
    calendar: {
      title: "Calendar",
      hint: "Open a door to see the day. Works with click, Enter or Space.",
      opened: "of {total} doors opened",
      completed: "of {total} challenges completed",
      reset: "Reset calendar",
      legend: "Series phases",
      doorLabel: "Day {day}: {title} ({status})",
      day: "Day",
      finalTag: "Final project",
    },
    diploma: {
      eyebrow: "When you finish",
      title: "Your certificate to share",
      intro:
        "Mark each challenge as completed from its door. Once you complete all {total}, you can download a certificate with your name to share on LinkedIn, X or other networks.",
      progress: "of {total} challenges completed",
      progressLabel: "Challenges completed",
      nameLabel: "Name to show on the certificate",
      namePlaceholder: "Your name",
      download: "Download certificate (PNG)",
      shareImage: "Share image",
      shareSeries: "Share the series:",
      locked: "Unlocks when you complete all {total} challenges.",
      fine: "This is a self-declared participation certificate generated in your browser. It is not an accredited certification.",
      previewLabel: "Certificate preview",
    },
    subscribe: {
      title: "Get notified when each day is published",
      intro: "The series is in progress. Leave your email and I'll write when each installment is out (articles in Spanish).",
      honeypot: "Do not fill in:",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      submit: "Notify me",
      consent: "I agree to receive emails about this series and know I can unsubscribe at any time.",
      finePrefix:
        "Your email is stored in Netlify Forms and will only be used to notify you about this series. To have it deleted, write to me through the",
      contactLabel: "contact page",
      contactHref: "/en/contact",
    },
    phasesTitle: "The four phases",
    dialog: {
      kicker: "Day",
      close: "Close details",
      draftNote: "Draft under review — not published yet.",
      readArticle: "Read the article (in Spanish)",
      case: "The case",
      objective: "Goal",
      challenge: "Challenge",
      deliverable: "Deliverable / evidence",
      connection: "What you build for Agent Workflow Lab",
      howTo: "How to solve it",
      sources: "Official sources",
      sourcesChecked: "Links checked on {date}.",
      solvedBy: "Example solved by",
      problem: "Problem.",
      classification: "Classification:",
      complete: "I completed this day's challenge",
      prev: "Previous day",
      next: "Next day",
    },
    client: {
      dateLocale: "en-US",
      fileSlug: "certificate-from-0-to-ai-engineer",
      shareText: "I completed all 24 challenges of \"From 0 to AI Engineer\", a technical advent calendar about AI and agents.",
      noShare: "Your browser can't share images. Download the certificate and upload it to your network.",
      downloaded: "Certificate downloaded.",
      marked: "Day {day} marked as completed. {done} of {total} done.",
      unmarked: "Day {day} unmarked.",
      reset: "Calendar reset. All doors are closed and challenges unmarked.",
      sending: "Sending…",
      subscribed: "Done! I'll let you know when each day is published.",
      subscribeError: "Your email could not be registered. Please try again later.",
      canvas: {
        kicker: "CERTIFICATE OF COMPLETION",
        title: "From 0 to AI Engineer",
        awardedTo: "Awarded to",
        defaultName: "Your name",
        line1: "for completing all 24 challenges of the technical advent calendar",
        line2: "and building the path to Agent Workflow Lab.",
        dateLabel: "Date",
        signature: "Jaime Hernández · devjaime",
        site: "jaimehernandez.dev/en/advent-ai-engineer",
        disclaimer: "Self-declared participation certificate · not an accredited certification",
        lockedCount: "{done} / {total} challenges",
        lockedHint: "Complete them all to unlock your certificate",
      },
    },
  },
};
