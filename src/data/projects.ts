import type { ProjectCaseStudy, SecondaryProject } from '@/types/portfolio';

export const flagshipProjects: ProjectCaseStudy[] = [
  {
    slug: 'docops-copilot',
    title: {
      es: 'DocOps Copilot',
      en: 'DocOps Copilot',
    },
    shortTitle: {
      es: 'DocOps Copilot',
      en: 'DocOps Copilot',
    },
    tagline: {
      es: 'Copiloto serverless de auditoría financiera y contractual sobre 11 servicios de AWS.',
      en: 'Serverless financial & contract auditing copilot orchestrated across 11 AWS services.',
    },
    summary: {
      es: 'Plataforma reconocida en el Top 30 del Hackathon Código Facilito Powered by AWS. Detecta sobrecobros frente a contrato, bloquea facturas duplicadas en <400 ms con caché SHA-256 ($0 costo IA) y expone cláusulas de riesgo con citas verificables y telemetría en vivo.',
      en: 'Recognized in the Top 30 of the Código Facilito Hackathon Powered by AWS. Detects invoice overcharges against active contracts, blocks duplicate bills in <400ms via SHA-256 caching ($0 AI cost), and surfaces risky clauses with clickable citations and live telemetry.',
    },
    category: 'ai-cloud',
    visibility: 'public',
    layoutVariant: 1,
    accentColor: '#6366F1',
    image: '/projects/docops-copilot.png',
    year: '2026',
    role: {
      es: 'Arquitecto Cloud & Full-Stack Lead',
      en: 'Cloud Architect & Full-Stack Lead',
    },
    deliverables: [
      { es: 'Arquitectura Serverless AWS', en: 'AWS Serverless Architecture' },
      { es: 'Pipeline OCR + Model Routing IA', en: 'OCR + AI Model Routing Pipeline' },
      { es: 'Dashboard Telemetría React 19', en: 'React 19 Live Telemetry Dashboard' },
      { es: 'Suite de 231 Tests Vitest', en: '231-Test Vitest Suite' },
    ],
    stack: [
      'AWS Amplify Gen 2',
      'Amazon Bedrock',
      'Amazon Textract',
      'DynamoDB',
      'Cognito RBAC',
      'AppSync',
      'EventBridge',
      'AWS Lambda',
      'SNS',
      'CloudWatch',
      'React 19',
      'TypeScript',
      'Recharts',
      'Vitest',
    ],
    metrics: [
      {
        value: 'Top 30',
        label: {
          es: 'Hackathon AWS + Código Facilito',
          en: 'AWS + Código Facilito Hackathon',
        },
      },
      {
        value: '11',
        label: {
          es: 'Servicios de AWS integrados',
          en: 'Integrated AWS Services',
        },
      },
      {
        value: '<400ms',
        label: {
          es: 'Caché SHA-256 ($0 costo IA)',
          en: 'SHA-256 Cache ($0 AI Cost)',
        },
      },
      {
        value: '231/231',
        label: {
          es: 'Pruebas unitarias en Vitest',
          en: 'Passing Vitest Unit Tests',
        },
      },
    ],
    problem: {
      es: 'Las PyMEs revisan manualmente decenas de facturas y contratos al mes, exponiéndose a sobrecobros silenciosos, pagos duplicados y cláusulas abusivas. Enviar cada PDF directamente a modelos frontier genera latencia alta, alucinaciones sin respaldo documental y costos insostenibles por inferencia repetida.',
      en: 'SMBs manually audit dozens of invoices and supplier contracts every month, leaving room for silent overcharges, duplicate payments, and unfavorable clauses. Blindly forwarding every PDF to heavyweight frontier LLMs leads to high latency, unverifiable hallucinations, and unsustainable inference bills.',
    },
    solution: {
      es: 'Construí un pipeline serverless event-driven en AWS Amplify Gen 2 que calcula primero un hash determinista SHA-256 sobre DynamoDB para interceptar documentos duplicados en menos de 400 ms sin consumir un solo token de Bedrock. Los documentos nuevos pasan por OCR estructurado en Amazon Textract y un router inteligente entre Amazon Bedrock Nova Lite y Nova Pro que produce hallazgos auditables con citas clicables, RBAC con Cognito y observabilidad en tiempo real.',
      en: 'I engineered an event-driven serverless pipeline on AWS Amplify Gen 2 that computes a deterministic SHA-256 fingerprint against DynamoDB first—intercepting duplicate invoices in under 400ms with zero Bedrock spend. New documents flow through Amazon Textract for structured extraction and an Amazon Bedrock model router balancing Nova Lite and Nova Pro to deliver auditable findings with clickable citations, Cognito RBAC, and live telemetry.',
    },
    architectureSteps: [
      {
        id: 'ingestion-rbac',
        label: {
          es: 'Ingesta Segura & RBAC',
          en: 'Secure Ingestion & RBAC',
        },
        description: {
          es: 'Carga controlada desde React 19 con autenticación y roles en Amazon Cognito hacia buckets S3 aislados.',
          en: 'Authenticated upload from React 19 with Amazon Cognito role-based access into isolated S3 buckets.',
        },
        tech: ['AWS Amplify Gen 2', 'Cognito', 'Amazon S3'],
      },
      {
        id: 'sha256-dedup',
        label: {
          es: 'Deduplicación Determinista SHA-256',
          en: 'Deterministic SHA-256 Deduplication',
        },
        description: {
          es: 'Verificación de huella criptográfica en DynamoDB que resuelve duplicados en <400 ms con $0 de costo en IA.',
          en: 'Cryptographic hash lookup in DynamoDB resolving exact duplicates in <400ms at $0 AI inference cost.',
        },
        tech: ['AWS Lambda', 'DynamoDB', 'SHA-256'],
      },
      {
        id: 'ocr-extraction',
        label: {
          es: 'Extracción OCR Estructurada',
          en: 'Structured OCR Extraction',
        },
        description: {
          es: 'Amazon Textract extrae tablas, montos, impuestos y cláusulas conservando coordenadas de página para trazabilidad.',
          en: 'Amazon Textract extracts line items, totals, taxes, and contract clauses while preserving page references.',
        },
        tech: ['Amazon Textract', 'AWS Lambda'],
      },
      {
        id: 'bedrock-routing',
        label: {
          es: 'Model Routing en Amazon Bedrock',
          en: 'Amazon Bedrock Model Routing',
        },
        description: {
          es: 'Enrutamiento dinámico entre Nova Lite (clasificación rápida) y Nova Pro (auditoría contractual profunda y citas).',
          en: 'Dynamic routing between Nova Lite for fast triage and Nova Pro for deep contract auditing and citations.',
        },
        tech: ['Amazon Bedrock', 'Nova Lite', 'Nova Pro'],
      },
      {
        id: 'events-telemetry',
        label: {
          es: 'Alertas Event-Driven & Telemetría',
          en: 'Event-Driven Alerts & Telemetry',
        },
        description: {
          es: 'Orquestación desacoplada vía EventBridge, notificaciones SNS, suscripciones en vivo AppSync y métricas CloudWatch.',
          en: 'Decoupled orchestration over EventBridge, SNS alerts, real-time AppSync updates, and CloudWatch telemetry.',
        },
        tech: ['EventBridge', 'AppSync', 'SNS', 'CloudWatch', 'Recharts'],
      },
    ],
    technicalDecisions: [
      {
        es: 'Caché determinista SHA-256 previo a OCR/LLM: redujo a cero el costo de re-auditoría y garantiza respuestas sub-400 ms ante documentos repetidos.',
        en: 'Deterministic SHA-256 cache before OCR/LLM: eliminated duplicate inference spend and delivered sub-400ms responses for repeated uploads.',
      },
      {
        es: 'Model Routing Nova Lite + Nova Pro en Amazon Bedrock: equilibra velocidad y precisión reservando razonamiento profundo solo para discrepancias complejas.',
        en: 'Amazon Bedrock Nova Lite + Nova Pro routing: balances speed and accuracy by escalating to deep reasoning only for complex contractual anomalies.',
      },
      {
        es: 'Citas clicables ancladas a evidencia OCR: cada alerta financiera apunta al fragmento exacto del contrato o factura para evitar decisiones sobre cajas negras.',
        en: 'Evidence-anchored clickable citations: every financial flag links directly to its source excerpt so finance teams never trust black-box output.',
      },
      {
        es: 'Cobertura exhaustiva con 231 pruebas unitarias en Vitest cubriendo reglas de auditoría, enrutamiento, caché y contratos de datos.',
        en: '231 automated Vitest unit tests validating auditing heuristics, model routing, deduplication logic, and data schemas.',
      },
    ],
    outcomes: [
      {
        es: 'Seleccionado en el Top 30 del Hackathon Código Facilito Powered by AWS entre cientos de equipos participantes.',
        en: 'Selected in the Top 30 of the Código Facilito Hackathon Powered by AWS out of hundreds of participating teams.',
      },
      {
        es: 'Demo público desplegado en producción sobre AWS Amplify Hosting con acceso rápido de evaluación y telemetría real.',
        en: 'Public live demo deployed on AWS Amplify Hosting with quick-access evaluation and live telemetry visualizations.',
      },
      {
        es: '100% de las 231 pruebas unitarias en verde con tipado TypeScript estricto de extremo a extremo.',
        en: '231/231 passing unit tests backed by end-to-end strict TypeScript contracts.',
      },
    ],
    liveUrl: 'https://main.d2t6gx5jglrwdx.amplifyapp.com',
    repoUrl: 'https://github.com/Darknessdlx/docops-copilot',
    badge: {
      es: 'Top 30 · Hackathon AWS + Código Facilito',
      en: 'Top 30 · AWS + Código Facilito Hackathon',
    },
  },
  {
    slug: 'kick-system',
    title: {
      es: 'Ecosistema Kick System',
      en: 'Kick System Ecosystem',
    },
    shortTitle: {
      es: 'Kick System',
      en: 'Kick System',
    },
    tagline: {
      es: 'Suite comercial offline para torneos de Taekwondo: Tauri v2, Rust, React 19 y Expo.',
      en: 'Commercial offline-first Taekwondo tournament suite built with Tauri v2, Rust, React 19 & Expo.',
    },
    summary: {
      es: 'Software nativo para Windows acompañado de portal web y app móvil para jueces. Soporta 1 a 3 controles físicos a 250 Hz o mando Wi-Fi por QR, llaves y Round Robin, importación Excel en Rust puro, doble pantalla nativa, síntesis de audio offline y licencias firmadas con Ed25519.',
      en: 'Native Windows scoring software paired with a Next.js commercial portal and Expo judge companion app. Supports 1–3 physical controllers at 250 Hz or Wi-Fi QR mobile remotes, brackets & Round Robin, pure-Rust Excel imports, native dual-screen output, offline audio synthesis, and Ed25519 signed licensing.',
    },
    category: 'desktop-mobile',
    visibility: 'hybrid',
    layoutVariant: 2,
    accentColor: '#818CF8',
    image: '/projects/kick-system-desktop.png',
    secondaryImage: '/projects/kick-system-web.png',
    year: '2025–2026',
    role: {
      es: 'Creador & Arquitecto Full-Stack / Sistemas',
      en: 'Creator & Full-Stack / Systems Architect',
    },
    deliverables: [
      { es: 'App Nativa Desktop (Tauri v2 + Rust)', en: 'Native Desktop App (Tauri v2 + Rust)' },
      { es: 'App Móvil Compañera (Expo / RN)', en: 'Mobile Companion App (Expo / RN)' },
      { es: 'Portal Comercial & Releases Firmados', en: 'Commercial Web Portal & Signed Releases' },
      { es: 'Motor de Licencias Ed25519 Offline', en: 'Offline Ed25519 Licensing Engine' },
    ],
    stack: [
      'Tauri v2',
      'Rust',
      'SQLite (WAL)',
      'calamine',
      'React 19',
      'TypeScript Strict',
      'Tailwind CSS v4',
      'Zustand',
      'Expo / React Native',
      'Next.js',
      'Ed25519',
    ],
    metrics: [
      {
        value: '100%',
        label: {
          es: 'Operación nativa offline',
          en: 'Offline Native Operation',
        },
      },
      {
        value: '250 Hz',
        label: {
          es: 'Polling USB/BT de controles',
          en: 'USB/BT Controller Polling',
        },
      },
      {
        value: 'Ed25519',
        label: {
          es: 'Licencias y releases firmados',
          en: 'Signed Licensing & Updates',
        },
      },
      {
        value: '3',
        label: {
          es: 'Plataformas (Desktop, Web, Mobile)',
          en: 'Platforms (Desktop, Web, Mobile)',
        },
      },
    ],
    problem: {
      es: 'Los torneos presenciales de Taekwondo operan en gimnasios con conectividad inestable o nula, pero requieren captura instantánea de múltiples jueces simultáneos, proyección en pantalla externa sin latencia, generación de llaves masivas desde Excel y operación comercial confiable sin depender de internet.',
      en: 'Live Taekwondo tournaments run inside crowded arenas with unreliable or nonexistent Wi-Fi, yet demand instantaneous multi-judge input capture, zero-lag secondary screen projection, bulk Excel roster ingestion, and tamper-resistant commercial licensing completely offline.',
    },
    solution: {
      es: 'Diseñé un ecosistema de tres piezas encabezado por una aplicación nativa de Windows en Tauri v2 y Rust con persistencia embebida SQLite en modo WAL. El núcleo en Rust sondea de 1 a 3 controles físicos Xbox/Bluetooth a 250 Hz y aloja un canal Wi-Fi local emparejable vía código QR para la app compañera en Expo. La arquitectura integra ventanas de doble pantalla nativa, importación directa de hojas Excel con calamine, audio sintetizado offline y licenciamiento criptográfico Ed25519.',
      en: 'I engineered a three-part ecosystem anchored by a native Windows app built in Tauri v2 and Rust with embedded SQLite in WAL mode. The Rust core polls 1–3 physical Xbox/Bluetooth controllers at 250 Hz alongside a local Wi-Fi QR pairing bridge for the Expo mobile judge app. The suite includes native dual-screen projection, pure-Rust Excel parsing via calamine, offline synthesized cues, and Ed25519 cryptographic licensing.',
    },
    architectureSteps: [
      {
        id: 'hardware-polling',
        label: {
          es: 'Motor Rust de Arbitraje a 250 Hz',
          en: '250 Hz Rust Scoring Engine',
        },
        description: {
          es: 'Lectura determinista de 1 a 3 controles físicos (USB/Bluetooth) con ventanas de consenso simultáneo entre jueces.',
          en: 'Deterministic 250 Hz polling for 1–3 physical controllers (USB/Bluetooth) with simultaneous judge consensus windows.',
        },
        tech: ['Rust', 'Tauri v2', 'Gamepad HID'],
      },
      {
        id: 'local-lan-mobile',
        label: {
          es: 'Emparejamiento Móvil Wi-Fi por QR',
          en: 'QR Wi-Fi Mobile Judge Bridge',
        },
        description: {
          es: 'Servidor local de baja latencia que conecta teléfonos con la app Expo/React Native sin depender de internet.',
          en: 'Low-latency local network bridge pairing Expo/React Native judge handsets via QR scan without internet access.',
        },
        tech: ['Expo', 'React Native', 'Local LAN'],
      },
      {
        id: 'sqlite-brackets',
        label: {
          es: 'SQLite WAL, Excel y Llaves',
          en: 'SQLite WAL, Excel & Brackets',
        },
        description: {
          es: 'Importación masiva de competidores desde archivos .xlsx en Rust puro (calamine) y graficación de llaves y Round Robin.',
          en: 'Bulk .xlsx roster imports in pure Rust (calamine) feeding automated elimination brackets and Round Robin tables.',
        },
        tech: ['SQLite WAL', 'calamine', 'Zustand'],
      },
      {
        id: 'dual-screen-audio',
        label: {
          es: 'Doble Pantalla Nativa & Audio Offline',
          en: 'Native Dual-Screen & Offline Audio',
        },
        description: {
          es: 'Consola de mesa sincronizada en tiempo real con marcador público HDMI y señalización acústica sintetizada offline.',
          en: 'Operator desk console synced in real time to an external HDMI public scoreboard with offline synthesized acoustic cues.',
        },
        tech: ['React 19', 'Tailwind v4', 'Web Audio'],
      },
      {
        id: 'ed25519-distribution',
        label: {
          es: 'Licencias Ed25519 & Auto-Updater',
          en: 'Ed25519 Licensing & Auto-Updater',
        },
        description: {
          es: 'Verificación offline de licencias firmadas asimétricamente y distribución de instaladores firmados vía GitHub Releases y portal Next.js.',
          en: 'Offline asymmetric license verification paired with signed auto-updates published via GitHub Releases and a Next.js storefront.',
        },
        tech: ['Ed25519', 'GitHub Releases', 'Next.js'],
      },
    ],
    technicalDecisions: [
      {
        es: 'Tauri v2 + Rust en lugar de Electron: instalador liviano, arranque inmediato, acceso directo a hardware a 250 Hz y mínimo consumo de RAM en laptops de torneo.',
        en: 'Tauri v2 + Rust over Electron: lightweight installers, instant startup, deterministic 250 Hz controller polling, and minimal RAM footprint on venue laptops.',
      },
      {
        es: 'SQLite en modo WAL (Write-Ahead Logging): garantiza escrituras seguras ante cortes eléctricos súbitos en gimnasios sin bloquear la interfaz de combate.',
        en: 'Embedded SQLite in WAL mode: guarantees crash-safe persistence during arena power interruptions without blocking live match rendering.',
      },
      {
        es: 'Criptografía Ed25519 para licenciamiento y auto-actualizador: elimina la necesidad de un servidor online el día del evento manteniendo protección real contra manipulación.',
        en: 'Ed25519 asymmetric verification for licensing and updates: removes online activation risk on tournament day while maintaining tamper resistance.',
      },
      {
        es: 'Parseo de Excel en Rust puro con calamine: procesa cientos de competidores y categorías al instante sin dependencias externas de Office.',
        en: 'Pure-Rust Excel ingestion via calamine: parses hundreds of athletes and divisions instantaneously with zero Microsoft Office dependencies.',
      },
    ],
    outcomes: [
      {
        es: 'Producto comercial multiplataforma publicado con portal web en Vercel y canal público de instaladores firmados en GitHub Releases.',
        en: 'Commercial multi-platform product live on Vercel with a public signed release channel on GitHub Releases.',
      },
      {
        es: 'Operación 100% determinista sin conexión a internet soportando arbitraje por gamepad físico o smartphone Wi-Fi.',
        en: '100% deterministic offline operation supporting both physical gamepads and Wi-Fi smartphone judge remotes.',
      },
      {
        es: 'Arquitectura limpia separando estado de combate en React 19 + TypeScript strict del runtime nativo en Rust.',
        en: 'Clean separation between strict TypeScript/React 19 match state and the high-frequency Rust native core.',
      },
    ],
    liveUrl: 'https://kick-system-web.vercel.app',
    releasesUrl: 'https://github.com/Darknessdlx/kick-system-releases',
    badge: {
      es: 'Producto Comercial · Multiplataforma',
      en: 'Commercial Product · Multi-Platform',
    },
  },
  {
    slug: 'bpt-operations',
    title: {
      es: 'Plataforma de Operaciones & CMMS — BPT',
      en: 'Operations & CMMS Platform — BPT',
    },
    shortTitle: {
      es: 'Operaciones & CMMS (BPT)',
      en: 'Operations & CMMS (BPT)',
    },
    tagline: {
      es: 'Sistema empresarial multiárea en intranet para Calidad (VEN-02), Mantenimiento Industrial CMMS (MTO-01) y operaciones de planta.',
      en: 'On-premise multi-department platform powering Quality (VEN-02), Industrial Maintenance CMMS (MTO-01), and plant operations.',
    },
    summary: {
      es: 'Diseñada, construida y desplegada durante mis prácticas profesionales en Bebidas Purificadas de Tehuacán (BPT). Su arquitectura Area Module Registry unifica 7 áreas con mesa de ayuda, RBAC, SLAs, Kanban, flujo de inocuidad VEN-02, órdenes MTO-01 con 4 firmas digitales, kardex de refacciones y despliegue on-premise en Windows/MySQL.',
      en: 'Architected, built, and deployed during my software engineering internship at Bebidas Purificadas de Tehuacán (BPT). Its extensible Area Module Registry unifies 7 departments with help desk, RBAC, SLAs, Kanban, VEN-02 food-safety release, MTO-01 work orders with 4 digital signatures, spare-parts kardex, and Windows/MySQL intranet deployment.',
    },
    category: 'enterprise',
    visibility: 'private',
    layoutVariant: 3,
    accentColor: '#38BDF8',
    image: '/projects/bpt-operations.png',
    year: '2026',
    role: {
      es: 'Full-Stack Software Developer Intern',
      en: 'Full-Stack Software Developer Intern',
    },
    client: {
      es: 'Bebidas Purificadas de Tehuacán (BPT)',
      en: 'Bebidas Purificadas de Tehuacán (BPT)',
    },
    deliverables: [
      { es: 'Arquitectura Area Module Registry (7 áreas)', en: 'Area Module Registry (7 Departments)' },
      { es: 'Módulo Mantenimiento CMMS (MTO-01)', en: 'Industrial Maintenance CMMS (MTO-01)' },
      { es: 'Módulo Calidad & Inocuidad (VEN-02)', en: 'Quality & Food-Safety Module (VEN-02)' },
      { es: 'Despliegue Intranet Windows/MySQL', en: 'Windows/MySQL Intranet Deployment' },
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
      'Resend / Nodemailer',
      'JSZip',
      'Tauri (LAN)',
      'Vitest',
    ],
    metrics: [
      {
        value: '7',
        label: {
          es: 'Áreas en Area Module Registry',
          en: 'Areas in Module Registry',
        },
      },
      {
        value: '4',
        label: {
          es: 'Firmas digitales en flujo MTO-01',
          en: 'Digital Signatures in MTO-01',
        },
      },
      {
        value: '100%',
        label: {
          es: 'Operación on-premise en intranet',
          en: 'On-Premise Intranet Runtime',
        },
      },
      {
        value: 'VEN-02',
        label: {
          es: 'Flujo de calidad e inocuidad',
          en: 'Quality & Sanitation Workflow',
        },
      },
    ],
    problem: {
      es: 'En una planta embotelladora industrial, los procesos de Mantenimiento, Calidad, Sistemas, Ventas, Producción, RRHH y Finanzas suelen fragmentarse en formatos en papel, hojas de cálculo aisladas y correos sin trazabilidad. Un sistema genérico de tickets no cubría requisitos críticos como firmas secuenciales de liberación de inocuidad, control de paros, kardex de refacciones ni operación sin dependencia de la nube.',
      en: 'Inside an industrial beverage plant, Maintenance, Quality, IT, Sales, Production, HR, and Finance workflows often splinter across paper forms, disconnected spreadsheets, and untracked emails. Off-the-shelf ticket trackers could not enforce sequential sanitation sign-offs, downtime accounting, spare-parts inventory kardex, or reliable air-gapped intranet operation.',
    },
    solution: {
      es: 'Diseñé una plataforma modular basada en el patrón Area Module Registry sobre Next.js, TypeScript, Prisma y MySQL/MariaDB. Todas las áreas comparten un núcleo sólido (autenticación NextAuth, RBAC, SLAs, Kanban, base de conocimiento, adjuntos empaquetados con JSZip y dashboards con Recharts/SWR) mientras cada departamento registra formularios, validaciones y estados propios: Calidad ejecuta VEN-02 y liberación de inocuidad; Mantenimiento opera CMMS completo con órdenes MTO-01 de 4 firmas digitales, preventivos y kardex; además de control de acceso vehicular con evidencias.',
      en: 'I designed a modular platform around an Area Module Registry pattern using Next.js, TypeScript, Prisma, and MySQL/MariaDB. All departments share a hardened core (NextAuth, RBAC, SLAs, Kanban, knowledge base, JSZip attachment bundles, and Recharts/SWR dashboards) while registering domain-specific schemas and state machines: Quality runs VEN-02 food-safety releases; Maintenance runs a full CMMS with 4-signature MTO-01 work orders, preventive plans, and spare-parts kardex; alongside photographic vehicle entry control.',
    },
    architectureSteps: [
      {
        id: 'area-module-registry',
        label: {
          es: 'Núcleo Area Module Registry (7 Áreas)',
          en: 'Area Module Registry Core (7 Areas)',
        },
        description: {
          es: 'Registro desacoplado para Calidad, Mantenimiento CMMS, Ventas, Sistemas, RRHH, Finanzas y Producción sin mezclar reglas de negocio.',
          en: 'Decoupled module registry isolating Quality, Maintenance CMMS, Sales, IT, HR, Finance, and Production workflows.',
        },
        tech: ['Next.js', 'TypeScript', 'RBAC', 'NextAuth'],
      },
      {
        id: 'quality-ven02',
        label: {
          es: 'Calidad & Liberación de Inocuidad (VEN-02)',
          en: 'Quality & Food-Safety Release (VEN-02)',
        },
        description: {
          es: 'Digitalización de incidencias de calidad, auditoría documental, evidencia empaquetada (JSZip) y liberación controlada de inocuidad.',
          en: 'Digitized quality incidents, audit trail tracking, bundled JSZip evidence downloads, and gated sanitation release.',
        },
        tech: ['VEN-02', 'JSZip', 'Prisma ORM'],
      },
      {
        id: 'cmms-mto01',
        label: {
          es: 'Mantenimiento Industrial CMMS (MTO-01)',
          en: 'Industrial Maintenance CMMS (MTO-01)',
        },
        description: {
          es: 'Órdenes de trabajo con flujo secuencial de 4 firmas digitales, tiempos de paro, planes preventivos y kardex de refacciones.',
          en: 'Digital work orders enforcing a 4-signature approval chain, downtime tracking, preventive plans, and spare-parts kardex.',
        },
        tech: ['MTO-01', 'CMMS', 'MySQL / MariaDB'],
      },
      {
        id: 'operations-vehicle-kpi',
        label: {
          es: 'Control Vehicular, Kanban & KPIs',
          en: 'Vehicle Control, Kanban & Live KPIs',
        },
        description: {
          es: 'Registro de accesos vehiculares con evidencias, tableros Kanban, motor de SLAs, notificaciones internas y analítica en vivo.',
          en: 'Photographic vehicle gate logging, Kanban boards, SLA engine, internal notifications, and real-time KPI charts.',
        },
        tech: ['Recharts', 'SWR', 'Resend / Nodemailer'],
      },
      {
        id: 'intranet-deployment',
        label: {
          es: 'Despliegue Intranet Windows & Calidad',
          en: 'Windows Intranet Deployment & QA',
        },
        description: {
          es: 'Operación on-premise en servidor Windows con MySQL/MariaDB, cliente desktop LAN con actualizaciones locales y pruebas de negocio en Vitest.',
          en: 'On-premise Windows Server + MySQL/MariaDB hosting, Tauri desktop LAN client with local updates, and Vitest rule tests.',
        },
        tech: ['Windows Server', 'Tauri (LAN)', 'Vitest'],
      },
    ],
    technicalDecisions: [
      {
        es: 'Patrón Area Module Registry: permite incorporar nuevos flujos departamentales de forma declarativa sin convertir los formularios ni la capa de permisos en un monolito frágil.',
        en: 'Area Module Registry pattern: enables declarative onboarding of department workflows without turning forms or permissions into a tangled monolith.',
      },
      {
        es: 'Máquina de estados para 4 firmas digitales en MTO-01: impide cerrar intervenciones técnicas sin validación cruzada de producción, mantenimiento e inocuidad.',
        en: '4-signature state machine on MTO-01: prevents premature ticket closure without cross-functional sign-off from maintenance, production, and quality.',
      },
      {
        es: 'Arquitectura on-premise Windows Server + MySQL/MariaDB con cliente LAN: asegura continuidad operativa total dentro de planta independientemente del enlace externo a internet.',
        en: 'On-premise Windows Server + MySQL/MariaDB topology with LAN client: guarantees uninterrupted plant operations regardless of external internet outages.',
      },
      {
        es: 'Pruebas unitarias con Vitest sobre reglas críticas de SLA, transiciones de firma y cálculos de kardex para prevenir regresiones silenciosas.',
        en: 'Vitest automated coverage over SLA timers, signature transitions, and spare-parts kardex math to prevent silent regressions.',
      },
    ],
    outcomes: [
      {
        es: 'Plataforma desplegada y operativa en la intranet corporativa de Bebidas Purificadas de Tehuacán (BPT) al cierre de prácticas (Oct–Dic 2026).',
        en: 'Deployed and running on Bebidas Purificadas de Tehuacán (BPT) corporate intranet upon internship completion (Oct–Dec 2026).',
      },
      {
        es: 'Centralización de 7 áreas operativas sobre una sola fuente de verdad auditable con permisos RBAC y trazabilidad de punta a punta.',
        en: 'Consolidated 7 operational departments onto a single auditable source of truth with role-based access and end-to-end traceability.',
      },
      {
        es: 'Eliminación de captura duplicada entre papel y hojas de cálculo para órdenes MTO-01, liberación VEN-02, kardex y control vehicular.',
        en: 'Eliminated duplicate paper-to-spreadsheet entry across MTO-01 work orders, VEN-02 releases, spare-parts kardex, and gate control.',
      },
    ],
    badge: {
      es: 'Prácticas Profesionales · Intranet',
      en: 'Software Internship · On-Premise',
    },
    confidentialityNote: {
      es: 'Caso de estudio arquitectónico correspondiente a mis prácticas profesionales en Bebidas Purificadas de Tehuacán (BPT). El repositorio es privado y los visuales son representaciones abstractas sin datos confidenciales de operación.',
      en: 'Architectural case study from my internship at Bebidas Purificadas de Tehuacán (BPT). The repository is proprietary and visuals are intentionally abstracted with zero confidential operational data.',
    },
  },
  {
    slug: 'dojang-control',
    title: {
      es: 'Dojang Control',
      en: 'Dojang Control',
    },
    shortTitle: {
      es: 'Dojang Control',
      en: 'Dojang Control',
    },
    tagline: {
      es: 'Plataforma SaaS integral para gestión de academias de Taekwondo con Stripe, QR y Upstash Redis.',
      en: 'Full-featured SaaS platform for Taekwondo academy operations with Stripe, QR check-in & Upstash Redis.',
    },
    summary: {
      es: 'SaaS diseñado para digitalizar academias deportivas de punta a punta: administración de alumnos y grados, suscripciones y cobros con Stripe, asistencia rápida vía códigos QR, rate-limiting en borde con Upstash Redis, correos transaccionales con Resend y reportes en ExcelJS.',
      en: 'End-to-end SaaS digitizing martial arts academies: student rosters and belt tracking, Stripe recurring billing, instant QR attendance check-in, Upstash Redis edge rate-limiting, Resend transactional emails, and ExcelJS administrative exports.',
    },
    category: 'saas',
    visibility: 'private',
    layoutVariant: 1,
    accentColor: '#A855F7',
    image: '/projects/dojang-control.png',
    year: '2025–2026',
    role: {
      es: 'Founder & Full-Stack Engineer',
      en: 'Founder & Full-Stack Engineer',
    },
    deliverables: [
      { es: 'Plataforma SaaS Next.js + Supabase', en: 'Next.js + Supabase SaaS Platform' },
      { es: 'Integración de Pagos Stripe', en: 'Stripe Billing Integration' },
      { es: 'Check-in QR & Rate Limiting Redis', en: 'QR Check-In & Redis Rate Limiting' },
      { es: 'Correos Resend & Exportación ExcelJS', en: 'Resend Emails & ExcelJS Exports' },
    ],
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Supabase',
      'Stripe',
      'Upstash Redis',
      'Resend',
      'ExcelJS',
      'Motion',
      'shadcn/ui',
      'Zod',
    ],
    metrics: [
      {
        value: 'QR',
        label: {
          es: 'Asistencia sin fricción en clase',
          en: 'Frictionless QR Attendance',
        },
      },
      {
        value: 'Stripe',
        label: {
          es: 'Mensualidades y webhooks seguros',
          en: 'Subscriptions & Verified Webhooks',
        },
      },
      {
        value: 'Redis',
        label: {
          es: 'Protección Upstash Ratelimit',
          en: 'Upstash Edge Rate Limiting',
        },
      },
      {
        value: 'ExcelJS',
        label: {
          es: 'Reportes financieros exportables',
          en: 'Exportable Financial Reports',
        },
      },
    ],
    problem: {
      es: 'Las academias de Taekwondo suelen administrar mensualidades, renovaciones, asistencias y listas de exámenes en libretas o grupos de mensajería, provocando morosidad difícil de rastrear, filas al iniciar clase y horas perdidas conciliando pagos al cierre de mes.',
      en: 'Martial arts academies commonly manage tuition payments, attendance logs, and belt exams across notebooks and chat threads—causing untracked overdue balances, entry bottlenecks before class, and hours lost reconciling monthly revenue.',
    },
    solution: {
      es: 'Construí una aplicación SaaS en Next.js y Supabase que centraliza la operación diaria del dojang: cada alumno cuenta con credencial QR para registro instantáneo en recepción, pagos automatizados con Stripe, correos de confirmación y recordatorios vía Resend, protección de endpoints críticos con Upstash Redis y generación limpia de libros Excel con ExcelJS.',
      en: 'I built a Next.js and Supabase SaaS centralizing daily academy workflows: every student receives a QR pass for instant front-desk check-in, automated Stripe billing, transactional receipts and reminders through Resend, endpoint abuse protection via Upstash Redis, and clean ExcelJS workbook exports.',
    },
    architectureSteps: [
      {
        id: 'app-ui-zod',
        label: {
          es: 'App Router, Motion & Validación Zod',
          en: 'App Router, Motion & Zod Validation',
        },
        description: {
          es: 'Interfaz rápida y responsiva construida con Next.js, shadcn/ui y Motion, con contratos estrictos validados en cliente y servidor.',
          en: 'Responsive operator interface crafted with Next.js, shadcn/ui, and Motion backed by shared client/server Zod schemas.',
        },
        tech: ['Next.js', 'shadcn/ui', 'Motion', 'Zod'],
      },
      {
        id: 'supabase-core',
        label: {
          es: 'Identidad & Persistencia Supabase',
          en: 'Supabase Auth & Persistence',
        },
        description: {
          es: 'Base relacional en PostgreSQL con Supabase Auth administrando perfiles de academia, alumnos, grados e historial de asistencias.',
          en: 'PostgreSQL relational data model with Supabase Auth managing academy workspaces, students, ranks, and attendance history.',
        },
        tech: ['Supabase', 'PostgreSQL', 'TypeScript'],
      },
      {
        id: 'payments-ratelimit',
        label: {
          es: 'Pagos Stripe & Upstash Redis',
          en: 'Stripe Billing & Upstash Redis',
        },
        description: {
          es: 'Flujos de cobro y webhooks firmados de Stripe junto con Upstash Redis/Ratelimit protegiendo formularios y escaneos públicos.',
          en: 'Verified Stripe billing webhooks paired with Upstash Redis rate limiting guarding authentication and public check-in endpoints.',
        },
        tech: ['Stripe', 'Upstash Redis'],
      },
      {
        id: 'qr-comms-excel',
        label: {
          es: 'Check-In QR, Resend & ExcelJS',
          en: 'QR Check-In, Resend & ExcelJS',
        },
        description: {
          es: 'Escaneo QR en segundos, envío automático de recibos y avisos con Resend y descarga de reportes administrativos en .xlsx.',
          en: 'Sub-second QR attendance logging, automated transactional emails via Resend, and structured .xlsx reporting via ExcelJS.',
        },
        tech: ['QR Check-In', 'Resend', 'ExcelJS'],
      },
    ],
    technicalDecisions: [
      {
        es: 'Upstash Redis Ratelimit en rutas sensibles: protege endpoints de check-in, autenticación y correo transaccional con latencia mínima en despliegues serverless.',
        en: 'Upstash Redis rate limiting on sensitive routes: shields check-in, auth, and transactional email endpoints with minimal serverless overhead.',
      },
      {
        es: 'Webhooks idempotentes de Stripe + correos con Resend: mantiene sincronizado el estatus de pago sin intervención manual del instructor.',
        en: 'Idempotent Stripe webhooks paired with Resend: keeps membership statuses and receipts reconciled automatically without manual follow-up.',
      },
      {
        es: 'Exportación nativa con ExcelJS en servidor: ofrece a directores y contadores reportes listos para auditoría conservando la flexibilidad a la que están acostumbrados.',
        en: 'Server-generated ExcelJS workbooks: delivers audit-ready spreadsheets for academy owners and accountants without sacrificing structured DB integrity.',
      },
    ],
    outcomes: [
      {
        es: 'Desplegado en producción en Vercel con interfaz editorial oscura lista para demostración inmediata.',
        en: 'Live production deployment on Vercel with a dark editorial storefront ready for immediate evaluation.',
      },
      {
        es: 'Reducción drástica de fricción en toma de asistencia y seguimiento de mensualidades mediante QR y automatización transaccional.',
        en: 'Eliminated attendance bottlenecks and manual tuition follow-ups through QR passes and transactional automation.',
      },
      {
        es: 'Arquitectura SaaS modular preparada para operar múltiples academias bajo reglas estrictas de validación y límite de tasa.',
        en: 'Modular SaaS foundation engineered to onboard multiple academies with strict validation and edge abuse protection.',
      },
    ],
    liveUrl: 'https://dojang-control-kappa.vercel.app',
    badge: {
      es: 'SaaS en Producción',
      en: 'Production SaaS',
    },
  },
  {
    slug: 'silbato-pro',
    title: {
      es: 'Silbato Pro',
      en: 'Silbato Pro',
    },
    shortTitle: {
      es: 'Silbato Pro',
      en: 'Silbato Pro',
    },
    tagline: {
      es: 'PWA deportiva de baja latencia con motor acústico sintetizado en Web Audio API y despliegue en Google Cloud Run.',
      en: 'Low-latency coaching PWA with real-time Web Audio API synthesis deployed on Google Cloud Run.',
    },
    summary: {
      es: 'Silbato eléctrico profesional para entrenadores que sintetiza 4 tonos calibrados en tiempo real vía Web Audio API —sin archivos MP3 ni latencia de decodificación—, acompañado de compresor/limitador dinámico, temporizador Tabata/HIIT, seguro de bolsillo y Wake Lock API.',
      en: 'Professional electronic coaching whistle synthesizing 4 calibrated acoustic tones in real time through the Web Audio API—zero audio files, zero decode delay—paired with a dynamic compressor/limiter, Tabata/HIIT interval timer, pocket lock, and Screen Wake Lock API.',
    },
    category: 'desktop-mobile',
    visibility: 'private',
    layoutVariant: 2,
    accentColor: '#F59E0B',
    image: '/projects/silbato-pro.png',
    year: '2026',
    role: {
      es: 'Creador & Frontend / Audio Systems Engineer',
      en: 'Creator & Frontend / Audio Systems Engineer',
    },
    deliverables: [
      { es: 'Motor de Síntesis Web Audio API', en: 'Web Audio API Synthesis Engine' },
      { es: 'Temporizador Tabata/HIIT & Cronómetro', en: 'Tabata/HIIT Timer & Stopwatch' },
      { es: 'PWA Offline + Wake Lock + Seguro Táctil', en: 'Offline PWA + Wake Lock + Pocket Lock' },
      { es: 'Despliegue Docker en Google Cloud Run', en: 'Docker Deployment on Google Cloud Run' },
    ],
    stack: [
      'React',
      'TypeScript',
      'Vite PWA',
      'Web Audio API',
      'Wake Lock API',
      'Docker',
      'Google Cloud Run',
    ],
    metrics: [
      {
        value: '0 KB',
        label: {
          es: 'Assets de audio (síntesis pura)',
          en: 'Audio Assets (Pure Synthesis)',
        },
      },
      {
        value: '4',
        label: {
          es: 'Tonos acústicos calibrados',
          en: 'Calibrated Acoustic Tones',
        },
      },
      {
        value: 'PWA',
        label: {
          es: 'Offline + Wake Lock + bolsillo',
          en: 'Offline + Wake Lock + Pocket Lock',
        },
      },
      {
        value: 'Cloud Run',
        label: {
          es: 'Contenedor Docker en GCP',
          en: 'Docker Container on GCP',
        },
      },
    ],
    problem: {
      es: 'Las apps móviles de silbato basadas en archivos MP3 sufren retrasos perceptibles al disparar el sonido, distorsionan en altavoces Bluetooth o de teléfono, dejan de sonar cuando el navegador suspende la pantalla y disparan pitidos accidentales al guardar el teléfono durante una sesión.',
      en: 'MP3-based whistle apps suffer noticeable trigger lag, clip harshly over phone or Bluetooth speakers, stall when mobile browsers sleep the screen, and fire accidental blasts inside a coach’s pocket mid-session.',
    },
    solution: {
      es: 'Desarrollé una PWA instalable con React, TypeScript y Vite que genera cada señal en tiempo real mediante nodos de Web Audio API (osciladores, modulación de trino y cadena de compresor/limitador dinámico) logrando disparo inmediato con 0 KB de archivos de audio. Incorpora 4 tonos deportivos calibrados, temporizador Tabata/HIIT, cronómetro, bloqueo de bolsillo y Wake Lock API, servida en un contenedor Docker sobre Google Cloud Run.',
      en: 'I engineered an installable React + TypeScript + Vite PWA that synthesizes every whistle blast live via the Web Audio API (oscillators, pea-trill modulation, and a dynamic compressor/limiter stage) achieving immediate trigger response with 0 KB of audio files. It bundles 4 calibrated sports tones, a Tabata/HIIT interval timer, stopwatch, pocket-lock guard, and Screen Wake Lock API—containerized in Docker and deployed to Google Cloud Run.',
    },
    architectureSteps: [
      {
        id: 'procedural-synth',
        label: {
          es: 'Síntesis Procedural Web Audio API',
          en: 'Procedural Web Audio API Synth',
        },
        description: {
          es: 'Grafo de osciladores y envolventes ADSR que sintetiza 4 perfiles acústicos calibrados con disparo inmediato y cero descarga de audio.',
          en: 'Oscillator graph and ADSR envelopes generating 4 calibrated whistle profiles with instant attack and zero asset decoding.',
        },
        tech: ['Web Audio API', 'TypeScript'],
      },
      {
        id: 'dynamics-limiter',
        label: {
          es: 'Compresor & Limitador Dinámico',
          en: 'Dynamic Compressor & Limiter',
        },
        description: {
          es: 'Cadena de masterización en vivo (DynamicsCompressorNode) para máxima proyección en cancha sin distorsión ni clipping.',
          en: 'Live mastering chain (DynamicsCompressorNode) maximizing court projection while preventing mobile speaker clipping.',
        },
        tech: ['DynamicsCompressorNode', 'DSP'],
      },
      {
        id: 'coaching-ergonomics',
        label: {
          es: 'Tabata/HIIT, Wake Lock & Seguro Táctil',
          en: 'Tabata/HIIT, Wake Lock & Pocket Lock',
        },
        description: {
          es: 'Intervalos configurables, pantalla siempre activa durante entrenamientos y gesto de desbloqueo para evitar disparos accidentales.',
          en: 'Configurable training intervals, Screen Wake Lock persistence during rounds, and tactile pocket-lock protection.',
        },
        tech: ['Wake Lock API', 'React'],
      },
      {
        id: 'pwa-cloud-run',
        label: {
          es: 'PWA Offline & Google Cloud Run',
          en: 'Offline PWA & Google Cloud Run',
        },
        description: {
          es: 'Service Worker con caché completo para entrenar sin señal, empaquetado en contenedor Docker ligero servido desde GCP Cloud Run.',
          en: 'Full offline Service Worker caching for zero-signal venues, packaged in a lightweight Docker image on GCP Cloud Run.',
        },
        tech: ['Vite PWA', 'Docker', 'Google Cloud Run'],
      },
    ],
    technicalDecisions: [
      {
        es: 'Síntesis en tiempo real en lugar de archivos .mp3/.wav: elimina latencia de red/decodificación, mantiene el bundle ultra ligero y permite control preciso de frecuencia y envolvente.',
        en: 'Real-time DSP synthesis over static .mp3/.wav assets: removes decode latency, keeps payload tiny, and unlocks exact pitch and envelope shaping.',
      },
      {
        es: 'Compresor dinámico + limitador en el bus maestro: protege altavoces de smartphones y bocinas portátiles al mantener alto volumen percibido sin saturación.',
        en: 'Master-bus dynamic compressor and limiter: delivers high perceived loudness on mobile speakers and portable PAs without harsh clipping.',
      },
      {
        es: 'Ergonomía de campo (Wake Lock API + seguro de bolsillo): resuelve fricciones físicas reales de entrenadores al operar el móvil con una sola mano.',
        en: 'Field-tested ergonomics (Screen Wake Lock + pocket lock): solves real physical friction coaches face while operating a phone one-handed.',
      },
    ],
    outcomes: [
      {
        es: 'PWA instalable en iOS y Android con operación 100% offline y respuesta acústica instantánea en cancha.',
        en: 'Installable iOS/Android PWA running 100% offline with instantaneous acoustic trigger response on the field.',
      },
      {
        es: 'Despliegue productivo en contenedor Docker sobre Google Cloud Run con escalado automático a cero.',
        en: 'Production containerized deployment on Google Cloud Run with automatic scale-to-zero efficiency.',
      },
      {
        es: 'Demostración práctica de dominio de APIs nativas del navegador (Web Audio, Wake Lock, Service Workers).',
        en: 'Practical demonstration of native browser platform engineering across Web Audio, Wake Lock, and Service Workers.',
      },
    ],
    badge: {
      es: 'PWA Offline · Web Audio API',
      en: 'Offline PWA · Web Audio API',
    },
  },
];

