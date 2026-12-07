/**
 * Metodología práctica de 3 meses (90 días) y recursos de apoyo
 * para hispanohablantes usando iPhone y iPad.
 */

export const PHASES = [
  {
    month: 1,
    code: 'M1',
    title: 'Mes 1 · Cimientos y Supervivencia',
    levelRange: 'A1 → A2',
    daysRange: [1, 30],
    color: '#0A84FF',
    summary:
      'Construye la base fonética, domina las 300 estructuras de uso diario, presente simple/continuo y modales para pedir, preguntar y moverte con soltura.',
    weeklyGoals: [
      'Sem 1 (Días 1–7): Sonidos clave, verbo to be, saludos, números y horas',
      'Sem 2 (Días 8–14): Presente simple, rutinas, preguntas Wh- y conectores',
      'Sem 3 (Días 15–21): Modales esenciales (can, could, would like, need to)',
      'Sem 4 (Días 22–30): Presente continuo, descripciones, lugares y Test Mes 1',
    ],
  },
  {
    month: 2,
    code: 'M2',
    title: 'Mes 2 · Pasado, Futuro e Historias',
    levelRange: 'A2 → A2+/B1',
    daysRange: [31, 60],
    color: '#30D158',
    summary:
      'Sal del presente: cuenta qué hiciste ayer, organiza planes futuros, compara opciones, maneja compras/salud y domina el Present Perfect y phrasal verbs clave.',
    weeklyGoals: [
      'Sem 5 (Días 31–37): Pasado simple (was/were y Top 40 verbos irregulares)',
      'Sem 6 (Días 38–44): Futuro práctico (going to, will, citas y viajes)',
      'Sem 7 (Días 45–51): Comparativos, superlativos, salud/farmacia y opiniones',
      'Sem 8 (Días 52–60): Present Perfect, phrasal verbs Top 25 y Test Mes 2',
    ],
  },
  {
    month: 3,
    code: 'M3',
    title: 'Mes 3 · Fluidez, Trabajo e Inmersión',
    levelRange: 'B1 Conversacional',
    daysRange: [61, 90],
    color: '#FF9F0A',
    summary:
      'Conecta ideas largas sin bloquearse: condicionales reales, inglés profesional y telefónico, small talk natural, velocidad nativa y simulaciones completas.',
    weeklyGoals: [
      'Sem 9 (Días 61–67): Condicionales (0, 1 y 2), consejos y resolver problemas',
      'Sem 10 (Días 68–74): Trabajo, llamadas, emails y pedir aclaraciones',
      'Sem 11 (Días 75–81): Fluidez natural, modismos, storytelling de 60 segundos',
      'Sem 12+ (Días 82–90): Simulaciones integrales, consolidación y Examen Día 90',
    ],
  },
];

export const WEEKS = [
  { week: 1, month: 1, title: 'Semana 1 · Primer contacto y sonidos' },
  { week: 2, month: 1, title: 'Semana 2 · Rutinas y preguntas reales' },
  { week: 3, month: 1, title: 'Semana 3 · Pedir, comprar y modales' },
  { week: 4, month: 1, title: 'Semana 4 · Describir el mundo y cierre M1' },
  { week: 5, month: 2, title: 'Semana 5 · Contar tu pasado sin miedo' },
  { week: 6, month: 2, title: 'Semana 6 · Planes, viajes y futuro' },
  { week: 7, month: 2, title: 'Semana 7 · Comparar, opinar y salud' },
  { week: 8, month: 2, title: 'Semana 8 · Experiencias y cierre M2' },
  { week: 9, month: 3, title: 'Semana 9 · Hipótesis y soluciones' },
  { week: 10, month: 3, title: 'Semana 10 · Trabajo, teléfono y claridad' },
  { week: 11, month: 3, title: 'Semana 11 · Conversación fluida y ritmo' },
  { week: 12, month: 3, title: 'Semana 12 · Recta final y simulacros' },
];

