import type { ProfileData } from '@/types/portfolio';

export const profile: ProfileData = {
  name: 'Bryan Benitez',
  firstName: 'Bryan',
  lastName: 'Benitez',
  handle: 'Darknessdlx',
  email: 'darknessdlx@gmail.com',
  location: {
    es: 'Puebla de Zaragoza, Puebla, México',
    en: 'Puebla de Zaragoza, Puebla, Mexico',
  },
  timezone: 'America/Mexico_City',
  cityCode: 'PUE',
  availability: {
    es: 'Disponible · Presencial, Híbrido o Remoto',
    en: 'Open to Work · On-site, Hybrid, or Remote',
  },
  targetLocations: {
    es: 'Puebla · CDMX · Monterrey · Remoto',
    en: 'Puebla · CDMX · Monterrey · Remote',
  },
  headline: {
    es: 'Full-Stack & AI Software Engineer | TypeScript, Next.js, React, Node.js, AWS & SQL',
    en: 'Full-Stack & AI Software Engineer | TypeScript, Next.js, React, Node.js, AWS & SQL',
  },
  heroHeadlineLines: {
    es: ['Diseño y construyo', 'sistemas reales.'],
    en: ['Engineering systems', 'built to ship.'],
  },
  heroSubtitle: {
    es: 'Full-Stack & AI Software Engineer. Plataformas empresariales, SaaS multitenant, sistemas serverless en AWS y software nativo en Tauri y Rust.',
    en: 'Full-Stack & AI Software Engineer. Enterprise operations platforms, multi-tenant SaaS, AWS serverless AI systems, and native Tauri/Rust software.',
  },
  shortBio: {
    es: 'Ingeniero de Software en formación (Hybridge University) enfocado en convertir requerimientos complejos en productos reales en producción: desde plataformas on-premise y SaaS B2B multitenant hasta copilotos serverless en AWS y software nativo de escritorio.',
    en: 'Software Engineering candidate (Hybridge University) focused on shipping complex requirements to production—from on-premise enterprise platforms and multi-tenant B2B SaaS to AWS serverless AI copilots and native desktop software.',
  },
  extendedBio: [
    {
      es: 'Construyo software con mentalidad de producto e ingeniería rigurosa. Durante mis prácticas profesionales en Bebidas Purificadas de Tehuacán (BPT) diseñé, desarrollé y desplegué en intranet corporativa una plataforma multiárea bajo arquitectura Area Module Registry que digitaliza operaciones críticas de Calidad (VEN-02), Mantenimiento Industrial CMMS (MTO-01 con 4 firmas digitales, paros y kardex de refacciones) y control operativo para 7 áreas.',
      en: 'I build software with a product mindset and strict engineering discipline. During my internship at Bebidas Purificadas de Tehuacán (BPT), I architected, built, and deployed an on-premise multi-department platform powered by an Area Module Registry—digitizing Quality release workflows (VEN-02), Industrial Maintenance CMMS (MTO-01 with 4 digital signatures, downtime logs, and spare-parts kardex), and cross-team operations across 7 departments.',
    },
    {
      es: 'En paralelo he diseñado productos end-to-end que resuelven retos técnicos exigentes: DocOps Copilot (Top 30 en el Hackathon Código Facilito Powered by AWS, integrando 11 servicios de AWS, caché SHA-256 en <400 ms y 231 pruebas unitarias en Vitest), el ecosistema comercial Kick System (desktop offline en Tauri v2 + Rust + SQLite WAL a 250 Hz, licencias Ed25519 y app móvil en Expo), además de productos web en producción como Dojang Control y Silbato Pro.',
      en: 'Alongside enterprise work, I ship end-to-end products tackling demanding systems problems: DocOps Copilot (Top 30 in the Código Facilito Hackathon Powered by AWS, orchestrating 11 AWS services, <400ms SHA-256 caching, and 231 passing Vitest tests), the commercial Kick System ecosystem (offline-first Tauri v2 + Rust + SQLite WAL desktop suite with 250 Hz controller polling, Ed25519 signed licensing, and Expo mobile companion), plus production web products like Dojang Control and Silbato Pro.',
    },
    {
      es: 'Actualmente curso Ingeniería en Software en Hybridge University (2025–2027), completé el programa Oracle Next Education (ONE) en Alura Latam y cuento con 5 certificaciones verificables en React, TypeScript, JavaScript moderno y Back-End. Busco integrarme a un equipo de ingeniería exigente en Puebla, CDMX, Monterrey o en modalidad remota.',
      en: 'I am currently pursuing a B.S. in Software Engineering at Hybridge University (2025–2027), completed the Oracle Next Education (ONE) program at Alura Latam, and hold 5 verifiable credentials across React, TypeScript, modern JavaScript, and Back-End development. I am ready to join a high-bar engineering team in Puebla, Mexico City (CDMX), Monterrey, or remotely.',
    },
  ],
  engineeringPrinciples: [
    {
      id: 'modular-boundaries',
      title: {
        es: 'Arquitectura modular que evoluciona',
        en: 'Modular architecture built to evolve',
      },
      description: {
        es: 'Diseño registros extensibles, fronteras claras de dominio y esquemas validados para sumar nuevas áreas o módulos sin acoplar ni reescribir el núcleo.',
        en: 'I design extensible registries, crisp domain boundaries, and strict schema validation so new areas and features ship without coupling or rewriting the core.',
      },
    },
    {
      id: 'reliability-under-constraints',
      title: {
        es: 'Confiabilidad en entornos reales',
        en: 'Reliability under real-world constraints',
      },
      description: {
        es: 'Desde intranets industriales sin salida a internet hasta torneos en vivo con hardware a 250 Hz: el software debe responder siempre con baja latencia y estado predecible.',
        en: 'From air-gapped industrial intranets to live tournaments with 250 Hz hardware input, production software must remain predictable, fast, and resilient.',
      },
    },
    {
      id: 'cost-aware-cloud',
      title: {
        es: 'Ingeniería Cloud & IA orientada a costo',
        en: 'Cost-aware Cloud & AI engineering',
      },
      description: {
        es: 'Combinar deduplicación determinista (SHA-256), caché inteligente y Model Routing evita llamadas redundantes a LLMs y mantiene costos y latencias bajo control.',
        en: 'Pairing deterministic SHA-256 deduplication, caching, and model routing eliminates redundant LLM inference and keeps latency and cloud spend disciplined.',
      },
    },
    {
      id: 'typed-and-tested',
      title: {
        es: 'Tipado estricto y confianza automatizada',
        en: 'Strict typing and automated confidence',
      },
      description: {
        es: 'TypeScript estricto, validación en bordes con Zod/Valibot y pruebas unitarias automatizadas con Vitest convierten los despliegues en eventos aburridos y seguros.',
        en: 'Strict TypeScript, edge schema validation with Zod/Valibot, and automated Vitest suites turn production deployments into boring, repeatable events.',
      },
    },
  ],
  languages: [
    {
      language: {
        es: 'Español',
        en: 'Spanish',
      },
      level: {
        es: 'Nativo',
        en: 'Native',
      },
      note: {
        es: 'Comunicación técnica, documentación y presentaciones ejecutivas.',
        en: 'Native technical communication, documentation, and executive presentations.',
      },
    },
    {
      language: {
        es: 'Inglés',
        en: 'English',
      },
      level: {
        es: 'B1 — Intermedio',
        en: 'B1 — Intermediate',
      },
      note: {
        es: 'Técnico sólido, lectura/escritura y conversación básica.',
        en: 'Strong technical reading/writing and working conversation.',
      },
    },
  ],
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Darknessdlx',
      handle: '@Darknessdlx',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bryan-benitez-darknessdlx/',
      handle: 'in/bryan-benitez-darknessdlx',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:darknessdlx@gmail.com',
      handle: 'darknessdlx@gmail.com',
    },
  ],
  signals: [
    {
      id: 'signal-aws-top30',
      eyebrow: {
        es: 'Reconocimiento AWS',
        en: 'AWS Recognition',
      },
      title: {
        es: 'Top 30 Hackathon AWS + Código Facilito',
        en: 'Top 30 AWS + Código Facilito Hackathon',
      },
      description: {
        es: 'DocOps Copilot · 11 servicios AWS, caché SHA-256 <400ms y 231/231 tests.',
        en: 'DocOps Copilot · 11 AWS services, <400ms SHA-256 cache & 231/231 tests.',
      },
      href: '/work/docops-copilot',
      accentColor: '#6366F1',
      icon: 'award',
      previewImage: '/projects/docops-copilot.png',
    },
    {
      id: 'signal-bpt-internship',
      eyebrow: {
        es: 'Prácticas Profesionales en BPT',
        en: 'Software Internship at BPT',
      },
      title: {
        es: 'Plataforma Operaciones & CMMS',
        en: 'Operations & CMMS Platform',
      },
      description: {
        es: 'Area Module Registry en 7 áreas, flujo VEN-02 y mantenimiento MTO-01 en intranet.',
        en: '7-area Module Registry, VEN-02 quality release & MTO-01 CMMS on corporate intranet.',
      },
      href: '/work/bpt-operations',
      accentColor: '#38BDF8',
      icon: 'factory',
      previewImage: '/projects/bpt-operations.png',
    },
    {
      id: 'signal-kick-system',
      eyebrow: {
        es: 'Ecosistema Kick System',
        en: 'Kick System Ecosystem',
      },
      title: {
        es: 'Tauri v2 · Rust · React 19 · Expo',
        en: 'Tauri v2 · Rust · React 19 · Expo',
      },
      description: {
        es: 'Software nativo offline a 250 Hz, doble pantalla y licencias firmadas Ed25519.',
        en: 'Offline native 250 Hz scoring engine, dual-screen display & Ed25519 signed licensing.',
      },
      href: '/work/kick-system',
      accentColor: '#818CF8',
      icon: 'cpu',
      previewImage: '/projects/kick-system-desktop.png',
    },
    {
      id: 'signal-education-certs',
      eyebrow: {
        es: 'Hybridge University & 5 Certificaciones',
        en: 'Hybridge University & 5 Certifications',
      },
      title: {
        es: 'Ing. Software · Udemy & Alura ONE',
        en: 'Software Eng. · Udemy & Alura ONE',
      },
      description: {
        es: 'Formación universitaria en curso más 5 credenciales verificables con enlace directo.',
        en: 'B.S. in Software Engineering in progress plus 5 directly verifiable credentials.',
      },
      href: '/experience',
      accentColor: '#A78BFA',
      icon: 'graduation',
    },
    {
      id: 'signal-open-to-work',
      eyebrow: {
        es: 'Disponible para empleo · CV ATS',
        en: 'Open to Work · ATS Resume',
      },
      title: {
        es: 'Puebla · CDMX · Monterrey · Remoto',
        en: 'Puebla · CDMX · Monterrey · Remote',
      },
      description: {
        es: 'Modalidad presencial, híbrida o remota. Descarga o imprime el CV en formato ATS.',
        en: 'On-site, hybrid, or remote roles. View, print, or export the ATS-ready PDF resume.',
      },
      href: '/cv',
      accentColor: '#34D399',
      icon: 'file-text',
    },
  ],
};
