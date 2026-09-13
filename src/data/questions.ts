import type { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    title: '¿Qué tipo de proyecto libre te entusiasmaría liderar o construir en tu tiempo libre?',
    subtitle: 'Elige la opción que sientas más alineada con tus intereses naturales.',
    category: 'Intereses Principales',
    options: [
      {
        id: 'q1_r',
        text: 'Ensamblar una computadora, configurar una red hogareña o programar un dispositivo con Arduino/IoT.',
        riasecScores: { R: 3, I: 1 },
      },
      {
        id: 'q1_i',
        text: 'Investigar una hipótesis científica, analizar un dataset masivo o descubrir la causa raíz de un problema complejo.',
        riasecScores: { I: 3, C: 1 },
      },
      {
        id: 'q1_a',
        text: 'Diseñar la identidad visual de una marca, ilustrar un cómic digital o crear la interfaz de una aplicación.',
        riasecScores: { A: 3, E: 1 },
      },
      {
        id: 'q1_s',
        text: 'Organizar un taller de mentoría, coordinar voluntariados o capacitar a personas en habilidades digitales.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q1_e',
        text: 'Crear una startup de comercio electrónico, pitcherar una idea de negocio o liderar un equipo de ventas.',
        riasecScores: { E: 3, S: 1 },
      },
      {
        id: 'q1_c',
        text: 'Diseñar un sistema de control financiero, automatizar hojas de cálculo o auditar la calidad de un proceso.',
        riasecScores: { C: 3, R: 1 },
      },
    ],
  },
  {
    id: 2,
    title: 'Ante un desafío en tu entorno de estudio o trabajo, ¿cuál es tu fortaleza natural?',
    subtitle: 'Piensa en el rol que sueles asumir espontáneamente.',
    category: 'Resolución de Problemas',
    options: [
      {
        id: 'q2_r',
        text: 'Meter las manos en el código/herramientas para arreglar el error técnico de inmediato.',
        riasecScores: { R: 3, C: 1 },
      },
      {
        id: 'q2_i',
        text: 'Descomponer el problema en variables, buscar patrones y verificar teorías antes de actuar.',
        riasecScores: { I: 3, R: 1 },
      },
      {
        id: 'q2_a',
        text: 'Proponer una alternativa innovadora o fuera de lo común que rompa con lo tradicional.',
        riasecScores: { A: 3, I: 1 },
      },
      {
        id: 'q2_s',
        text: 'Escuchar a las partes involucradas, calmar las tensiones y facilitar la colaboración del grupo.',
        riasecScores: { S: 3, A: 1 },
      },
      {
        id: 'q2_e',
        text: 'Tomar la iniciativa rápida, negociar recursos y empujar al equipo a cumplir los objetivos.',
        riasecScores: { E: 3, C: 1 },
      },
      {
        id: 'q2_c',
        text: 'Revisar la documentación, crear un check-list detallado y asegurar que todo siga las normas.',
        riasecScores: { C: 3, I: 1 },
      },
    ],
  },
  {
    id: 3,
    title: '¿Qué ambiente de trabajo o estudio te resulta más estimulante?',
    subtitle: 'El entorno influye directamente en tu productividad y bienestar.',
    category: 'Entorno Ideal',
    options: [
      {
        id: 'q3_r',
        text: 'Laboratorios de hardware, servidores, centros técnicos o espacios donde pueda construir cosas tangibles.',
        riasecScores: { R: 3, I: 1 },
      },
      {
        id: 'q3_i',
        text: 'Centros de investigación, entornos académicos o equipos de R&D de empresas tecnológicas.',
        riasecScores: { I: 3, A: 1 },
      },
      {
        id: 'q3_a',
        text: 'Estudios de diseño, agencias creativas, producción multimedia o entornos flexibles y dinámicos.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q3_s',
        text: 'Espacios de enseñanza, ONGs, departamentos de People Operations / RRHH o centros de salud.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q3_e',
        text: 'Oficinas ejecutivas, salas de reuniones con clientes, incubadoras de startups o eventos de networking.',
        riasecScores: { E: 3, S: 1 },
      },
      {
        id: 'q3_c',
        text: 'Entornos ordenados y predecibles con metas claras, estructuras organizadas y procesos bien definidos.',
        riasecScores: { C: 3, R: 1 },
      },
    ],
  },
  {
    id: 4,
    title: 'Si te invitan a realizar una capacitación intensiva de 3 meses, ¿cuál elegirías?',
    subtitle: 'Selecciona la materia que despierta tu curiosidad por aprender.',
    category: 'Habilidades de Futuro',
    options: [
      {
        id: 'q4_r',
        text: 'Ciberseguridad Práctica e Infraestructura de Servidores en la Nube (DevOps).',
        riasecScores: { R: 3, C: 1 },
      },
      {
        id: 'q4_i',
        text: 'Inteligencia Artificial, Machine Learning y Ciencia de Datos Avanzada.',
        riasecScores: { I: 3, R: 1 },
      },
      {
        id: 'q4_a',
        text: 'Diseño de Experiencia de Usuario (UX/UI), 3D Render y Motion Graphics.',
        riasecScores: { A: 3, I: 1 },
      },
      {
        id: 'q4_s',
        text: 'Psicología Organizacional, Coaching Profesional y Gestión del Talento.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q4_e',
        text: 'Estrategias de Growth Marketing, Negociación Internacional y Producto Digital.',
        riasecScores: { E: 3, A: 1 },
      },
      {
        id: 'q4_c',
        text: 'Business Intelligence, Gestión Financiera y Automatización de Procesos (RPA).',
        riasecScores: { C: 3, I: 1 },
      },
    ],
  },
  {
    id: 5,
    title: '¿Qué valoras más en tu desarrollo profesional futuro?',
    subtitle: 'El criterio que guía tus metas a mediano y largo plazo.',
    category: 'Valores Profesionales',
    options: [
      {
        id: 'q5_r',
        text: 'Ser un especialista técnico de alto nivel capaz de dominar herramientas complejas.',
        riasecScores: { R: 3, I: 1 },
      },
      {
        id: 'q5_i',
        text: 'Aportar conocimiento científico o tecnológico que revolucione la comprensión de un tema.',
        riasecScores: { I: 3, A: 1 },
      },
      {
        id: 'q5_a',
        text: 'Tener libertad creativa total para diseñar conceptos únicos y dejar una huella estética.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q5_s',
        text: 'Sentir que mi trabajo diario transforma vidas y genera un impacto positivo directo en la sociedad.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q5_e',
        text: 'Construir independencia económica, liderar organizaciones y alcanzar altas posiciones de decisión.',
        riasecScores: { E: 3, C: 1 },
      },
      {
        id: 'q5_c',
        text: 'Garantizar estabilidad, eficiencia impecable y excelente reputación por la calidad de mis entregables.',
        riasecScores: { C: 3, R: 1 },
      },
    ],
  },
  {
    id: 6,
    title: '¿Cómo prefieres interactuar con la tecnología y los datos en tu día a día?',
    subtitle: 'La tecnología atraviesa todas las profesiones modernas.',
    category: 'Afinidad Tecnológica',
    options: [
      {
        id: 'q6_r',
        text: 'Configurando hardware, armando soluciones físicas o resolviendo glitches de sistemas.',
        riasecScores: { R: 3, C: 1 },
      },
      {
        id: 'q6_i',
        text: 'Escribiendo scripts, analizando métricas complejas o creando modelos matemáticos predictivos.',
        riasecScores: { I: 3, R: 1 },
      },
      {
        id: 'q6_a',
        text: 'Creando contenido audiovisual, prototipos interactivos o interfaces bellas y funcionales.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q6_s',
        text: 'Usando plataformas colaborativas para conectar comunidades, enseñar o facilitar dinámicas grupales.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q6_e',
        text: 'Analizando tableros de conversión, KPIs de negocio y herramientas de gestión comercial.',
        riasecScores: { E: 3, C: 1 },
      },
      {
        id: 'q6_c',
        text: 'Manteniendo bases de datos estructuradas, asegurando ciber-cumplimiento y registros impecables.',
        riasecScores: { C: 3, I: 1 },
      },
    ],
  },
  {
    id: 7,
    title: '¿Qué tipo de lectura, documental o contenido despierta tu interés en YouTube o Podcasts?',
    subtitle: 'Tus hábitos de entretenimiento revelan inclinaciones espontáneas.',
    category: 'Intereses Personales',
    options: [
      {
        id: 'q7_r',
        text: 'Canales de ingeniería, restauración de tecnología, robótica o proyectos DIY (hazlo tú mismo).',
        riasecScores: { R: 3, I: 1 },
      },
      {
        id: 'q7_i',
        text: 'Documentales sobre astrofísica, neurociencia, biotecnología o avances en IA.',
        riasecScores: { I: 3, A: 1 },
      },
      {
        id: 'q7_a',
        text: 'Análisis de cine, diseño, tendencias de arte digital, arquitectura o producción musical.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q7_s',
        text: 'Podcasts de comportamiento humano, sociología, psicología, educación o bienestar mental.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q7_e',
        text: 'Biografías de emprendedores, historias de empresas unicornio, finanzas e inversiones.',
        riasecScores: { E: 3, C: 1 },
      },
      {
        id: 'q7_c',
        text: 'Guías de productividad, organización del tiempo, métodos de trabajo o análisis económico estructurado.',
        riasecScores: { C: 3, R: 1 },
      },
    ],
  },
  {
    id: 8,
    title: 'En un trabajo grupal o de equipo, ¿cuál es la tarea que asumes con más soltura?',
    subtitle: 'El rol donde aportas más valor a tus pares.',
    category: 'Trabajo Colaborativo',
    options: [
      {
        id: 'q8_r',
        text: 'Implementar la solución técnica y garantizar que todos los sistemas funcionen sin fallas.',
        riasecScores: { R: 3, C: 1 },
      },
      {
        id: 'q8_i',
        text: 'Investigar las fuentes de información y validar que los datos sean rigurosos y exactos.',
        riasecScores: { I: 3, R: 1 },
      },
      {
        id: 'q8_a',
        text: 'Dar el toque estético al proyecto, diseñar las diapositivas o preparar la narrativa visual.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q8_s',
        text: 'Mantener al grupo motivado, resolver malentendidos y asegurar que todos participen.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q8_e',
        text: 'Presentar el proyecto al público o clientes, defender las ideas y conseguir la aprobación.',
        riasecScores: { E: 3, A: 1 },
      },
      {
        id: 'q8_c',
        text: 'Cronometrar los entregables, dar formato al documento final y controlar el cumplimiento del calendario.',
        riasecScores: { C: 3, I: 1 },
      },
    ],
  },
  {
    id: 9,
    title: '¿Cuál de los siguientes logros te produciría mayor orgullo personal?',
    subtitle: 'Tus aspiraciones personales definen tu satisfacción laboral.',
    category: 'Motivación Interna',
    options: [
      {
        id: 'q9_r',
        text: 'Haber construido una plataforma o sistema robusto que funcione de forma autónoma y confiable.',
        riasecScores: { R: 3, I: 1 },
      },
      {
        id: 'q9_i',
        text: 'Publicar una investigación o algoritmo que abra una nueva frontera en mi área de conocimiento.',
        riasecScores: { I: 3, C: 1 },
      },
      {
        id: 'q9_a',
        text: 'Crear una obra, diseño o experiencia interactiva reconocida internacionalmente por su belleza.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q9_s',
        text: 'Saber que gracias a mi orientación o enseñanza, cientos de personas mejoraron su calidad de vida.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q9_e',
        text: 'Fundar una empresa próspera que genere empleos y cree un nuevo estándar en la industria.',
        riasecScores: { E: 3, C: 1 },
      },
      {
        id: 'q9_c',
        text: 'Diseñar un proceso organizacional tan perfecto que reduzca errores y optimice recursos masivamente.',
        riasecScores: { C: 3, R: 1 },
      },
    ],
  },
  {
    id: 10,
    title: '¿Cómo reaccionas ante los cambios imprevistos o la incertidumbre?',
    subtitle: 'Tu estilo de adaptabilidad frente a la variabilidad.',
    category: 'Estilo de Adaptación',
    options: [
      {
        id: 'q10_r',
        text: 'Pruebo soluciones prácticas paso a paso hasta que encuentro la causa concreta de la falla.',
        riasecScores: { R: 3, C: 1 },
      },
      {
        id: 'q10_i',
        text: 'Pauso, estudio el contexto con objetividad y busco nueva información antes de sacar conclusiones.',
        riasecScores: { I: 3, R: 1 },
      },
      {
        id: 'q10_a',
        text: 'Abrazo el cambio como una oportunidad creativa para reinventar el camino con soltura.',
        riasecScores: { A: 3, S: 1 },
      },
      {
        id: 'q10_s',
        text: 'Busco contención en mis pares, converso la situación y adapto el plan pensando en el grupo.',
        riasecScores: { S: 3, E: 1 },
      },
      {
        id: 'q10_e',
        text: 'Veo la incertidumbre como una ventaja competitiva para tomar acción rápida y ganar terreno.',
        riasecScores: { E: 3, A: 1 },
      },
      {
        id: 'q10_c',
        text: 'Establezco un nuevo plan de contingencia detallado para recuperar el control y el orden lo antes posible.',
        riasecScores: { C: 3, I: 1 },
      },
    ],
  },
];