export const METHODOLOGY_GUIDE = {
  realisticExpectation:
    'En 90 días no te vuelves nativo desde cero, pero con 30–45 minutos diarios bien enfocados sí pasas de nivel básico (A1/A2) a comunicarte en viajes, trabajo y conversaciones cotidianas (A2+/B1 sólido), eliminando el miedo a hablar y entendiendo mucho mejor al oído.',
  dailySplit: [
    {
      block: '1. Gramática en contexto',
      minutes: 10,
      when: 'Mañana',
      detail: 'Domina 1 estructura práctica del día, evita errores típicos de hispanohablantes y construye tus propias frases.',
    },
    {
      block: '2. Vocabulario + Repaso SRS',
      minutes: 12,
      when: 'Mediodía / trayectos',
      detail: 'Aprende 5–6 expresiones reales con audio y repasa tus tarjetas pendientes en el mazo inteligente (SM-2).',
    },
    {
      block: '3. Escucha mediante Vídeos (3 pasadas)',
      minutes: 13,
      when: 'Tarde / noche',
      detail: 'Pasada 1 sin subtítulos para entrenar el oído → Pasada 2 con subtítulos en inglés → Pasada 3 repitiendo en voz alta (shadowing) + vídeo real del tema.',
    },
  ],
  videoMethod: [
    {
      step: 'Pasada 1 · Oído puro (sin subtítulos)',
      body: 'Escucha la escena completa fijándote en la idea general y palabras clave, sin leer texto.',
    },
    {
      step: 'Pasada 2 · Conexión sonido-texto (Subtítulos EN)',
      body: 'Activa solo los subtítulos en inglés para descubrir dónde se unen las palabras (connected speech).',
    },
    {
      step: 'Pasada 3 · Shadowing + Vídeo real',
      body: 'Activa EN+ES si hace falta, repite cada frase justo después de la voz y abre un vídeo real del mismo tema en YouTube o carga tu propio vídeo.',
    },
  ],
  fourPillars: [
    {
      title: 'Frases completas (Chunks), no palabras sueltas',
      body: 'Memorizar "would = haría" bloquea. Memorizar "I would like a coffee" te permite hablar desde el día 1 en automático.',
    },
    {
      title: 'Shadowing diario (músculo + oído)',
      body: 'Tu boca necesita entrenar sonidos que no existen en español (/θ/, /ð/, /v/, /ʃ/, vocales cortas/largas). Repetir en voz alta 10 min/día vale más que 1 hora leyendo en silencio.',
    },
    {
      title: 'Repetición espaciada (SM-2)',
      body: 'En lugar de repasar todo cada semana, la app te muestra cada expresión justo antes de que tu cerebro la olvide.',
    },
    {
      title: 'Inmersión en tu iPhone y iPad',
      body: 'Activa subtítulos en inglés en series que ya conoces, usa podcasts cortos a 0.9x en desplazamientos y, a partir del Día 31, pon tu iPhone o iPad en inglés.',
    },
  ],
  iosTips: [
    'En Safari de iPhone o iPad: pulsa Compartir (cuadrado con flecha) → "Añadir a pantalla de inicio" para usar English 90 a pantalla completa como app nativa.',
    'Para mejorar la voz en iPhone/iPad: Ajustes → Accesibilidad → Contenido leído → Voces → Inglés → descarga una voz "Mejorada" (Samantha o Daniel).',
    'Usa el dictado del teclado de iOS en inglés (icono de micrófono) dentro del Laboratorio o Notas para comprobar si el sistema entiende tu pronunciación.',
    'Sincroniza tu progreso entre iPhone y iPad desde Perfil → Exportar copia en Archivos (iCloud Drive) o copiar código por Portapapeles Universal.',
  ],
};

