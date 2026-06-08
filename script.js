/**
 * KODIKO.org — Main Application Script
 * Handles i18n, dynamic content, products, modal, form validation, and animations.
 */

'use strict';

/* ==========================================================================
   Configuration & Data
   ========================================================================== */

const SUPPORTED_LANGS = ['en', 'de', 'hu'];
const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'kodiko-lang';

/**
 * Product catalog — add new products here without modifying HTML.
 * Each product supports en, de, and hu translations.
 */
const products = [
  {
    id: 1,
    category: { en: 'AI', de: 'KI', hu: 'AI' },
    image: 'assets/product-ai-workflow.svg',
    translations: {
      en: {
        name: 'KODIKO Workflow Engine',
        shortDescription: 'Orchestrate multi-step business processes with AI-assisted decision nodes and human-in-the-loop approvals.',
        fullDescription: 'The KODIKO Workflow Engine is a self-hosted automation platform that connects your ERP, CRM, email, and internal tools into unified pipelines. Define triggers, conditions, and actions visually — then let AI classify documents, extract data, and route tasks automatically while keeping full audit trails for compliance.',
        features: [
          'Visual workflow builder with drag-and-drop nodes',
          'AI document classification and data extraction',
          'ERPNext, REST API, and webhook integrations',
          'Role-based approvals and escalation rules',
          'Docker-based on-premise deployment'
        ]
      },
      de: {
        name: 'KODIKO Workflow Engine',
        shortDescription: 'Orchestrieren Sie mehrstufige Geschäftsprozesse mit KI-gestützten Entscheidungsknoten und Freigaben.',
        fullDescription: 'Die KODIKO Workflow Engine ist eine selbst gehostete Automatisierungsplattform, die ERP, CRM, E-Mail und interne Tools in einheitliche Pipelines verbindet. Definieren Sie Trigger, Bedingungen und Aktionen visuell — KI klassifiziert Dokumente, extrahiert Daten und leitet Aufgaben automatisch weiter, mit vollständigen Prüfpfaden.',
        features: [
          'Visueller Workflow-Builder mit Drag-and-Drop',
          'KI-Dokumentenklassifizierung und Datenextraktion',
          'ERPNext-, REST-API- und Webhook-Integrationen',
          'Rollenbasierte Freigaben und Eskalationsregeln',
          'Docker-basiertes On-Premise-Deployment'
        ]
      },
      hu: {
        name: 'KODIKO Workflow Engine',
        shortDescription: 'Többlépcsős üzleti folyamatok AI-támogatott döntési pontokkal és jóváhagyásokkal.',
        fullDescription: 'A KODIKO Workflow Engine egy önállóan üzemeltethető automatizálási platform, amely ERP-t, CRM-et, e-mailt és belső eszközöket egyesített folyamatokká köt össze. Vizuálisan definiálhatók triggerek, feltételek és műveletek — az AI osztályozza a dokumentumokat, kinyeri az adatokat és automatikusan irányítja a feladatokat teljes auditnaplóval.',
        features: [
          'Vizuális workflow építő drag-and-drop csomópontokkal',
          'AI dokumentumosztályozás és adatkinyerés',
          'ERPNext, REST API és webhook integrációk',
          'Szerepkör-alapú jóváhagyások és eszkaláció',
          'Docker-alapú on-premise telepítés'
        ]
      }
    }
  },
  {
    id: 2,
    category: { en: 'AI Agents', de: 'KI-Agenten', hu: 'AI Ügynökök' },
    image: 'assets/product-ai-agent.svg',
    translations: {
      en: {
        name: 'KODIKO Agent Studio',
        shortDescription: 'Deploy custom AI agents that answer customer inquiries, assist staff, and execute approved actions.',
        fullDescription: 'KODIKO Agent Studio lets you build domain-specific AI assistants grounded in your company knowledge base. Agents can search internal documentation, draft responses, create ERP records, and hand off to humans when confidence is low — all running on your own infrastructure with your choice of LLM backend.',
        features: [
          'RAG-powered knowledge base integration',
          'Configurable tool calling for ERP and APIs',
          'Multi-channel deployment (web, Slack, email)',
          'Conversation logging and analytics dashboard',
          'Self-hosted with Ollama, vLLM, or cloud API fallback'
        ]
      },
      de: {
        name: 'KODIKO Agent Studio',
        shortDescription: 'Setzen Sie individuelle KI-Agenten ein, die Kundenanfragen beantworten und genehmigte Aktionen ausführen.',
        fullDescription: 'Mit KODIKO Agent Studio erstellen Sie domänenspezifische KI-Assistenten auf Basis Ihrer Unternehmenswissensdatenbank. Agenten durchsuchen interne Dokumentation, erstellen Entwürfe, legen ERP-Datensätze an und übergeben bei geringer Konfidenz an Menschen — alles auf Ihrer eigenen Infrastruktur.',
        features: [
          'RAG-gestützte Wissensdatenbank-Integration',
          'Konfigurierbare Tool-Aufrufe für ERP und APIs',
          'Multi-Channel-Bereitstellung (Web, Slack, E-Mail)',
          'Gesprächsprotokollierung und Analytics-Dashboard',
          'Self-Hosted mit Ollama, vLLM oder Cloud-API-Fallback'
        ]
      },
      hu: {
        name: 'KODIKO Agent Studio',
        shortDescription: 'Egyedi AI ügynökök ügyfélkérdések megválaszolására, munkatársak támogatására és jóváhagyott műveletekre.',
        fullDescription: 'A KODIKO Agent Studio lehetővé teszi vállalati tudásbázison alapuló AI asszisztensek építését. Az ügynökök kereshetnek belső dokumentációban, válaszokat készíthetnek, ERP rekordokat hozhatnak létre és alacsony biztonság esetén emberhez irányítanak — saját infrastruktúrán, választható LLM háttérrel.',
        features: [
          'RAG-alapú tudásbázis integráció',
          'Konfigurálható eszközhívások ERP-hez és API-khoz',
          'Többcsatornás üzembe helyezés (web, Slack, e-mail)',
          'Beszélgetésnaplózás és analitikai irányítópult',
          'Önálló üzemeltetés Ollama, vLLM vagy felhő API-val'
        ]
      }
    }
  },
  {
    id: 3,
    category: { en: 'ERP', de: 'ERP', hu: 'ERP' },
    image: 'assets/product-erp.svg',
    translations: {
      en: {
        name: 'ERPNext Integration Hub',
        shortDescription: 'Pre-built connectors and automation templates for ERPNext sales, inventory, accounting, and HR modules.',
        fullDescription: 'Accelerate your ERPNext rollout with battle-tested integration patterns. Sync e-commerce orders, automate invoice generation from project timesheets, connect warehouse scanners, and push financial data to external reporting systems — all with monitoring, retry logic, and error notifications built in.',
        features: [
          'E-commerce and marketplace order sync',
          'Automated invoicing and payment reconciliation',
          'Custom DocType workflows and server scripts',
          'Bi-directional API sync with external systems',
          'Scheduled reports and executive dashboards'
        ]
      },
      de: {
        name: 'ERPNext Integration Hub',
        shortDescription: 'Vorgefertigte Konnektoren und Automatisierungsvorlagen für ERPNext Vertrieb, Lager, Buchhaltung und HR.',
        fullDescription: 'Beschleunigen Sie Ihre ERPNext-Einführung mit erprobten Integrationsmustern. Synchronisieren Sie E-Commerce-Bestellungen, automatisieren Sie Rechnungen aus Zeiterfassungen, verbinden Sie Scanner und übertragen Sie Finanzdaten an externe Systeme — mit Monitoring, Wiederholungslogik und Fehlerbenachrichtigungen.',
        features: [
          'E-Commerce- und Marktplatz-Bestellsynchronisation',
          'Automatisierte Rechnungsstellung und Zahlungsabgleich',
          'Individuelle DocType-Workflows und Server-Skripte',
          'Bidirektionale API-Synchronisation',
          'Geplante Berichte und Management-Dashboards'
        ]
      },
      hu: {
        name: 'ERPNext Integration Hub',
        shortDescription: 'Előre elkészített csatlakozók és automatizálási sablonok ERPNext értékesítés, készlet, könyvelés és HR modulokhoz.',
        fullDescription: 'Gyorsítsa ERPNext bevezetését bevált integrációs mintákkal. Szinkronizáljon webáruház rendeléseket, automatizáljon számlázást projekt időnyilvántartásból, csatlakoztasson raktári szkennereket és küldjön pénzügyi adatokat külső rendszerekbe — beépített monitorozással és hibakezeléssel.',
        features: [
          'Webáruház és piactér rendelésszinkron',
          'Automatizált számlázás és fizetési egyeztetés',
          'Egyedi DocType munkafolyamatok és szerver szkriptek',
          'Kétirányú API szinkron külső rendszerekkel',
          'Ütemezett jelentések és vezetői irányítópultok'
        ]
      }
    }
  },
  {
    id: 4,
    category: { en: 'Infrastructure', de: 'Infrastruktur', hu: 'Infrastruktúra' },
    image: 'assets/product-infra.svg',
    translations: {
      en: {
        name: 'Self-Hosted Stack Kit',
        shortDescription: 'Production-ready Docker Compose templates for secure, maintainable on-premise business software.',
        fullDescription: 'Deploy your entire business software stack on your own servers with hardened configurations. Includes reverse proxy, SSL automation, database backups, log aggregation, and health monitoring — designed for SMEs and enterprises that require data sovereignty and predictable monthly costs.',
        features: [
          'Docker Compose with Traefik or Nginx reverse proxy',
          'Automated TLS with Let\'s Encrypt or internal CA',
          'PostgreSQL and Redis with backup schedules',
          'Centralized logging and uptime monitoring',
          'Security hardening checklist and update playbook'
        ]
      },
      de: {
        name: 'Self-Hosted Stack Kit',
        shortDescription: 'Produktionsreife Docker-Compose-Vorlagen für sichere On-Premise-Business-Software.',
        fullDescription: 'Betreiben Sie Ihren gesamten Business-Software-Stack auf eigenen Servern mit gehärteten Konfigurationen. Enthält Reverse Proxy, SSL-Automatisierung, Datenbank-Backups, Log-Aggregation und Health-Monitoring — für KMU und Unternehmen mit Datenhoheit und planbaren Kosten.',
        features: [
          'Docker Compose mit Traefik oder Nginx Reverse Proxy',
          'Automatisiertes TLS mit Let\'s Encrypt oder interner CA',
          'PostgreSQL und Redis mit Backup-Zeitplänen',
          'Zentralisierte Protokollierung und Uptime-Monitoring',
          'Security-Hardening-Checkliste und Update-Playbook'
        ]
      },
      hu: {
        name: 'Self-Hosted Stack Kit',
        shortDescription: 'Éles környezetre kész Docker Compose sablonok biztonságos on-premise üzleti szoftverekhez.',
        fullDescription: 'Telepítse teljes üzleti szoftver stackjét saját szerverein megerősített konfigurációkkal. Tartalmaz reverse proxy-t, SSL automatizálást, adatbázis mentéseket, log aggregációt és állapotfigyelést — adatszuverenitást és kiszámítható költségeket igénylő KKV-knak és vállalatoknak.',
        features: [
          'Docker Compose Traefik vagy Nginx reverse proxy-val',
          'Automatizált TLS Let\'s Encrypt vagy belső CA-val',
          'PostgreSQL és Redis mentési ütemezéssel',
          'Központosított naplózás és üzemidő monitorozás',
          'Biztonsági keményítési ellenőrzőlista és frissítési útmutató'
        ]
      }
    }
  },
  {
    id: 5,
    category: { en: 'Integration', de: 'Integration', hu: 'Integráció' },
    image: 'assets/product-api.svg',
    translations: {
      en: {
        name: 'API Bridge Framework',
        shortDescription: 'Connect legacy systems, SaaS tools, and custom apps with reliable, monitored data pipelines.',
        fullDescription: 'The API Bridge Framework standardizes how your systems talk to each other. Map fields between platforms, transform data formats, handle rate limits, and queue failed requests for retry. Ideal for connecting accounting software, shipping providers, CRM platforms, and proprietary internal tools without vendor lock-in.',
        features: [
          'Schema mapping and data transformation engine',
          'Webhook receivers and scheduled polling jobs',
          'Dead-letter queues and automatic retry policies',
          'Real-time sync status dashboard',
          'OpenAPI documentation auto-generation'
        ]
      },
      de: {
        name: 'API Bridge Framework',
        shortDescription: 'Verbinden Sie Legacy-Systeme, SaaS-Tools und individuelle Apps mit zuverlässigen Datenpipelines.',
        fullDescription: 'Das API Bridge Framework standardisiert die Kommunikation zwischen Ihren Systemen. Felder zuordnen, Datenformate transformieren, Rate Limits handhaben und fehlgeschlagene Anfragen zur Wiederholung einreihen. Ideal für Buchhaltung, Versand, CRM und interne Tools ohne Vendor Lock-in.',
        features: [
          'Schema-Mapping und Datentransformations-Engine',
          'Webhook-Empfänger und geplante Polling-Jobs',
          'Dead-Letter-Queues und automatische Wiederholungsrichtlinien',
          'Echtzeit-Sync-Status-Dashboard',
          'Automatische OpenAPI-Dokumentationsgenerierung'
        ]
      },
      hu: {
        name: 'API Bridge Framework',
        shortDescription: 'Örökölt rendszerek, SaaS eszközök és egyedi alkalmazások összekapcsolása megbízható adatcsatornákkal.',
        fullDescription: 'Az API Bridge Framework szabványosítja rendszerei közötti kommunikációt. Mezők leképezése, adatformátumok átalakítása, rate limit kezelés és sikertelen kérések újrapróbálása. Ideális könyvelőszoftverek, szállítók, CRM platformok és belső eszközök összekötéséhez szállítói zárolás nélkül.',
        features: [
          'Séma leképezés és adatátalakító motor',
          'Webhook fogadók és ütemezett lekérdező feladatok',
          'Dead-letter sorok és automatikus újrapróbálási szabályok',
          'Valós idejű szinkron állapot irányítópult',
          'OpenAPI dokumentáció automatikus generálás'
        ]
      }
    }
  },
  {
    id: 6,
    category: { en: 'Web Apps', de: 'Web-Apps', hu: 'Webalkalmazások' },
    image: 'assets/product-webapp.svg',
    translations: {
      en: {
        name: 'Custom Portal Builder',
        shortDescription: 'Rapidly launch customer portals, vendor dashboards, and internal tools with modern web technology.',
        fullDescription: 'Build secure web portals tailored to your business workflows — customer order tracking, vendor submission forms, employee self-service, project collaboration boards, and more. Responsive by default, integrated with your authentication system, and designed for long-term maintainability without framework bloat.',
        features: [
          'Role-based access control and SSO ready',
          'Responsive design for desktop and mobile',
          'Real-time updates via WebSockets or polling',
          'PDF and document generation',
          'Modular architecture for easy feature expansion'
        ]
      },
      de: {
        name: 'Custom Portal Builder',
        shortDescription: 'Starten Sie schnell Kundenportale, Lieferanten-Dashboards und interne Tools mit moderner Webtechnologie.',
        fullDescription: 'Erstellen Sie sichere Webportale für Ihre Geschäftsprozesse — Bestellverfolgung, Lieferantenformulare, Mitarbeiter-Self-Service, Projektzusammenarbeit und mehr. Responsiv, integriert mit Ihrem Authentifizierungssystem und wartbar ohne Framework-Ballast.',
        features: [
          'Rollenbasierte Zugriffskontrolle und SSO-fähig',
          'Responsives Design für Desktop und Mobil',
          'Echtzeit-Updates via WebSockets oder Polling',
          'PDF- und Dokumentenerstellung',
          'Modulare Architektur für einfache Erweiterung'
        ]
      },
      hu: {
        name: 'Custom Portal Builder',
        shortDescription: 'Gyorsan indítható ügyfélportálok, beszállítói irányítópultok és belső eszközök modern webtechnológiával.',
        fullDescription: 'Biztonságos webportálok üzleti munkafolyamataihoz — rendeléskövetés, beszállítói űrlapok, munkavállalói önkiszolgálás, projekt együttműködés és több. Alapból reszponzív, integrált hitelesítéssel és hosszú távú karbantarthatóságra tervezve keretrendszer túlterhelés nélkül.',
        features: [
          'Szerepkör-alapú hozzáférés-vezérlés és SSO kész',
          'Reszponzív design asztali és mobil eszközökre',
          'Valós idejű frissítések WebSocket vagy polling által',
          'PDF és dokumentum generálás',
          'Moduláris architektúra könnyű bővítéshez'
        ]
      }
    }
  }
];

