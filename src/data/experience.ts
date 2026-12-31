import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  SkillGroup,
} from '@/types/portfolio';

export const experiences: ExperienceItem[] = [
  {
    id: 'bpt-internship',
    role: {
      es: 'Full-Stack Software Developer Intern',
      en: 'Full-Stack Software Developer Intern',
    },
    organization: 'Bebidas Purificadas de Tehuacán (BPT)',
    location: {
      es: 'Tehuacán, Puebla, México',
      en: 'Tehuacán, Puebla, Mexico',
    },
    period: {
      es: 'Oct 2026 – Dic 2026',
      en: 'Oct 2026 – Dec 2026',
    },
    type: 'internship',
    summary: {
      es: 'Diseño, desarrollo y despliegue on-premise en intranet corporativa de una plataforma empresarial multiárea para operaciones de planta, calidad e inocuidad (VEN-02) y mantenimiento industrial CMMS (MTO-01).',
      en: 'Architected, developed, and deployed an on-premise corporate intranet platform unifying plant operations, food-safety quality workflows (VEN-02), and industrial maintenance CMMS (MTO-01).',
    },
    highlights: [
      {
        es: 'Diseñé la arquitectura extensible Area Module Registry sobre Next.js, TypeScript, Prisma ORM y MySQL/MariaDB para operar 7 departamentos (Calidad, Mantenimiento CMMS, Ventas, Sistemas, RRHH, Finanzas y Producción) con aislamiento de reglas.',
        en: 'Architected an extensible Area Module Registry on Next.js, TypeScript, Prisma ORM, and MySQL/MariaDB powering 7 departments (Quality, Maintenance CMMS, Sales, IT, HR, Finance, and Production) with clean domain boundaries.',
      },
      {
        es: 'Construí el módulo de Mantenimiento Industrial CMMS digitalizando órdenes de trabajo MTO-01 con flujo secuencial de 4 firmas digitales, control de tiempos de paro, planes preventivos y kardex de refacciones.',
        en: 'Built the Industrial Maintenance CMMS module digitizing MTO-01 work orders with a sequential 4-digital-signature workflow, downtime tracking, preventive maintenance schedules, and spare-parts kardex.',
      },
      {
        es: 'Implementé el módulo de Calidad para trazabilidad del flujo oficial VEN-02 y liberación de inocuidad, además de control de acceso vehicular con evidencias y descarga empaquetada de adjuntos vía JSZip.',
        en: 'Implemented the Quality module for VEN-02 compliance tracking and food-safety release, alongside photographic vehicle entry control and bundled JSZip evidence exports.',
      },
      {
        es: 'Desarrollé la mesa de ayuda multi-departamental con NextAuth, control de acceso por roles (RBAC), SLAs, tablero Kanban, base de conocimiento, notificaciones automáticas (Resend/Nodemailer) y dashboards KPI en vivo (Recharts + SWR).',
        en: 'Delivered the multi-department help desk with NextAuth RBAC, SLA tracking, Kanban boards, knowledge base, automated notifications (Resend/Nodemailer), and live KPI dashboards (Recharts + SWR).',
      },
      {
        es: 'Aseguré continuidad operativa mediante despliegue on-premise en servidor Windows/MySQL, cliente desktop Tauri con actualizaciones por LAN y pruebas automatizadas de reglas críticas en Vitest.',
        en: 'Ensured plant reliability via Windows Server/MySQL on-premise deployment, a Tauri LAN desktop client with local updates, and automated Vitest coverage over critical business rules.',
      },
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Prisma ORM',
      'MySQL / MariaDB',
      'NextAuth',
      'Recharts',
      'SWR',
      'JSZip',
      'Resend / Nodemailer',
      'Tauri (LAN)',
      'Vitest',
    ],
    relatedProjectSlugs: ['bpt-operations'],
  },
  {
    id: 'independent-builder',
    role: {
      es: 'Desarrollador Full-Stack Independiente (Product Builder)',
      en: 'Independent Full-Stack Developer (Product Builder)',
    },
    organization: 'Darknessdlx · Productos Propios & Software Comercial',
    location: {
      es: 'Puebla de Zaragoza, México · Remoto',
      en: 'Puebla de Zaragoza, Mexico · Remote',
    },
    period: {
      es: '2025 – Presente',
      en: '2025 – Present',
    },
    type: 'independent',
    summary: {
      es: 'Concepción, arquitectura y despliegue en producción de productos propios abarcando sistemas serverless con IA en AWS, software comercial nativo de escritorio/móvil, plataformas SaaS y PWAs de baja latencia.',
      en: 'End-to-end architecture, engineering, and production launches across AWS serverless AI systems, commercial native desktop/mobile software, SaaS platforms, and low-latency PWAs.',
    },
    highlights: [
      {
        es: 'DocOps Copilot (Top 30 Hackathon Código Facilito Powered by AWS): plataforma serverless con 11 servicios de AWS, caché determinista SHA-256 en <400 ms ($0 costo IA), Model Routing en Bedrock (Nova Lite/Pro) y 231/231 tests en Vitest.',
        en: 'DocOps Copilot (Top 30 Código Facilito Hackathon Powered by AWS): serverless auditing platform spanning 11 AWS services, <400ms SHA-256 caching ($0 AI cost), Bedrock Nova Lite/Pro routing, and 231/231 passing Vitest tests.',
      },
      {
        es: 'Ecosistema Kick System: suite comercial offline para Windows en Tauri v2 + Rust + SQLite (WAL) + React 19 + app móvil Expo con arbitraje físico a 250 Hz, doble pantalla nativa, importación Excel (calamine) y licencias Ed25519.',
        en: 'Kick System Ecosystem: commercial offline-first Windows suite in Tauri v2 + Rust + SQLite (WAL) + React 19 + Expo companion app featuring 250 Hz controller polling, native dual-screen output, pure-Rust Excel imports (calamine), and Ed25519 signed licensing.',
      },
      {
        es: 'Dojang Control: plataforma SaaS integral para academias de Taekwondo construida con Next.js, React, TypeScript y Supabase, integrando suscripciones y webhooks con Stripe, asistencia por códigos QR, rate-limiting en borde con Upstash Redis, correos con Resend y reportes en ExcelJS.',
        en: 'Dojang Control: end-to-end SaaS platform for Taekwondo academies built with Next.js, React, TypeScript, and Supabase, integrating Stripe subscriptions and webhooks, instant QR attendance check-in, Upstash Redis edge rate limiting, Resend emails, and ExcelJS reporting.',
      },
      {
        es: 'Silbato Pro: PWA deportiva offline de baja latencia desplegada en Docker y Google Cloud Run con síntesis acústica en tiempo real vía Web Audio API (sin archivos de audio), 4 tonos calibrados, temporizador Tabata/HIIT, seguro de bolsillo y Wake Lock API.',
        en: 'Silbato Pro: low-latency offline sports PWA deployed on Docker and Google Cloud Run with real-time Web Audio API synthesis (zero audio files), 4 calibrated tones, Tabata/HIIT interval timer, pocket lock, and Screen Wake Lock API.',
      },
    ],
    stack: [
      'TypeScript',
      'Next.js',
      'React 19',
      'Rust',
      'Tauri v2',
      'React Native / Expo',
      'AWS',
      'PostgreSQL',
      'Prisma ORM',
      'Supabase',
      'Stripe',
      'Docker',
      'Vitest',
    ],
    relatedProjectSlugs: [
      'docops-copilot',
      'kick-system',
      'dojang-control',
      'silbato-pro',
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 'hybridge-university',
    institution: 'Hybridge University',
    degree: {
      es: 'Ingeniería en Software (Computer Software Engineering)',
      en: 'B.S. in Software Engineering',
    },
    period: {
      es: 'Ene 2025 – Dic 2027',
      en: 'Jan 2025 – Dec 2027',
    },
    status: {
      es: 'En curso',
      en: 'In Progress',
    },
    location: {
      es: 'México · Modalidad en línea',
      en: 'Mexico · Online',
    },
    highlights: [
      {
        es: 'Enfoque práctico en arquitectura de software, bases de datos, ingeniería web e Inteligencia Artificial / Deep Learning (CNNs, MLP, LLMs y Computer Vision).',
        en: 'Applied focus on software architecture, databases, web engineering, and AI / Deep Learning (CNNs, MLP, LLMs, and Computer Vision).',
      },
    ],
  },
  {
    id: 'alura-one',
    institution: 'Alura Latam — Oracle Next Education (ONE)',
    degree: {
      es: 'Web/Multimedia Management & Especialización Back-End (Programa ONE)',
      en: 'Oracle Next Education (ONE) — Web & Back-End Specialization',
    },
    period: {
      es: 'Ene 2025 – Dic 2025',
      en: 'Jan 2025 – Dec 2025',
    },
    status: {
      es: 'Completado',
      en: 'Completed',
    },
    location: {
      es: 'Latinoamérica · Remoto',
      en: 'Latin America · Remote',
    },
    highlights: [
      {
        es: 'Formación intensiva en Java, Spring Boot, Spring Data JPA, APIs REST, modelado SQL y fundamentos sólidos de desarrollo web.',
        en: 'Intensive training in Java, Spring Boot, Spring Data JPA, REST APIs, relational SQL modeling, and web engineering fundamentals.',
      },
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'udemy-react-expert',
    title: 'React: De cero a experto',
    issuer: 'Udemy',
    date: {
      es: 'Nov 2026',
      en: 'Nov 2026',
    },
    credentialId: 'UC-2740f954-6256-4c66-a08c-198b203e10bd',
    credentialUrl: 'https://ude.my/UC-2740f954-6256-4c66-a08c-198b203e10bd',
    skills: ['React', 'Custom Hooks', 'Testing', 'Architecture'],
  },
  {
    id: 'udemy-react-typescript',
    title: 'React y TypeScript - La Guía Completa Creando +10 Proyectos',
    issuer: 'Udemy',
    date: {
      es: 'Sept 2026',
      en: 'Sep 2026',
    },
    credentialId: 'UC-d6d53c57-8495-47cc-9b82-ec44918da129',
    credentialUrl: 'https://ude.my/UC-d6d53c57-8495-47cc-9b82-ec44918da129',
    skills: ['React', 'TypeScript', 'Zustand', 'TanStack Query', 'Zod'],
  },
  {
    id: 'udemy-javascript-moderno',
    title: 'Certificado JavaScript Moderno',
    issuer: 'Udemy / Fernando Herrera',
    date: {
      es: 'Mar 2026',
      en: 'Mar 2026',
    },
    credentialId: 'UC-43a37a43-6ae8-4189-b7c0-8833f2792684',
    credentialUrl: 'https://ude.my/UC-43a37a43-6ae8-4189-b7c0-8833f2792684',
    skills: ['JavaScript ESNext', 'Async Patterns', 'Vite', 'Clean Code'],
  },
  {
    id: 'alura-one-advanced',
    title: 'Programa ONE Tech Advanced',
    issuer: 'Alura Latam',
    date: {
      es: 'Nov 2025',
      en: 'Nov 2025',
    },
    credentialId: 'bfc4606d-e60f-4af0-9fe5-0bfdfe8f5f07',
    credentialUrl:
      'https://app.aluracursos.com/program/certificate/bfc4606d-e60f-4af0-9fe5-0bfdfe8f5f07?lang',
    skills: ['Spring Boot', 'REST APIs', 'Back-End', 'SQL'],
  },
  {
    id: 'alura-one-foundation-g8',
    title: 'Programa ONE Tech Foundation G8 - Back End',
    issuer: 'Alura Latam',
    date: {
      es: 'Ago 2025',
      en: 'Aug 2025',
    },
    credentialId: '7c2c080d-f5ed-4ba0-bedb-32d926291138',
    credentialUrl:
      'https://app.aluracursos.com/program/certificate/7c2c080d-f5ed-4ba0-bedb-32d926291138',
    skills: ['Java', 'OOP', 'Git & GitHub', 'Back-End Foundations'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'fullstack-web-mobile',
    name: {
      es: 'Full-Stack Web & Mobile',
      en: 'Full-Stack Web & Mobile',
    },
    description: {
      es: 'Interfaces editoriales rápidas, aplicaciones SPA/SSR y apps móviles compañeras.',
      en: 'Fast editorial interfaces, full-stack web apps, and cross-platform mobile companions.',
    },
    items: [
      'TypeScript',
      'JavaScript (ESNext)',
      'Next.js (App Router)',
      'React 19',
      'React Native / Expo',
      'Node.js',
      'Express',
      'Tailwind CSS',
      'shadcn/ui & Radix UI',
      'Motion',
      'TanStack Query',
      'Zustand',
      'Web Audio API & PWA',
    ],
  },
  {
    id: 'desktop-systems',
    name: {
      es: 'Desktop & Systems',
      en: 'Desktop & Systems',
    },
    description: {
      es: 'Software nativo offline-first con integración de hardware y distribución firmada.',
      en: 'Offline-first native software with hardware polling and cryptographically signed distribution.',
    },
    items: [
      'Tauri v2',
      'Rust',
      'SQLite (WAL)',
      'calamine (Excel Rust)',
      'Ed25519 Signing',
      '250 Hz HID / Gamepad',
      'Dual-Screen Native Output',
      'LAN Auto-Updater',
      'Windows Server Intranet',
    ],
  },
  {
    id: 'cloud-ai',
    name: {
      es: 'Cloud & AI Engineering',
      en: 'Cloud & AI Engineering',
    },
    description: {
      es: 'Pipelines serverless event-driven, orquestación de modelos y despliegue contenerizado.',
      en: 'Event-driven serverless pipelines, LLM model routing, and containerized cloud deployments.',
    },
    items: [
      'AWS Amplify Gen 2',
      'Amazon Bedrock (Nova)',
      'Amazon Textract',
      'DynamoDB & S3',
      'Cognito & AppSync',
      'Lambda, EventBridge & SNS',
      'CloudWatch',
      'Cloudflare Pages & Functions',
      'Google Cloud Run',
      'Vercel & Docker',
      'Python & Deep Learning',
    ],
  },
  {
    id: 'data-quality-architecture',
    name: {
      es: 'Data, Quality & Architecture',
      en: 'Data, Quality & Architecture',
    },
    description: {
      es: 'Modelado relacional, seguridad en bordes, pruebas automatizadas y diseño extensible.',
      en: 'Relational modeling, edge validation, automated testing, and modular domain design.',
    },
    items: [
      'PostgreSQL',
      'MySQL / MariaDB',
      'Prisma ORM',
      'Supabase',
      'MongoDB / Mongoose',
      'Upstash Redis',
      'Stripe & Resend',
      'Java & Spring Boot',
      'Zod & Valibot',
      'Vitest & Jest',
      'TypeScript Strict',
      'RBAC & Multi-Tenant SaaS',
    ],
  },
];