export const IRREGULAR_VERBS = [
  { base: 'be', past: 'was / were', part: 'been', es: 'ser / estar' },
  { base: 'have', past: 'had', part: 'had', es: 'tener / haber' },
  { base: 'do', past: 'did', part: 'done', es: 'hacer' },
  { base: 'go', past: 'went', part: 'gone', es: 'ir' },
  { base: 'get', past: 'got', part: 'got / gotten', es: 'conseguir / llegar' },
  { base: 'make', past: 'made', part: 'made', es: 'hacer / fabricar' },
  { base: 'know', past: 'knew', part: 'known', es: 'saber / conocer' },
  { base: 'think', past: 'thought', part: 'thought', es: 'pensar / creer' },
  { base: 'take', past: 'took', part: 'taken', es: 'tomar / llevar' },
  { base: 'see', past: 'saw', part: 'seen', es: 'ver' },
  { base: 'come', past: 'came', part: 'come', es: 'venir' },
  { base: 'give', past: 'gave', part: 'given', es: 'dar' },
  { base: 'find', past: 'found', part: 'found', es: 'encontrar' },
  { base: 'tell', past: 'told', part: 'told', es: 'contar / decir a alguien' },
  { base: 'say', past: 'said', part: 'said', es: 'decir' },
  { base: 'buy', past: 'bought', part: 'bought', es: 'comprar' },
  { base: 'pay', past: 'paid', part: 'paid', es: 'pagar' },
  { base: 'leave', past: 'left', part: 'left', es: 'salir / dejar' },
  { base: 'feel', past: 'felt', part: 'felt', es: 'sentir' },
  { base: 'speak', past: 'spoke', part: 'spoken', es: 'hablar' },
  { base: 'write', past: 'wrote', part: 'written', es: 'escribir' },
  { base: 'read', past: 'read (/red/)', part: 'read (/red/)', es: 'leer' },
  { base: 'meet', past: 'met', part: 'met', es: 'quedar / conocer' },
  { base: 'understand', past: 'understood', part: 'understood', es: 'entender' },
];

export const FALSE_FRIENDS = [
  { en: 'actually', looksLike: 'actualmente', realEs: 'en realidad / de hecho', realEn: 'currently = actualmente' },
  { en: 'embarrassed', looksLike: 'embarazada', realEs: 'avergonzado/a', realEn: 'pregnant = embarazada' },
  { en: 'eventually', looksLike: 'eventualmente', realEs: 'finalmente / con el tiempo', realEn: 'possibly / occasionally = eventualmente' },
  { en: 'sensible', looksLike: 'sensible', realEs: 'sensato / razonable', realEn: 'sensitive = sensible' },
  { en: 'realize', looksLike: 'realizar', realEs: 'darse cuenta', realEn: 'carry out / do = realizar' },
  { en: 'attend', looksLike: 'atender', realEs: 'asistir a (un evento)', realEn: 'help / serve = atender' },
  { en: 'success', looksLike: 'suceso', realEs: 'éxito', realEn: 'event / incident = suceso' },
  { en: 'library', looksLike: 'librería', realEs: 'biblioteca', realEn: 'bookshop / bookstore = librería' },
  { en: 'pretend', looksLike: 'pretender', realEs: 'fingir', realEn: 'intend = pretender' },
  { en: 'constipated', looksLike: 'constipado', realEs: 'estreñido', realEn: 'have a cold = estar resfriado' },
];

export const VIDEO_CHANNELS = [
  {
    name: 'BBC Learning English',
    level: 'A2 – B2',
    accent: 'Británico (UK)',
    url: 'https://www.youtube.com/@bbclearningenglish',
    desc: 'Vídeos cortos de 3 a 6 minutos (6 Minute English, The English We Speak) ideales para entrenar oído en iPhone/iPad.',
  },
  {
    name: 'VOA Learning English',
    level: 'A1 – B1',
    accent: 'Americano (US)',
    url: 'https://www.youtube.com/@voalearningenglish',
    desc: 'Inglés hablado un 30% más despacio, pronunciación muy nítida y subtítulos en pantalla para empezar desde cero.',
  },
  {
    name: 'British Council | English',
    level: 'A1 – B1',
    accent: 'Internacional / UK',
    url: 'https://www.youtube.com/@BritishCouncilEnglish',
    desc: 'Escenas cotidianas, entrevistas breves y explicaciones visuales claras de gramática y conversación.',
  },
];