export const secondaryProjects: SecondaryProject[] = [
  {
    id: 'quiosco-next',
    title: {
      es: 'Quiosco POS',
      en: 'Quiosco POS',
    },
    category: 'fullstack',
    summary: {
      es: 'Sistema full-stack de punto de venta y pedidos para cafetería/restaurante con catálogo por categoría, gestión de órdenes en tiempo real y carga de imágenes en Cloudinary.',
      en: 'Full-stack restaurant ordering kiosk and POS with categorized menus, live kitchen order management, and Cloudinary image uploads.',
    },
    stack: ['Next.js 14', 'TypeScript', 'PostgreSQL', 'Prisma', 'Cloudinary', 'Tailwind CSS'],
    year: '2025',
    liveUrl: 'https://quiosco-next-lilac.vercel.app',
  },
  {
    id: 'uptask',
    title: {
      es: 'UpTask',
      en: 'UpTask',
    },
    category: 'fullstack',
    summary: {
      es: 'Gestor colaborativo de proyectos y tareas con autenticación, roles de colaborador, estados tipo Kanban, historial de cambios y caché optimista con TanStack Query.',
      en: 'Collaborative project and task manager featuring authentication, team permissions, Kanban statuses, activity logs, and optimistic TanStack Query caching.',
    },
    stack: ['React', 'TypeScript', 'TanStack Query', 'Express', 'MongoDB', 'Mongoose'],
    year: '2025',
    liveUrl: 'https://uptask-frontend-gold.vercel.app',
  },
  {
    id: 'teslo-shop',
    title: {
      es: 'Teslo Shop',
      en: 'Teslo Shop',
    },
    category: 'fullstack',
    summary: {
      es: 'E-commerce full-stack con catálogo filtrable, carrito persistente, flujo de checkout y panel administrativo de productos e inventario.',
      en: 'Full-stack e-commerce storefront with filterable catalog, persistent cart, checkout workflow, and product/inventory admin panel.',
    },
    stack: ['React', 'TypeScript', 'Zustand', 'TanStack Query', 'shadcn/ui', 'Tailwind CSS'],
    year: '2026',
  },
  {
    id: 'devtree',
    title: {
      es: 'DevTree',
      en: 'DevTree',
    },
    category: 'fullstack',
    summary: {
      es: 'Plataforma link-in-bio para desarrolladores sobre stack MERN con perfiles públicos personalizables, reordenamiento dinámico de enlaces y avatares en Cloudinary.',
      en: 'Developer link-in-bio platform on the MERN stack featuring customizable public handles, dynamic link ordering, and Cloudinary media storage.',
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    year: '2025',
  },
  {
    id: 'hybridge-ai-dl',
    title: {
      es: 'IA & Deep Learning — Hybridge',
      en: 'AI & Deep Learning — Hybridge',
    },
    category: 'ai-ml',
    summary: {
      es: 'Colección de laboratorios aplicados en Python y Jupyter cubriendo Redes Convolucionales (CNNs), Perceptrón Multicapa (MLP), LLMs, Computer Vision y Análisis de Sentimientos.',
      en: 'Applied Python and Jupyter laboratory portfolio covering Convolutional Neural Networks (CNNs), Multilayer Perceptrons (MLP), LLMs, Computer Vision, and Sentiment Analysis.',
    },
    stack: ['Python', 'Jupyter', 'CNNs', 'MLP', 'LLMs', 'Computer Vision', 'NLP'],
    year: '2025–2026',
    repoUrl: 'https://github.com/Darknessdlx',
  },
  {
    id: 'java-spring-apis',
    title: {
      es: 'APIs Java & Spring Boot',
      en: 'Java & Spring Boot APIs',
    },
    category: 'backend',
    summary: {
      es: 'Servicios REST construidos con Java, Spring Boot, Spring Data JPA y arquitectura MVC (Foro Challenge, LiterAlura y APIs de formación en Alura ONE / DevTalles).',
      en: 'RESTful back-end services engineered with Java, Spring Boot, Spring Data JPA, and MVC patterns (Foro Challenge, LiterAlura, and Alura ONE / DevTalles services).',
    },
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST API', 'MVC', 'SQL'],
    year: '2025',
    repoUrl: 'https://github.com/Darknessdlx',
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return flagshipProjects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectCaseStudy {
  const index = flagshipProjects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return flagshipProjects[0];
  }
  return flagshipProjects[(index + 1) % flagshipProjects.length];
}