/** UI string translations */
const translations = {
  en: {
    skipLink: 'Skip to main content',
    nav: { home: 'Home', about: 'About', services: 'Services', products: 'Products', technologies: 'Technologies', process: 'Process', contact: 'Contact' },
    hero: {
      badge: 'Enterprise Software & AI Solutions',
      title: 'Building Software, Automating Business, Empowering Growth',
      subtitle: 'KODIKO.org develops custom web applications, AI automations, intelligent agents, business workflow automation, on-premise and self-hosted systems, ERP integrations, API integrations, and digital transformation projects for companies that value security, control, and measurable outcomes.',
      tag1: 'Custom Web Applications', tag2: 'AI Automations', tag3: 'AI Agents',
      tag4: 'Workflow Automation', tag5: 'On-Premise Solutions', tag6: 'Self-Hosted Systems',
      tag7: 'ERP Integrations', tag8: 'API Integrations', tag9: 'Digital Transformation',
      ctaContact: 'Contact Me', ctaProducts: 'My Products'
    },
    about: {
      label: 'About', title: 'Who I Am',
      desc: 'I partner with companies to design, build, and deploy software systems that automate operations, integrate business data, and scale with your organization — from cloud APIs to fully self-hosted infrastructure.',
      rolesTitle: 'I am', expertiseTitle: 'Expertise'
    },
    services: {
      label: 'Services', title: 'What I Deliver',
      desc: 'End-to-end solutions tailored to your business processes, infrastructure requirements, and long-term growth strategy.'
    },
    products: {
      label: 'Products', title: 'My Products',
      desc: 'Ready-to-deploy and customizable solutions built from real-world enterprise automation experience.',
      viewDetails: 'View Details', features: 'Key Features', contactBtn: 'Contact About This Product'
    },
    stats: { label: 'Why KODIKO', title: 'Why Work With Me' },
    tech: {
      label: 'Stack', title: 'Technology Stack',
      desc: 'Proven technologies selected for performance, maintainability, and enterprise-grade deployments.'
    },
    process: {
      label: 'Process', title: 'How We Work Together',
      desc: 'A transparent, collaborative approach from first conversation to long-term support.'
    },
    contact: {
      label: 'Contact', title: "Let's Build Something Great",
      desc: 'Tell me about your project, integration challenge, or automation goal. I typically respond within one business day.',
      nameLabel: 'Name', namePlaceholder: 'Your full name',
      emailLabel: 'Email', emailPlaceholder: 'you@company.com',
      companyLabel: 'Company', companyPlaceholder: 'Your company name (optional)',
      messageLabel: 'Message', messagePlaceholder: 'Describe your project, timeline, and goals...',
      submit: 'Send Message', success: 'Thank you! Your message has been sent successfully.',
      infoTitle: 'Get in Touch', emailInfo: 'Email', websiteInfo: 'Website',
      linkedinInfo: 'LinkedIn', linkedinPlaceholder: 'Connect on LinkedIn',
      errors: { nameRequired: 'Please enter your name.', emailRequired: 'Please enter your email.', emailInvalid: 'Please enter a valid email address.', messageRequired: 'Please enter a message.', messageShort: 'Message must be at least 20 characters.' }
    },
    footer: {
      tagline: 'Software development, AI automation, and enterprise integrations.',
      quickLinks: 'Quick Links', language: 'Language', social: 'Social',
      linkedin: 'LinkedIn', github: 'GitHub', twitter: 'Twitter / X', rights: 'All rights reserved.'
    }
  },
  de: {
    skipLink: 'Zum Hauptinhalt springen',
    nav: { home: 'Start', about: 'Über mich', services: 'Leistungen', products: 'Produkte', technologies: 'Technologien', process: 'Prozess', contact: 'Kontakt' },
    hero: {
      badge: 'Enterprise-Software & KI-Lösungen',
      title: 'Software entwickeln, Prozesse automatisieren, Wachstum ermöglichen',
      subtitle: 'KODIKO.org entwickelt individuelle Webanwendungen, KI-Automatisierungen, intelligente Agenten, Workflow-Automatisierung, On-Premise- und Self-Hosted-Systeme, ERP-Integrationen, API-Integrationen und Digitalisierungsprojekte für Unternehmen, die Sicherheit, Kontrolle und messbare Ergebnisse schätzen.',
      tag1: 'Individuelle Webanwendungen', tag2: 'KI-Automatisierungen', tag3: 'KI-Agenten',
      tag4: 'Workflow-Automatisierung', tag5: 'On-Premise-Lösungen', tag6: 'Self-Hosted-Systeme',
      tag7: 'ERP-Integrationen', tag8: 'API-Integrationen', tag9: 'Digitalisierung',
      ctaContact: 'Kontakt aufnehmen', ctaProducts: 'Meine Produkte'
    },
    about: {
      label: 'Über mich', title: 'Wer ich bin',
      desc: 'Ich unterstütze Unternehmen beim Entwurf, der Entwicklung und dem Betrieb von Softwaresystemen, die Abläufe automatisieren, Geschäftsdaten integrieren und mit Ihrer Organisation skalieren — von Cloud-APIs bis zu vollständig selbst gehosteter Infrastruktur.',
      rolesTitle: 'Ich bin', expertiseTitle: 'Expertise'
    },
    services: {
      label: 'Leistungen', title: 'Was ich liefere',
      desc: 'Ganzheitliche Lösungen, zugeschnitten auf Ihre Geschäftsprozesse, Infrastrukturanforderungen und Wachstumsstrategie.'
    },
    products: {
      label: 'Produkte', title: 'Meine Produkte',
      desc: 'Einsatzbereite und anpassbare Lösungen aus realer Enterprise-Automatisierungserfahrung.',
      viewDetails: 'Details ansehen', features: 'Hauptfunktionen', contactBtn: 'Kontakt zu diesem Produkt'
    },
    stats: { label: 'Warum KODIKO', title: 'Warum mit mir arbeiten' },
    tech: {
      label: 'Stack', title: 'Technologie-Stack',
      desc: 'Bewährte Technologien für Performance, Wartbarkeit und Enterprise-Einsätze.'
    },
    process: {
      label: 'Prozess', title: 'So arbeiten wir zusammen',
      desc: 'Ein transparenter, kollaborativer Ansatz vom ersten Gespräch bis zum langfristigen Support.'
    },
    contact: {
      label: 'Kontakt', title: 'Lassen Sie uns etwas Großartiges bauen',
      desc: 'Erzählen Sie mir von Ihrem Projekt, Integrationsproblem oder Automatisierungsziel. Ich antworte in der Regel innerhalb eines Werktags.',
      nameLabel: 'Name', namePlaceholder: 'Ihr vollständiger Name',
      emailLabel: 'E-Mail', emailPlaceholder: 'sie@unternehmen.de',
      companyLabel: 'Unternehmen', companyPlaceholder: 'Firmenname (optional)',
      messageLabel: 'Nachricht', messagePlaceholder: 'Beschreiben Sie Projekt, Zeitplan und Ziele...',
      submit: 'Nachricht senden', success: 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.',
      infoTitle: 'Kontakt', emailInfo: 'E-Mail', websiteInfo: 'Website',
      linkedinInfo: 'LinkedIn', linkedinPlaceholder: 'Auf LinkedIn verbinden',
      errors: { nameRequired: 'Bitte geben Sie Ihren Namen ein.', emailRequired: 'Bitte geben Sie Ihre E-Mail ein.', emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', messageRequired: 'Bitte geben Sie eine Nachricht ein.', messageShort: 'Die Nachricht muss mindestens 20 Zeichen lang sein.' }
    },
    footer: {
      tagline: 'Softwareentwicklung, KI-Automatisierung und Enterprise-Integrationen.',
      quickLinks: 'Schnelllinks', language: 'Sprache', social: 'Soziale Medien',
      linkedin: 'LinkedIn', github: 'GitHub', twitter: 'Twitter / X', rights: 'Alle Rechte vorbehalten.'
    }
  },
  hu: {
    skipLink: 'Ugrás a fő tartalomhoz',
    nav: { home: 'Kezdőlap', about: 'Rólam', services: 'Szolgáltatások', products: 'Termékek', technologies: 'Technológiák', process: 'Folyamat', contact: 'Kapcsolat' },
    hero: {
      badge: 'Vállalati szoftver és AI megoldások',
      title: 'Szoftverfejlesztés, üzleti automatizálás, növekedés támogatása',
      subtitle: 'A KODIKO.org egyedi webalkalmazásokat, AI automatizálásokat, intelligens ügynököket, üzleti munkafolyamat-automatizálást, on-premise és önállóan üzemeltetett rendszereket, ERP integrációkat, API integrációkat és digitális átalakítási projekteket fejleszt olyan vállalatoknak, amelyek értékelik a biztonságot, az irányítást és a mérhető eredményeket.',
      tag1: 'Egyedi webalkalmazások', tag2: 'AI automatizálások', tag3: 'AI ügynökök',
      tag4: 'Munkafolyamat automatizálás', tag5: 'On-premise megoldások', tag6: 'Önállóan üzemeltetett rendszerek',
      tag7: 'ERP integrációk', tag8: 'API integrációk', tag9: 'Digitális átalakítás',
      ctaContact: 'Kapcsolatfelvétel', ctaProducts: 'Termékeim'
    },
    about: {
      label: 'Rólam', title: 'Ki vagyok',
      desc: 'Vállalatokkal együttműködve tervezek, fejlesztek és üzembe helyezek szoftverrendszereket, amelyek automatizálják a működést, integrálják az üzleti adatokat és skálázódnak a szervezettel — felhő API-któl a teljesen önállóan üzemeltetett infrastruktúráig.',
      rolesTitle: 'Én vagyok', expertiseTitle: 'Szakértelem'
    },
    services: {
      label: 'Szolgáltatások', title: 'Amit nyújtok',
      desc: 'Teljes körű megoldások az Ön üzleti folyamataihoz, infrastruktúra igényeihez és hosszú távú növekedési stratégiájához igazítva.'
    },
    products: {
      label: 'Termékek', title: 'Termékeim',
      desc: 'Telepítésre kész és testreszabható megoldások valós vállalati automatizálási tapasztalatból.',
      viewDetails: 'Részletek', features: 'Fő funkciók', contactBtn: 'Kapcsolatfelvétel a termékről'
    },
    stats: { label: 'Miért KODIKO', title: 'Miért velem dolgozzon' },
    tech: {
      label: 'Stack', title: 'Technológiai stack',
      desc: 'Bevált technológiák teljesítményre, karbantarthatóságra és vállalati szintű telepítésekre.'
    },
    process: {
      label: 'Folyamat', title: 'Hogyan dolgozunk együtt',
      desc: 'Átlátható, együttműködő megközelítés az első beszélgetéstől a hosszú távú támogatásig.'
    },
    contact: {
      label: 'Kapcsolat', title: 'Építsünk valami nagyszerűt',
      desc: 'Meséljen a projektjéről, integrációs kihívásáról vagy automatizálási céljáról. Általában egy munkanapon belül válaszolok.',
      nameLabel: 'Név', namePlaceholder: 'Teljes neve',
      emailLabel: 'E-mail', emailPlaceholder: 'ön@ceg.hu',
      companyLabel: 'Cég', companyPlaceholder: 'Cég neve (opcionális)',
      messageLabel: 'Üzenet', messagePlaceholder: 'Írja le a projektet, időkeretet és célokat...',
      submit: 'Üzenet küldése', success: 'Köszönjük! Üzenetét sikeresen elküldtük.',
      infoTitle: 'Elérhetőség', emailInfo: 'E-mail', websiteInfo: 'Weboldal',
      linkedinInfo: 'LinkedIn', linkedinPlaceholder: 'Kapcsolódás LinkedInen',
      errors: { nameRequired: 'Kérjük, adja meg a nevét.', emailRequired: 'Kérjük, adja meg az e-mail címét.', emailInvalid: 'Kérjük, érvényes e-mail címet adjon meg.', messageRequired: 'Kérjük, írjon üzenetet.', messageShort: 'Az üzenet legalább 20 karakter legyen.' }
    },
    footer: {
      tagline: 'Szoftverfejlesztés, AI automatizálás és vállalati integrációk.',
      quickLinks: 'Gyors linkek', language: 'Nyelv', social: 'Közösségi média',
      linkedin: 'LinkedIn', github: 'GitHub', twitter: 'Twitter / X', rights: 'Minden jog fenntartva.'
    }
  }
};

/** Dynamic section content keyed by language */
const sectionData = {
  roles: {
    en: [
      { icon: '⚡', title: 'Full Stack Developer', text: 'End-to-end web applications from database to responsive UI.' },
      { icon: '🤖', title: 'AI Workflow Specialist', text: 'Design intelligent pipelines that reduce manual work.' },
      { icon: '⚙️', title: 'Automation Engineer', text: 'Connect systems and eliminate repetitive tasks at scale.' },
      { icon: '🖥️', title: 'Self-Hosted Infrastructure Expert', text: 'Secure Docker and Linux deployments you fully control.' },
      { icon: '📊', title: 'ERP & Business Process Consultant', text: 'Align software with real operational workflows.' }
    ],
    de: [
      { icon: '⚡', title: 'Full-Stack-Entwickler', text: 'Webanwendungen von der Datenbank bis zur responsiven Oberfläche.' },
      { icon: '🤖', title: 'KI-Workflow-Spezialist', text: 'Intelligente Pipelines, die manuelle Arbeit reduzieren.' },
      { icon: '⚙️', title: 'Automatisierungsingenieur', text: 'Systeme verbinden und repetitive Aufgaben skalierbar eliminieren.' },
      { icon: '🖥️', title: 'Self-Hosted-Infrastruktur-Experte', text: 'Sichere Docker- und Linux-Deployments unter Ihrer Kontrolle.' },
      { icon: '📊', title: 'ERP- & Prozessberater', text: 'Software an reale operative Abläufe anpassen.' }
    ],
    hu: [
      { icon: '⚡', title: 'Full Stack fejlesztő', text: 'Teljes körű webalkalmazások adatbázistól a reszponzív felületig.' },
      { icon: '🤖', title: 'AI munkafolyamat szakértő', text: 'Intelligens folyamatok, amelyek csökkentik a manuális munkát.' },
      { icon: '⚙️', title: 'Automatizálási mérnök', text: 'Rendszerek összekapcsolása és ismétlődő feladatok kiváltása.' },
      { icon: '🖥️', title: 'Önálló infrastruktúra szakértő', text: 'Biztonságos Docker és Linux telepítések teljes kontrollal.' },
      { icon: '📊', title: 'ERP és üzleti folyamat tanácsadó', text: 'Szoftver összehangolása valós működési folyamatokkal.' }
    ]
  },
  expertise: {
    en: ['Web Development', 'Python Development', 'AI Integration', 'AI Agents', 'ERPNext', 'Docker', 'Linux', 'API Development', 'Workflow Automation', 'On-Premise Systems', 'Self-Hosted Business Solutions'],
    de: ['Webentwicklung', 'Python-Entwicklung', 'KI-Integration', 'KI-Agenten', 'ERPNext', 'Docker', 'Linux', 'API-Entwicklung', 'Workflow-Automatisierung', 'On-Premise-Systeme', 'Self-Hosted Business-Lösungen'],
    hu: ['Webfejlesztés', 'Python fejlesztés', 'AI integráció', 'AI ügynökök', 'ERPNext', 'Docker', 'Linux', 'API fejlesztés', 'Munkafolyamat automatizálás', 'On-premise rendszerek', 'Önállóan üzemeltetett üzleti megoldások']
  },
  services: {
    en: [
      { icon: '💻', title: 'Custom Software Development', text: 'Tailor-made software solutions for companies that need tools built around their unique processes — not the other way around.' },
      { icon: '🔄', title: 'AI Workflow Automation', text: 'Automate repetitive business processes using AI to classify, extract, route, and validate data across your systems.' },
      { icon: '🧠', title: 'AI Agents', text: 'Build intelligent agents that assist employees and customers with accurate, context-aware responses and approved actions.' },
      { icon: '📦', title: 'ERP & Business Systems', text: 'ERPNext implementation, integrations, custom workflows, and automation that connects finance, inventory, and operations.' },
      { icon: '🏗️', title: 'Self-Hosted Infrastructure', text: 'Docker, Linux servers, and secure on-premise deployments that keep your data under your control.' },
      { icon: '🔗', title: 'API Integrations', text: 'Connect software systems and automate data exchange between SaaS tools, legacy apps, and custom platforms.' }
    ],
    de: [
      { icon: '💻', title: 'Individuelle Softwareentwicklung', text: 'Maßgeschneiderte Softwarelösungen für Unternehmen, deren Prozesse im Mittelpunkt stehen — nicht umgekehrt.' },
      { icon: '🔄', title: 'KI-Workflow-Automatisierung', text: 'Automatisieren Sie repetitive Prozesse mit KI zur Klassifizierung, Extraktion, Weiterleitung und Validierung von Daten.' },
      { icon: '🧠', title: 'KI-Agenten', text: 'Intelligente Agenten, die Mitarbeiter und Kunden mit kontextbezogenen Antworten und genehmigten Aktionen unterstützen.' },
      { icon: '📦', title: 'ERP & Business-Systeme', text: 'ERPNext-Implementierung, Integrationen, individuelle Workflows und Automatisierung für Finanzen, Lager und Betrieb.' },
      { icon: '🏗️', title: 'Self-Hosted-Infrastruktur', text: 'Docker, Linux-Server und sichere On-Premise-Deployments mit voller Datenkontrolle.' },
      { icon: '🔗', title: 'API-Integrationen', text: 'Softwaresysteme verbinden und Datenaustausch zwischen SaaS, Legacy-Apps und individuellen Plattformen automatisieren.' }
    ],
    hu: [
      { icon: '💻', title: 'Egyedi szoftverfejlesztés', text: 'Testreszabott szoftvermegoldások vállalatoknak, amelyeknek az egyedi folyamataik köré épülő eszközökre van szükségük.' },
      { icon: '🔄', title: 'AI munkafolyamat automatizálás', text: 'Ismétlődő üzleti folyamatok automatizálása AI-val adatok osztályozására, kinyerésére, irányítására és validálására.' },
      { icon: '🧠', title: 'AI ügynökök', text: 'Intelligens ügynökök építése, amelyek pontos, kontextusérzékeny válaszokkal és jóváhagyott műveletekkel segítik a munkatársakat és ügyfeleket.' },
      { icon: '📦', title: 'ERP és üzleti rendszerek', text: 'ERPNext bevezetés, integrációk, egyedi munkafolyamatok és automatizálás pénzügy, készlet és működés összekapcsolására.' },
      { icon: '🏗️', title: 'Önálló infrastruktúra', text: 'Docker, Linux szerverek és biztonságos on-premise telepítések, amelyek az adatokat az Ön irányítása alatt tartják.' },
      { icon: '🔗', title: 'API integrációk', text: 'Szoftverrendszerek összekapcsolása és adatcsere automatizálása SaaS eszközök, örökölt alkalmazások és egyedi platformok között.' }
    ]
  },
  stats: {
    en: [
      { value: '100%', label: 'Custom Solutions' },
      { value: 'Self-Hosted', label: 'First Approach' },
      { value: 'AI-Powered', label: 'Automation' },
      { value: 'Enterprise', label: 'Integration Experience' }
    ],
    de: [
      { value: '100%', label: 'Individuelle Lösungen' },
      { value: 'Self-Hosted', label: 'Als Erstes' },
      { value: 'KI-gestützt', label: 'Automatisierung' },
      { value: 'Enterprise', label: 'Integrationserfahrung' }
    ],
    hu: [
      { value: '100%', label: 'Egyedi megoldások' },
      { value: 'Self-Hosted', label: 'Elsődleges megközelítés' },
      { value: 'AI-alapú', label: 'Automatizálás' },
      { value: 'Vállalati', label: 'Integrációs tapasztalat' }
    ]
  },
  tech: [
    { icon: '🌐', name: 'HTML5' },
    { icon: '🎨', name: 'CSS3' },
    { icon: '⚡', name: 'JavaScript' },
    { icon: '🐍', name: 'Python' },
    { icon: '🐳', name: 'Docker' },
    { icon: '🐧', name: 'Linux' },
    { icon: '📊', name: 'ERPNext' },
    { icon: '🐘', name: 'PostgreSQL' },
    { icon: '🔌', name: 'REST API' },
    { icon: '🤖', name: 'AI / LLM' }
  ],
  process: {
    en: [
      { title: 'Consultation', desc: 'We discuss your goals, current systems, pain points, and success criteria to define a clear scope.' },
      { title: 'Planning', desc: 'Architecture, timeline, milestones, and technology choices are documented and agreed upon before development begins.' },
      { title: 'Development', desc: 'Iterative builds with regular check-ins, transparent progress updates, and early demos of working functionality.' },
      { title: 'Testing', desc: 'Thorough QA across devices, edge cases, integrations, and security considerations before go-live.' },
      { title: 'Deployment', desc: 'Production rollout on your infrastructure or cloud environment with monitoring and documentation handover.' },
      { title: 'Support', desc: 'Ongoing maintenance, feature enhancements, and optimization as your business evolves.' }
    ],
    de: [
      { title: 'Beratung', desc: 'Wir besprechen Ziele, bestehende Systeme, Schmerzpunkte und Erfolgskriterien für einen klaren Umfang.' },
      { title: 'Planung', desc: 'Architektur, Zeitplan, Meilensteine und Technologieentscheidungen werden vor Entwicklungsbeginn dokumentiert.' },
      { title: 'Entwicklung', desc: 'Iterative Entwicklung mit regelmäßigen Check-ins, transparenten Updates und frühen Demos.' },
      { title: 'Testing', desc: 'Gründliche QA über Geräte, Grenzfälle, Integrationen und Sicherheitsaspekte vor dem Go-Live.' },
      { title: 'Deployment', desc: 'Produktions-Rollout auf Ihrer Infrastruktur mit Monitoring und Dokumentationsübergabe.' },
      { title: 'Support', desc: 'Laufende Wartung, Feature-Erweiterungen und Optimierung mit Ihrem Unternehmen.' }
    ],
    hu: [
      { title: 'Konzultáció', desc: 'Megbeszéljük céljait, jelenlegi rendszereit, problémáit és sikerkritériumait a világos határok meghatározásához.' },
      { title: 'Tervezés', desc: 'Architektúra, ütemterv, mérföldkövek és technológiai döntések dokumentálása fejlesztés előtt.' },
      { title: 'Fejlesztés', desc: 'Iteratív fejlesztés rendszeres egyeztetésekkel, átlátható frissítésekkel és korai demókkal.' },
      { title: 'Tesztelés', desc: 'Alapos QA eszközökön, határeseteken, integrációkon és biztonsági szempontokon élesítés előtt.' },
      { title: 'Telepítés', desc: 'Éles üzembe helyezés az Ön infrastruktúráján monitorozással és dokumentáció átadással.' },
      { title: 'Támogatás', desc: 'Folyamatos karbantartás, funkcióbővítés és optimalizálás vállalata fejlődésével.' }
    ]
  }
};

/* ==========================================================================
   State
   ========================================================================== */

let currentLang = DEFAULT_LANG;
let lastFocusedElement = null;

/* ==========================================================================
   Utility Functions
   ========================================================================== */

/** Retrieve nested translation value by dot-notation key */
function t(key, lang = currentLang) {
  const keys = key.split('.');
  let value = translations[lang];
  for (const k of keys) {
    if (value == null) return key;
    value = value[k];
  }
  return value ?? key;
}

/** Get product localized content */
function getProductContent(product, lang = currentLang) {
  return {
    category: product.category[lang] || product.category.en,
    ...product.translations[lang]
  };
}

/* ==========================================================================
   Internationalization
   ========================================================================== */

function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);

  document.documentElement.lang = lang;

  // Update elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Update language buttons
  document.querySelectorAll('.lang-switcher__btn').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Re-render dynamic sections
  renderRoles();
  renderExpertise();
  renderServices();
  renderProducts();
  renderStats();
  renderProcess();

  // Update page title
  document.title = lang === 'de'
    ? 'KODIKO.org — Software, Automatisierung & Wachstum'
    : lang === 'hu'
      ? 'KODIKO.org — Szoftver, Automatizálás & Növekedés'
      : 'KODIKO.org — Software, Automation & Growth';
}

function initLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const browserLang = navigator.language.slice(0, 2);
  const initial = SUPPORTED_LANGS.includes(saved) ? saved
    : SUPPORTED_LANGS.includes(browserLang) ? browserLang
      : DEFAULT_LANG;
  setLanguage(initial);
}

/* ==========================================================================
   Dynamic Content Rendering
   ========================================================================== */

function renderRoles() {
  const grid = document.getElementById('rolesGrid');
  if (!grid) return;
  grid.innerHTML = sectionData.roles[currentLang].map((item) => `
    <article class="card reveal">
      <div class="card__icon" aria-hidden="true">${item.icon}</div>
      <h4 class="card__title">${item.title}</h4>
      <p class="card__text">${item.text}</p>
    </article>
  `).join('');
  observeNewElements(grid);
}

function renderExpertise() {
  const grid = document.getElementById('expertiseGrid');
  if (!grid) return;
  grid.innerHTML = sectionData.expertise[currentLang].map((skill) => `
    <article class="card reveal">
      <div class="card__icon" aria-hidden="true">✦</div>
      <h4 class="card__title">${skill}</h4>
    </article>
  `).join('');
  observeNewElements(grid);
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  grid.innerHTML = sectionData.services[currentLang].map((item) => `
    <article class="card service-card reveal">
      <div class="card__icon" aria-hidden="true">${item.icon}</div>
      <h3 class="card__title">${item.title}</h3>
      <p class="card__text">${item.text}</p>
    </article>
  `).join('');
  observeNewElements(grid);
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map((product) => {
    const content = getProductContent(product);
    return `
      <article class="card product-card reveal" role="listitem">
        <div class="product-card__image">
          <img src="${product.image}" alt="${content.name}" loading="lazy" width="400" height="180">
          <span class="product-card__category">${content.category}</span>
        </div>
        <div class="product-card__body">
          <h3 class="product-card__title">${content.name}</h3>
          <p class="product-card__desc">${content.shortDescription}</p>
          <button class="btn btn--secondary btn--sm product-card__btn" data-product-id="${product.id}">
            ${t('products.viewDetails')}
          </button>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('.product-card__btn').forEach((btn) => {
    btn.addEventListener('click', () => openProductModal(Number(btn.dataset.productId)));
  });

  observeNewElements(grid);
}

function renderStats() {
  const grid = document.getElementById('statsGrid');
  if (!grid) return;
  grid.innerHTML = sectionData.stats[currentLang].map((item) => `
    <article class="stat-card reveal">
      <div class="stat-card__value">${item.value}</div>
      <div class="stat-card__label">${item.label}</div>
    </article>
  `).join('');
  observeNewElements(grid);
}

function renderTech() {
  const grid = document.getElementById('techGrid');
  if (!grid) return;
  grid.innerHTML = sectionData.tech.map((item) => `
    <article class="tech-card reveal">
      <span class="tech-card__icon" aria-hidden="true">${item.icon}</span>
      <span class="tech-card__name">${item.name}</span>
    </article>
  `).join('');
  observeNewElements(grid);
}

function renderProcess() {
  const timeline = document.getElementById('processTimeline');
  if (!timeline) return;
  timeline.innerHTML = sectionData.process[currentLang].map((step, i) => `
    <li class="timeline__item reveal">
      <span class="timeline__dot" aria-hidden="true">${i + 1}</span>
      <h3 class="timeline__title">${step.title}</h3>
      <p class="timeline__desc">${step.desc}</p>
    </li>
  `).join('');
  observeNewElements(timeline);
  observeTimelineItems();
}

/* ==========================================================================
   Product Modal
   ========================================================================== */

function openProductModal(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const content = getProductContent(product);
  const modal = document.getElementById('productModal');

  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalImage').alt = content.name;
  document.getElementById('modalCategory').textContent = content.category;
  document.getElementById('modalTitle').textContent = content.name;
  document.getElementById('modalDesc').textContent = content.fullDescription;
  document.getElementById('modalFeatures').innerHTML = content.features
    .map((f) => `<li>${f}</li>`).join('');

  lastFocusedElement = document.activeElement;
  modal.removeAttribute('hidden');
  requestAnimationFrame(() => modal.classList.add('open'));
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';

  setTimeout(() => {
    modal.setAttribute('hidden', '');
    if (lastFocusedElement) lastFocusedElement.focus();
  }, 300);
}

/* ==========================================================================
   Contact Form Validation
   ========================================================================== */

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm() {
  let valid = true;
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const errors = translations[currentLang].contact.errors;

  [name, email, message].forEach((el) => el.classList.remove('error'));
  [nameError, emailError, messageError].forEach((el) => { el.textContent = ''; });

  if (!name.value.trim()) {
    name.classList.add('error');
    nameError.textContent = errors.nameRequired;
    valid = false;
  }

  if (!email.value.trim()) {
    email.classList.add('error');
    emailError.textContent = errors.emailRequired;
    valid = false;
  } else if (!validateEmail(email.value.trim())) {
    email.classList.add('error');
    emailError.textContent = errors.emailInvalid;
    valid = false;
  }

  if (!message.value.trim()) {
    message.classList.add('error');
    messageError.textContent = errors.messageRequired;
    valid = false;
  } else if (message.value.trim().length < 20) {
    message.classList.add('error');
    messageError.textContent = errors.messageShort;
    valid = false;
  }

  return valid;
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    success.hidden = true;

    if (!validateForm()) return;

    // Simulate successful submission (no backend)
    form.reset();
    success.hidden = false;
    success.focus();
  });
}

/* ==========================================================================
   Navigation
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById('header');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const links = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNavLink();
  }, { passive: true });

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.lang-switcher__btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach((section) => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav__link[href="#${id}"]`);
    if (!link) return;

    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollPos >= top && scrollPos < bottom) {
      document.querySelectorAll('.nav__link').forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   Scroll Animations (Intersection Observer)
   ========================================================================== */

let revealObserver = null;

function createRevealObserver() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
}

function observeNewElements(container) {
  if (!revealObserver) return;
  container.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
    revealObserver.observe(el);
  });
}

let timelineObserver = null;

function observeTimelineItems() {
  if (!timelineObserver) return;
  document.querySelectorAll('.timeline__item:not(.timeline-observed)').forEach((el) => {
    el.classList.add('timeline-observed');
    timelineObserver.observe(el);
  });
}

function initScrollAnimations() {
  createRevealObserver();
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.5 });

  observeTimelineItems();
}

/* ==========================================================================
   Modal & Keyboard Events
   ========================================================================== */

function initModal() {
  document.getElementById('modalClose').addEventListener('click', closeProductModal);
  document.getElementById('modalBackdrop').addEventListener('click', closeProductModal);

  document.getElementById('modalContact').addEventListener('click', () => {
    closeProductModal();
  });

  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('productModal');
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeProductModal();
    }
  });
}

/* ==========================================================================
   Initialization
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  initLanguage();
  renderTech();
  initNavigation();
  initContactForm();
  initModal();
  initScrollAnimations();
});
