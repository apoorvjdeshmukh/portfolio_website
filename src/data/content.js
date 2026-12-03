// Scrum Alliance's public record, linked from the top bar and the Certifications list.
const cspoCertificateUrl =
  'https://certification.scrumalliance.org/accounts/1490094/certifications/1743215'

export const personal = {
  credentialUrl: cspoCertificateUrl,
  name: 'Apoorv Jain Deshmukh, CSPO',
  title: 'Product Manager',
  location: 'New York, NY',
  email: 'apoorv.jdeshmukh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/apoorvdeshmukh',
  github: 'https://github.com/apoorvjdeshmukh',
  phone: '201-884-0572',
  photo: '/avatar.jpg',
  availability: 'Open to PM & Senior PM roles · Major US cities or Remote · No sponsorship needed',
  headline: ['Building products where', 'AI meets real stakes.'],
  bio: "PM with 9 years of experience (6+ in product management and 3 in data analytics), specializing in AI-native products, agentic workflows, and 0-to-1 builds. I prototype with code, ship production RAG systems, and compress delivery cycles by de-risking decisions early with working software.",
  tags: ['AI / ML Products', 'RAG Systems', '0-to-1 Builds', 'FinTech', 'Healthcare', 'Logistics', 'B2B SaaS', 'Compliance Workflows', 'LLM Evals'],
}

export const recommendations = [
  {
    name: 'Clayton Karges',
    photo: '/clayton-karges.jpg',
    title: 'Director of Data & AI Product',
    company: 'Eze Castle Integration',
    relationship: 'Managed Apoorv directly',
    date: 'July 15, 2022',
    quote: "I am fortunate to have had the opportunity to work alongside Apoorv for the past 15 months. While Apoorv joined the team relatively new to the Product Management space, he quickly excelled at the role. From defining product requirements to managing client relationships, I have been continuously impressed with his ability to learn new skills (hard and soft alike) in short time. I would be delighted to have Apoorv as a part of my team on any future project. Not only has he demonstrated consistent business acumen, technical knowledge and effective communication but also a reputation as a co-worker who people enjoy working with.",
  },
  {
    name: 'Himanshu Niranjani',
    photo: '/himanshu-niranjani.jpg',
    title: 'CTO',
    company: 'AgileCatalyst.ai and BeHuman Capital',
    relationship: 'Managed Apoorv at AgileCatalyst.ai',
    date: 'June 16, 2026',
    quote: "I worked with Apoorv as AI Product Manager at AgileCatalyst, where he built our 0→1 RAG system for a fintech marketplace from concept to production.\n\nApoorv designed a hybrid retrieval architecture achieving MRR=1.0 across English and Arabic, delivering answers in under 1.2 seconds. He benchmarked 20+ embedding models, navigated multilingual OCR (95% EN, 90%+ AR), and built guardrails ensuring trustworthy AI for high-stakes decisions.\n\nWhat stands out: end-to-end ownership. Apoorv owned infrastructure decisions, coordinated across engineering/legal/compliance under GCC regulatory constraints, and shipped features with urgency.\n\nFor Senior PM roles in AI-native products or regulated spaces, Apoorv is exceptional. He ships.\n\nHighly recommended.",
  },
  {
    name: 'Arnav Chachra',
    photo: '/arnav-chachra.jpg',
    title: 'IT Administration and Automation',
    company: 'Nurdsoft',
    relationship: 'Reported to Apoorv directly',
    date: 'July 14, 2026',
    quote: "I had the opportunity to work under Apoorv as my Product Manager. He brought clarity to priorities, communicated decisions thoughtfully, and worked closely with the team through complex product challenges.\n\nWhat stood out most was how calm and composed he remained during critical incidents, including urgent production hotfixes. He kept both the team and the client informed throughout, which helped everyone stay focused and resolve issues faster.\n\nI appreciated his steady leadership and the confidence he placed in the team, and I would gladly recommend him for product management and leadership roles.",
  },
]

export const metrics = [
  {
    value: 'MRR 1.0',
    counter: { type: 'decimal', from: 0.0, to: 1.0, decimals: 1, prefix: 'MRR ' },
    label: 'Multilingual AI retrieval — Arabic + English, 42ms latency',
  },
  {
    value: '$500K+',
    counter: { type: 'integer', from: 0, to: 500, prefix: '$', suffix: 'K+' },
    label: 'Annual compliance savings delivered per logistics client',
  },
  {
    value: '70→95%',
    counter: { type: 'range', from: 70, to: 95, suffix: '%' },
    label: 'Shipment tracking accuracy across 100K+ shipments/year',
  },
]

export const projectFilters = ['All', 'AI', 'FinTech', 'Logistics', 'Consumer']
// Separates paid, professional work from projects built independently
export const typeFilters = ['Professional work', 'Personal projects']

// Listed by importance, not date. The order here is the order on the site.
export const projects = [
  {
    id: 'rag',
    thumb: '/thumbs/rag.svg',
    thumbAlt: 'Arabic retrieval score rising from 0.12 to 1.0',
    domains: ['AI', 'FinTech'],
    related: ['payment-recon', 'fintech-mp'],
    title: 'Bilingual RAG System — GCC FinTech',
    company: 'AgileCatalyst',
    companyType: 'agile',
    tags: ['AI / ML', 'FinTech', '0-to-1'],
    platform: 'API / Backend',
    win: 'Built production bilingual RAG pipeline from scratch. Benchmarked 20+ models. Fixed Arabic retrieval from MRR 0.12 → 1.0 via embedding model switch. 42ms latency, sub-1.2s end-to-end.',
  },
  {
    id: 'logixa',
    thumb: '/thumbs/logixa.jpg',
    thumbAlt: 'Logixa logistics platform',
    domains: ['Logistics'],
    related: ['logixa-drivers', 'logixa-warehouse'],
    title: 'Logixa',
    company: 'Nurdsoft',
    companyType: 'nurd',
    tags: ['0-to-1', 'Infrastructure', 'Compliance & Regulatory', 'Data & Analytics'],
    platform: 'Web · GCP',
    win: 'Replaced spreadsheet chaos with a role-based, multi-persona B2B SaaS platform across 11+ services on GCP — 100% adoption across 5+ departments, tracking accuracy up 70→95%, $500K+ compliance savings per client.',
  },
  {
    id: 'payment-recon',
    thumb: '/thumbs/payment-recon.jpg',
    thumbAlt: 'Payment reconciliation review desk',
    domains: ['AI', 'FinTech'],
    related: ['rag', 'pitch'],
    title: 'Payment Reconciliation Agent: AI Proposes, a Person Approves',
    company: 'Personal Project',
    companyType: 'personal',
    tags: ['AI / ML', 'Agents', 'FinTech', 'Evals', 'Personal Project'],
    platform: 'Python · Stripe test mode · Claude API',
    win: 'Built an AI helper that investigates payment mismatches while a person approves every ledger change, on synthetic data. Measured against a rules baseline on 50 labeled cases: 74% to 100% fully resolved (tuned on the same cases), 0 unapproved writes.',
  },
  {
    id: 'union-platform',
    thumb: '/thumbs/union-platform.svg',
    thumbAlt: 'Daily active users growing from 20K to 50K',
    domains: ['Consumer'],
    related: ['snug', 'logixa'],
    title: 'Union Worker Consumer Platform',
    company: 'Eze Castle Integration',
    companyType: 'eze',
    tags: ['Consumer', 'Growth', 'iOS & Android', 'Data & Analytics'],
    platform: 'iOS & Android · Web',
    win: 'Drove 150% DAU growth (20K→50K) and 200K+ downloads. Redesigned onboarding from 60→95% completion through 30+ user interviews. Built 300-dimension GCP data warehouse enabling real-time dashboards and experimentation.',
  },
  {
    id: 'fintech-mp',
    thumb: '/thumbs/fintech-mp.svg',
    thumbAlt: 'Investment marketplace flow: KYC, approval, credits',
    domains: ['FinTech'],
    related: ['rag', 'payment-recon'],
    title: 'GCC Investment Marketplace',
    company: 'AgileCatalyst',
    companyType: 'agile',
    tags: ['FinTech', 'Compliance & Regulatory', 'Web'],
    platform: 'Web',
    win: 'Led 0-to-1 UAE-regulated investment marketplace — KYC, Stripe credit system, admin approval gates across 6 epics and 20+ features. Cut scope creep 60%, limited delivery delay to 4 weeks vs. projected 2-month overrun.',
  },
  {
    id: 'snug',
    thumb: '/thumbs/snug.jpg',
    thumbAlt: 'Snug app screens',
    domains: ['AI', 'Consumer'],
    related: ['pitch', 'union-platform'],
    title: 'Snug: Never Lose Track of a Book',
    company: 'Personal Project',
    companyType: 'personal',
    tags: ['0-to-1', 'Mobile', 'AI / ML', 'Personal Project'],
    platform: 'iOS · Android · React Native',
    win: 'Built and shipped a lending-first library app solo in ~5 work weeks with Claude Code: AI shelf scan chosen by measurement (24 books found vs 13), a return-rate North Star, and a launch that cleared store privacy, safety and review requirements. Free, no ads.',
  },
  {
    id: 'logixa-drivers',
    thumb: '/thumbs/logixa-drivers.jpg',
    thumbAlt: 'Logixa Drivers app screens',
    domains: ['Logistics'],
    related: ['logixa', 'logixa-warehouse'],
    title: 'Logixa Drivers App',
    company: 'Nurdsoft',
    companyType: 'nurd',
    tags: ['Compliance & Regulatory', 'iOS & Android', '0-to-1'],
    platform: 'iOS & Android',
    win: 'Engineered cross-platform mobile app automating CA Labor Law break compliance and DOT vehicle inspections — eliminated manual tracking errors, delivered 100% verifiable audit trail for legal defense.',
  },
  {
    id: 'pitch',
    thumb: '/thumbs/pitch.svg',
    thumbAlt: 'Pitch features: round prep, story bank and Day Before Brief',
    domains: ['AI'],
    related: ['snug', 'payment-recon'],
    title: 'Pitch: Interview Prep That Compounds',
    company: 'Personal Project',
    companyType: 'personal',
    tags: ['0-to-1', 'AI / ML', 'Personal Project', 'Open Source'],
    platform: 'Web · Next.js',
    win: 'Built and shipped a free, open-source interview prep tool solo — round-specific prep, a reusable STAR story bank, and a one-page Day Before Brief. Self-hosted for cents per campaign versus $100+ subscriptions.',
  },
  {
    id: 'darija',
    thumb: '/thumbs/darija.svg',
    thumbAlt: 'Darija Travel Companion translate screen: "How much is this?" to "Bshhal hada?"',
    domains: ['AI', 'Consumer'],
    related: ['payment-recon', 'pitch'],
    title: 'Darija Travel Companion',
    company: 'Personal Project',
    companyType: 'personal',
    tags: ['AI / ML', 'Personal Project', '0-to-1', 'Evals'],
    platform: 'Vanilla JS · Vercel Functions · OpenAI',
    win: 'Built a two-way English/Hindi ↔ Moroccan Darija translator and phrasebook for a family trip, solo, in a day. Came back months later with an eval harness that caught a real Modern-Standard-Arabic regression before the next trip needed it.',
  },
  {
    id: 'logixa-warehouse',
    thumb: '/thumbs/logixa-warehouse.jpg',
    thumbAlt: 'Logixa Warehouse tablet screens',
    domains: ['Logistics'],
    related: ['logixa', 'logixa-drivers'],
    title: 'Logixa Warehouse App',
    company: 'Nurdsoft',
    companyType: 'nurd',
    tags: ['Compliance & Regulatory', 'Tablet / iOS', '0-to-1'],
    platform: 'Tablet (iOS)',
    win: 'Built a tablet-native warehouse app replacing paper staging sheets with RFID scanning and guided location selection — giving warehouse staff a single, auditable flow from intake to freight breakdown.',
  },
]

export const stack = [
  {
    icon: 'cpu',
    title: 'AI / ML',
    items: ['RAG pipelines & LLM evaluation', 'Prompt engineering (hands-on)', 'Embedding & retrieval architectures', 'Claude Code + Cursor (daily)', 'AI cost & capacity planning', 'Conversational AI design'],
  },
  {
    icon: 'chess-knight',
    title: 'Strategy & Leadership',
    items: ['Agile / Scrum (CSPO)', 'GTM strategy & roadmap ownership', 'Continuous discovery', 'Stakeholder alignment', '0→1 product building', 'Cross-functional collaboration'],
  },
  {
    icon: 'cloud',
    title: 'Infrastructure & Cloud',
    items: ['GCP, AWS, Docker, FastAPI, Qdrant', 'Multi-tenant RBAC & data isolation', 'OAuth, OIDC, SSO', 'CI/CD pipelines', 'Stripe payment integration'],
  },
  {
    icon: 'chart-bar',
    title: 'Analytics & Data',
    items: ['SQL, BigQuery, Tableau', 'A/B testing & experimentation', 'Metrics instrumentation (PostHog)', 'CDP & behavioral data pipelines', 'GCP data warehouse design', 'HIPAA-regulated environments'],
  },
]

export const experience = [
  {
    period: 'Jul 2025 – Aug 2026',
    role: 'AI Product Manager',
    company: 'AgileCatalyst.ai',
    type: 'Part-time · Remote',
    bullets: [
      'Built 0-to-1 bilingual RAG system — MRR 0.12 → 1.0 on Arabic retrieval, 42ms latency, sub-1.2s end-to-end.',
      'Led greenfield UAE investment platform from brief to KYC-compliant MVP across 6 epics and 20+ features.',
      'Eliminated scope creep by 60% via code POC prototyping; limited delivery delay to 4 weeks vs. projected 2-month overrun.',
    ],
  },
  {
    period: 'Sep 2023 – Jun 2026',
    role: 'Senior Product Manager',
    company: 'Nurdsoft',
    type: 'Full-time · Remote',
    bullets: [
      'Architected multi-tenant B2B SaaS (web, iOS, Android) across 11+ platform services on GCP supporting 7 personas and 100K+ shipments/year.',
      'Drove tracking accuracy 70 → 95% and delivered $500K+ compliance savings per client with zero unplanned downtime across bi-weekly releases.',
      'Built and shipped production AI-powered manifest scraping tool end-to-end, reducing operations processing time by 20%.',
      'Set roadmap prioritization across 11+ platform services; built observability framework enabling proactive failure detection.',
    ],
  },
  {
    period: 'Feb 2021 – Jan 2023',
    role: 'Product Manager',
    company: 'Eze Castle Integration',
    type: 'Full-time · Boston, USA',
    bullets: [
      'Grew daily active users 20K → 50K (+150%) and downloads to 200K+ on a consumer platform serving union workers.',
      'Conducted 30+ user interviews; redesigned onboarding flows increasing completion rate 60 → 95%.',
      'Built GCP data warehouse (300+ dimensions) enabling real-time dashboards and data-driven experimentation.',
    ],
  },
  {
    period: 'Aug 2018 – Jan 2021',
    role: 'Data Analyst / Product Manager',
    company: 'Aaron E. Henry Community Health Services',
    type: 'Full-time · Clarksdale, USA',
    bullets: [
      'Built cross-department analytics infrastructure in HIPAA-regulated environment; queried 10,000+ patient population datasets across clinical, billing, compliance, and finance.',
      'Managed medical billing operations and EHR integrations using CCD, ICD-10, CPT standards to optimize revenue cycle.',
    ],
  },
]

// `url` is the issuer's public record; entries with one get a "Verify" link.
export const certifications = [
  {
    name: 'Certified Scrum Product Owner (CSPO) — Scrum Alliance',
    url: cspoCertificateUrl,
  },
  { name: 'Generative AI for Product Managers — IBM' },
  { name: 'Building AI-Powered Products — IBM' },
]

export const education = [
  { degree: 'M.S., Business Analytics', school: 'University of Texas at Dallas', year: '2018' },
  { degree: 'B.E., Mechanical Engineering', school: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', year: '2016' },
]

export const caseStudies = {
  'logixa': {
    title: 'Logixa',
    company: 'Nurdsoft',
    companyType: 'nurd',
    role: 'Senior Product Manager',
    timeline: 'Sep 2023 – Jun 2026',
    platform: 'Web · GCP',
    tags: ['0-to-1', 'B2B SaaS', 'Multi-persona', 'Compliance'],
    diagram: 'logixa',
    diagramLabel: 'How it works',
    links: [
      { label: 'logixa.io', url: 'https://logixa.io/', icon: 'world' },
    ],
    screenshots: [
      { src: '/logixa/web-hero.png', alt: 'Logixa — freight and logistics management platform' },
    ],
    tldr: 'Replaced spreadsheet chaos with a role-based multi-product logistics ecosystem. 100% adoption across 5+ departments. Tracking accuracy up from 70% to 95%. $500K+ compliance savings per client.',
    metrics: [
      { value: '100%', label: 'Adoption across 5+ departments' },
      { value: '70→95%', label: 'Shipment tracking accuracy' },
      { value: '$500K+', label: 'Compliance savings per client' },
      { value: '11+', label: 'Platform services shipped' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: 'Before this initiative, the client tracked 100+ trucks across multiple disjointed apps, manual whiteboards, and constant phone calls. Operations and Dispatch were trapped in a cycle of manual updates across fragmented Google Sheets. High operational lag and data mangling threatened the company\'s ability to scale.',
      },
      {
        heading: 'Phase 1 — MVP: Internal Operations Core',
        content: 'The MVP created a single source of truth for the most critical departments. I designed an RBAC architecture enforcing strict sequential business logic:\n\n1. Operations (Intake) converts customer emails into digital Shipments\n2. Only after digitalization can Dispatch view and act on a shipment\n3. Dispatchers tally against MAWB manifests and trigger driver assignments\n\nThis sequential dependency prevented data mangling at the source.',
      },
      {
        heading: 'Phase 2 — Governance & Financial Integrity',
        content: 'Once the core was stable, I introduced the Admin Command Center and financial modules. Super Admin approval gates were added to all bills created by Accounting — eliminating manual fraud risk. Built BI dashboards tracking tonnage, shipment trends, and pickup/delivery completion by week, month, and year. Audit-ready invoices link directly to verified shipment milestones in the GCP data warehouse.',
      },
      {
        heading: 'Phase 3 — External Transparency',
        content: 'Final phase reduced manual support load on Operations. Built a Customer Admin Portal for self-service shipment tracking and a visual inquiry system for raising concerns with image attachments. Added a public MAWB tracking layer — consignees and external partners can track history without a login.',
      },
      {
        heading: 'Observability framework',
        content: 'Defined baseline latency targets for core API endpoints. Dispatch confirmation: p50 < 300ms, p99 < 1.5s (beyond 1.5s dispatchers double-tapped, causing duplicate entries). Set automated alerts: 5XX rate > 2% over 5-minute rolling window triggered on-call engineer before a support ticket was created. PDF queue depth > 50 docs triggered auto-scale. Reduced silent failures by 30%.',
      },
    ],
    bigWin: 'Orchestrated a 0-to-1 multi-product B2B ecosystem to centralize fragmented trucking operations. Replaced legacy Google Sheets with a role-based, sequential workflow architecture. 100% adoption across 5+ departments and tracking accuracy up from 70% to 95%.',
  },

  'logixa-drivers': {
    title: 'Logixa Drivers App',
    company: 'Nurdsoft',
    companyType: 'nurd',
    role: 'Senior Product Manager',
    timeline: 'Sep 2023 – Jun 2026',
    platform: 'iOS & Android (Cross-platform)',
    tags: ['Mobile', 'CA Labor Law', 'DOT Compliance', 'DVIR'],
    diagram: 'logixa-drivers',
    diagramLabel: 'Compliance flow',
    links: [
      { label: 'logixa.io/driver-app', url: 'https://logixa.io/driver-app', icon: 'world' },
    ],
    screenshots: [
      { src: '/logixa/driver-home.png', alt: 'Logixa Driver — home screen with the driver on duty and a live shift timer' },
      { src: '/logixa/driver-inspection.png', alt: 'Logixa Driver — pre-trip vehicle inspection form' },
      { src: '/logixa/driver-assignments.png', alt: 'Logixa Driver — today\'s assignments with pickup and delivery loads' },
    ],
    tldr: 'Cross-platform mobile app automating CA Labor Law break compliance and DOT vehicle inspections. Eliminated manual tracking errors. Delivered 100% verifiable audit trail for legal defense.',
    metrics: [
      { value: '100%', label: 'Verifiable audit trail for all shifts' },
      { value: '0', label: 'After-hours dispatch calls required' },
      { value: '$500K+', label: 'Annual liability mitigated — part of the Logixa compliance program' },
      { value: '2', label: 'Compliance systems shipped (Break + DVIR)' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: 'Two critical risks threatened operational stability. First, significant exposure to California labor law penalties — no documented evidence for driver meal and rest periods. Second, increased DOT requirements for pre-trip inspections following a surge in national road safety incidents. Both were entirely manual, entirely undocumented.',
      },
      {
        heading: 'Stage 1 — CA Break Compliance (Legal Shield)',
        content: 'Designed MVP focused on automated labor law enforcement. Push notifications triggered by elapsed shift time prompt mandatory breaks. Drivers accept, reject, or sign waivers — creating a digital record replacing manual logs. Built error-handling to prevent overlapping logs and automatic clock-out to ensure shift accuracy. Every interaction timestamped and stored for legal defense.',
      },
      {
        heading: 'Stage 2 — DVIR & Assignment Management',
        content: 'Once the legal core was stable, integrated the Driver Vehicle Inspection Report module. Digital checklist requires photo proof of vehicle condition (Truck, Trailer, Chassis) before any truck leaves the warehouse. Status-driven asset tracking: by tracking assignment status (Pending, In-Progress, Completed), the system maintains real-time visibility into asset locations without GPS logging.',
      },
      {
        heading: 'Pivot — solving the after-hours dispatch gap',
        content: 'A major operational bottleneck surfaced: vehicles failing inspection after dispatchers had left. Drivers had to call dispatchers to re-assign a truck, or the system stayed inaccurate until morning. Solution: empowered drivers to self-assign alternative vehicles within the app if an inspection failed. A failed inspection automatically tags the asset as Needs Repair, instantly alerting the maintenance team. Eliminated after-hours calls entirely and ensured single source of truth stays accurate in real-time.',
      },
      {
        heading: 'Web-app integration',
        content: 'The mobile app is the final node of the Logixa ecosystem — sharing the same GCP infrastructure as the Logixa web platform. Inspection data feeds an asset health logic system tracking Available, Assigned, or Needs Repair status. Historical log data is now positioned for predictive maintenance based on actual driver feedback.',
      },
    ],
    bigWin: 'Engineered a cross-platform mobile compliance engine. Eliminated manual tracking errors. Provided a 100% verifiable audit trail for legal defense and road safety audits. Solved the after-hours dispatch gap by empowering drivers to self-assign vehicles.',
  },

  'logixa-warehouse': {
    title: 'Logixa Warehouse App',
    company: 'Nurdsoft',
    companyType: 'nurd',
    role: 'Senior Product Manager',
    timeline: 'Sep 2023 – Jun 2026',
    platform: 'Tablet (iOS)',
    tags: ['Tablet', 'RFID', 'Warehouse Ops', '0-to-1'],
    links: [
      { label: 'logixa.io/warehouse-mgmt', url: 'https://logixa.io/warehouse-mgmt', icon: 'world' },
    ],
    screenshots: [
      { src: '/logixa/warehouse-location.webp', alt: 'Logixa Warehouse — interactive warehouse map for staging location selection' },
      { src: '/logixa/warehouse-rfid.webp', alt: 'Logixa Warehouse — scanning an RFID tag' },
      { src: '/logixa/warehouse-unit.webp', alt: 'Logixa Warehouse — unit creation form for warehouse packages' },
    ],
    tldr: 'Built a tablet-native app that replaced paper staging sheets and whiteboards with a guided, scan-based workflow for warehouse floor staff — from staging location to unit creation to freight breakdown, feeding the same shipment records as the Logixa web platform and driver app.',
    metrics: [
      { value: '3', label: 'Core workflows shipped: stage, build unit, break down freight' },
      { value: '0', label: 'Paper staging sheets — fully digital intake' },
      { value: 'RFID', label: 'Scan-based location & stack assignment' },
      { value: 'iOS', label: 'Tablet-native, built for the warehouse floor' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: 'Warehouse floor staff were staging freight using paper sheets and whiteboards — noting which stack and row a shipment landed in by hand, with no direct link back to the shipment record dispatchers and customers were tracking in the web platform. Handwriting errors and delayed updates meant the "single source of truth" the rest of Logixa promised broke down at the one place freight physically moved.',
      },
      {
        heading: 'A guided, scan-based staging flow',
        content: 'Rather than a free-form form, the app walks staff through an interactive warehouse map to pick a staging location, then narrows to the specific stack and row. An RFID scan step ties the physical unit to that location the moment it\'s placed — replacing a handwritten note with a scan that updates the shipment record in real time.',
      },
      {
        heading: 'Unit creation & freight breakdown',
        content: 'Once staged, staff build the unit directly on the tablet — creating package-level records instead of a single bulk line item — and the freight breakdown view rolls those units up into a package summary tied to the shipment. This is the same data model dispatchers and customers see on the web platform, so a warehouse update is visible everywhere else immediately.',
      },
      {
        heading: 'Built for tablet, built for the floor',
        content: 'The interface is tablet-native rather than a scaled-down phone or desktop layout — large tap targets, a map-first location picker, and a scan step designed for gloved hands and a device mounted on a cart, not a desk. It shares login and account infrastructure with the rest of Logixa, so a warehouse operator\'s credentials work the same way across the ecosystem.',
      },
    ],
    bigWin: 'Replaced paper staging sheets and whiteboards with a tablet-native, RFID-backed workflow that keeps the warehouse floor on the same shipment record as dispatch and customers — closing the last gap in the Logixa ecosystem\'s single source of truth.',
  },

  'rag': {
    title: 'Bilingual RAG System',
    company: 'AgileCatalyst',
    companyType: 'agile',
    role: 'AI Product Manager',
    timeline: 'Jul 2025 – Apr 2026',
    platform: 'API / Backend · AWS',
    tags: ['RAG', 'AI / ML', 'FinTech', 'Arabic NLP', '0-to-1'],
    externalCaseStudy: { label: 'Published Case Study', url: 'https://www.behuman.capital/library/case/hybrid-rag-multilingual-financial-intelligence/' },
    tldr: 'Built a production bilingual RAG pipeline from scratch for a GCC fintech marketplace. Investment analysts can now query hundreds of financial documents in English and Arabic via natural language and get grounded answers in under 2 seconds.',
    metrics: [
      { value: 'MRR 1.0', label: 'Arabic retrieval accuracy (was 0.12)' },
      { value: '42ms', label: 'Retrieval latency' },
      { value: '<1.2s', label: 'End-to-end response time' },
      { value: '20+', label: 'Embedding models benchmarked' },
    ],
    diagram: 'rag',
    diagramLabel: 'Architecture',
    sections: [
      {
        heading: 'The problem',
        content: 'Investment analysts at a UAE-based fintech marketplace spent 2-3 days per deal manually extracting insights from financial documents — many in Arabic. Documents included cap tables, term sheets, and regulatory filings in mixed formats and languages. No existing tool handled Arabic financial documents reliably.',
      },
      {
        heading: 'Architecture decisions',
        content: 'Designed a 6-stage pipeline: async ingestion via /kb_train endpoint (redesigned from sync after container crashes on 50MB+ files), OCR via Gemini Pro for digital PDFs and Tesseract + Arabic Reshaper + BiDi for scanned/RTL documents, hybrid chunking (Header + Recursive + custom table logic preserving row/column structure at ~500 tokens), multilingual embeddings into Qdrant with hard company-scoped namespace isolation, and hybrid BM25 + dense retrieval merged via Reciprocal Rank Fusion.',
      },
      {
        heading: 'The Arabic problem',
        content: 'Initial embedding model returned MRR 0.12 on Arabic queries — effectively random retrieval. Benchmarked 20+ models across retrieval quality, latency, and cost. Switched to paraphrase-multilingual-MiniLM-L12-v2. MRR jumped to 1.0. BM25 handles Arabic morphological variation that dense embeddings miss — the hybrid approach was critical, not optional.',
      },
      {
        heading: 'Generation layer',
        content: 'GPT-4o with a 3-prompt system (system + context + user). FIFO memory retaining last 3 exchanges. Faithfulness scorer, context window guard, and cost spike alert running on every response. Answers grounded strictly in retrieved context — no hallucination fallback.',
      },
      {
        heading: 'Infra & data isolation',
        content: 'FastAPI on AWS App Runner, Vite/AWS Amplify frontend, MongoDB, Docker. Company-scoped metadata filter enforced as a hard architectural constraint in Qdrant — Client A never sees Client B\'s documents. File limits: 50MB+ max file size, 100-200 document KB cap per company, 10-20 files per batch session.',
      },
    ],
    bigWin: 'Built a bilingual RAG system that moved Arabic retrieval from MRR 0.12 to 1.0. Analysts who previously spent 2-3 days per deal on manual research can now query their full document knowledge base and get grounded answers in under 2 seconds.',
  },

  'fintech-mp': {
    title: 'GCC Investment Marketplace',
    company: 'AgileCatalyst',
    companyType: 'agile',
    role: 'Product Manager',
    timeline: 'Jul 2025 – Feb 2026',
    platform: 'Web · ReactJS + Node.js',
    tags: ['FinTech', 'KYC', '0-to-1', 'UAE Compliance', 'Stripe'],
    diagram: 'fintech-mp',
    diagramLabel: 'Scope timeline',
    tldr: 'Led 0-to-1 build of a UAE-regulated investment marketplace for GCC retail investors and HNWIs. Shipped KYC-compliant, Stripe-integrated MVP across 6 epics and 20+ features. Cut scope creep by 60%, limited delivery delay to 4 weeks vs. projected 2-month overrun.',
    metrics: [
      { value: '60%', label: 'Scope creep eliminated' },
      { value: '4 wks', label: 'Delivery delay vs. projected 2 months' },
      { value: '6', label: 'Epics shipped end-to-end' },
      { value: '20+', label: 'Features in MVP' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: 'Institutional-grade investment deals in the Middle East are structurally inaccessible to retail investors and HNWIs. Growth-stage tech companies (Series A/B) have limited capital access channels in the GCC. The client\'s LLC needed a structured, compliant digital vehicle to connect both sides — with no existing product and no technical foundation.',
      },
      {
        heading: 'Discovery approach',
        content: 'Instead of commissioning Figma designs upfront, I used Cursor to build a functional POC — a multi-page, navigable web prototype stakeholders could experience in real-time. This surfaced scope issues early rather than at dev handoff, and enabled seamless knowledge transfer to engineering and design, eliminating the "lost in translation" phase. Key discovery: credit-based transactions were essential (UAE regulations prevented direct fiat transfers), investment limits needed to be membership-gated, and admin approval was non-negotiable for all fund movements.',
      },
      {
        heading: 'What we built',
        content: 'Six-epic marketplace: investor onboarding with automated KYC via third-party integration, credit and membership system (users purchase credits via Stripe; tiers gate investment limits), investment shop (credits, vouchers, boosters, combo packs), admin approval workflow (LLC staff review and approve/reject all investment applications), real-time activity feed and investor chat via GetStream, event and meeting hosting via Luma integration.',
      },
      {
        heading: 'The scope pivot',
        content: 'Post-MVP scoping, the client introduced 4 additional epics — 15+ features — that would have pushed launch by 2 months. Response: deconstructed all proposed features into a granular timeline with engineering hour estimates, ran a trade-off analysis session presenting data on delivery risk vs. revenue impact, negotiated 60% of new requests into a V2 backlog. Delivery delay held to 4 weeks instead of 8.',
      },
    ],
    bigWin: 'Shipped a KYC-compliant, Stripe-integrated investment marketplace MVP on a compressed timeline. Eliminated the "lost in translation" dev handoff phase through code POC prototyping. Negotiated scope creep from 4 unplanned epics to 2, protecting engineering momentum and limiting delay to 4 weeks.',
  },

  'union-platform': {
    title: 'Union Worker Consumer Platform',
    company: 'Eze Castle Integration',
    companyType: 'eze',
    role: 'Product Manager',
    timeline: 'Feb 2021 – Jan 2023',
    platform: 'iOS & Android · Web',
    tags: ['Consumer', 'Growth', '0-to-1', 'Data Analytics'],
    diagram: 'union-platform',
    diagramLabel: 'The funnel, before & after',
    tldr: 'Led product strategy for a consumer platform serving union workers. Drove 150% DAU growth (20K→50K), 200K+ downloads, and lifted onboarding completion from 60% to 95% through 30+ user interviews and a systematic redesign.',
    metrics: [
      { value: '+150%', label: 'Daily active user growth (20K → 50K)' },
      { value: '200K+', label: 'Total app downloads' },
      { value: '60→95%', label: 'Onboarding completion rate' },
      { value: '30+', label: 'User interviews conducted' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: 'A consumer platform serving unionized workers was experiencing stagnant engagement and high onboarding drop-off. Despite a growing install base, the majority of new users were abandoning the app before completing setup — silently killing every downstream retention and engagement metric.',
      },
      {
        heading: 'Discovery — 30+ user interviews',
        content: 'Rather than guessing at fixes, I ran 30+ structured interviews across diverse worker segments. The signal was consistent: the onboarding flow assumed context new users didn\'t have, required too many steps before delivering any value, and gave no feedback on progress. The first meaningful action was 7 screens deep. Users weren\'t confused — they were bored before they got started.',
      },
      {
        heading: 'Onboarding redesign — 60→95% completion',
        content: 'Rebuilt onboarding around a single principle: deliver perceived value before asking for anything. Collapsed a 7-step setup into 3 high-value moments. Added inline progress indicators. Deferred optional profile data to a post-activation session. Completion rate moved from 60% to 95% within two sprints of shipping.',
      },
      {
        heading: 'Growth — 20K→50K DAU',
        content: 'With the onboarding funnel fixed, retention improved which amplified the growth loop. Coordinated product and marketing on activation triggers, push notification sequences, and re-engagement flows for dormant users. The platform crossed 200K downloads and DAU grew 150% — from 20K to 50K.',
      },
      {
        heading: 'GCP data warehouse & experimentation',
        content: 'Built a 300+ dimension GCP data warehouse enabling real-time dashboards and a repeatable A/B testing framework. This made every subsequent product decision data-backed rather than intuition-driven — and allowed the team to detect and respond to behavioral shifts within hours instead of weeks.',
      },
    ],
    bigWin: 'Turned a stagnating consumer platform into a growth engine. 30+ user interviews revealed a root-cause onboarding problem that was silently destroying retention. Post-redesign: 60→95% onboarding completion, 150% DAU growth, 200K+ downloads — without changing the core product, just the path into it.',
  },

  'pitch': {
    title: 'Pitch: Interview Prep That Compounds Across Every Job',
    company: 'Personal Project',
    companyType: 'personal',
    role: 'Solo PM, spec-writer, and product owner — built end-to-end with Claude Code',
    timeline: '~2 weeks active build, Jul – Aug 2026',
    platform: 'Next.js · TypeScript · Supabase · Claude API',
    tags: ['0-to-1', 'AI / ML', 'Personal Project', 'Open Source', 'Self-hosted'],
    links: [
      { label: 'GitHub', url: 'https://github.com/apoorvjdeshmukh/pitch', icon: 'brand-github' },
      { label: '60s demo', url: 'https://youtu.be/bEZ5ZFo7k0Q', icon: 'world' },
      { label: 'Full walkthrough', url: 'https://youtu.be/iPyjZsyJncg', icon: 'world' },
    ],
    tldr: 'Every job search, I was rebuilding the same prep from scratch — a fit read on the role, notes for each interview round, research on who I was talking to, stories scattered across docs. I built the tool I actually wanted: paste a job description, get round-specific prep, a reusable story bank, and a day-before brief pulling it all together. Free and open-source, self-hosted for cents per campaign instead of a $100+ subscription.',
    metrics: [
      { value: '~$0.26', label: 'Claude API cost for a 7-round campaign' },
      { value: '2 wks', label: 'Active solo build time' },
      { value: '8', label: 'Core features shipped' },
      { value: '2', label: 'Tracks: PM and Software Engineer' },
    ],
    screenshots: [
      { src: 'https://raw.githubusercontent.com/apoorvjdeshmukh/pitch/main/docs/screenshots/fit-analysis.png', alt: 'Fit analysis screen scoring a candidate against a pasted job description' },
      { src: 'https://raw.githubusercontent.com/apoorvjdeshmukh/pitch/main/docs/screenshots/round-prep.png', alt: 'Round-specific interview prep screen' },
      { src: 'https://raw.githubusercontent.com/apoorvjdeshmukh/pitch/main/docs/screenshots/day-before-brief.png', alt: 'Day Before Brief — a single-page pre-interview summary' },
    ],
    video: { youtubeId: 'iPyjZsyJncg', label: 'Full walkthrough', title: 'Pitch — full walkthrough' },
    sections: [
      {
        heading: 'The problem',
        content: 'Every interview loop, I found myself rebuilding the same scaffolding from scratch: a read on how I actually fit the role, prep tailored to each round type in that company\'s specific process, research on whoever I was about to talk to, and stories I could tell under pressure — usually scattered across a Google Doc, a notes app, and a dozen browser tabs, **none of it reusable for the next company**.\n\nGeneric AI chat tools (ChatGPT, Claude directly) could answer any one of these questions if I prompted them well, but **they didn\'t know my process, didn\'t remember my stories from the last interview**, and gave me a wall of text instead of something structured enough to actually use the night before.',
      },
      {
        heading: 'The approach',
        content: 'I scoped this as a PM would scope any 0-to-1 product: define the job to be done, cut everything that wasn\'t load-bearing, and build the smallest version that actually replaced my own scattered workflow.\n\nThe core insight that shaped the whole product: **interview prep isn\'t one task, it\'s a pipeline with distinct stages that each need different inputs**. A Recruiter Screen and a Bar Raiser round test completely different things — generic "interview tips" are close to useless for either. So the product is **built around round-specific prep, not a single chatbot interface**.',
      },
      {
        heading: 'Key product decisions',
        content: '**Round-type taxonomy, not free-form chat.** Every round (Recruiter Screen, Hiring Manager, Product Sense, Technical, Bar Raiser, etc.) has its own competency map driving what gets generated — a Bar Raiser round pulls different competencies than a Recruiter Screen, on purpose.\n\n**The story bank compounds instead of resetting.** Rather than writing STAR stories cold for every application, a guided Q&A flow interviews you about a real moment, asks good follow-up questions, and turns it into a reusable story. Every future campaign draws from the same bank — **the third job search is easier than the first**. This was the single highest-leverage feature decision in the whole product; everything else is generation, this is compounding value.\n\n**A "read once" endpoint, not another dashboard.** The Day Before Brief is a deliberate full-ink takeover screen — one page, pulling your best stories, company facts, and interviewer notes together, designed to be read once the night before and then closed. Interview prep tools tend to pile on more surface area; this one has an explicit exit.\n\n**PM and Software Engineer tracks.** Round types and competencies are keyed per track rather than being one-size-fits-all — a SWE loop gets Coding and System Design rounds in place of Product Sense and Analytical Thinking.\n\n**Self-hosted by design, not as an afterthought.** Every generation call runs through the user\'s own Claude API key, and data lives in their own Supabase project. This was a deliberate constraint, not a limitation I ran into — it meant designing a real cost-control mechanism (a server-side allowlist gating who can trigger generation) rather than assuming a trusted single-tenant environment.\n\n**Licensing as a product decision, not an afterthought.** Released under PolyForm Noncommercial rather than MIT — free for anyone to self-host and use personally, but commercial use requires reaching out first. This was a deliberate tradeoff between "maximally open" and "protects the option to build a paid product on this later" — I chose to keep that door open rather than default to the most permissive license out of habit.',
      },
      {
        heading: 'What shipped',
        content: '**Fit analysis** against a pasted job description — a score, concrete strengths, and gaps, each with a specific way to close it before the interview. Auto-generated company and vocabulary flashcards from the JD. **Round-specific prep** for every stage of a company\'s process. Interviewer research from a pasted LinkedIn bio. A guided Q&A story-capture flow feeding a **STAR story bank** that resurfaces automatically wherever a story is relevant, across every campaign. The **Day Before Brief** — one page, read once. Per-campaign file uploads, an offline snapshot mode, and installable PWA support.',
      },
      {
        heading: 'Proof it\'s actually cheap to run',
        content: '**I measured this rather than estimating it**: reading real token usage off the Claude API responses for an actual campaign run.\n\nA 4-round campaign runs about $0.16 in Claude API cost. A 6-round campaign runs about $0.22. A full 7-round campaign — the max — runs about **$0.26**.\n\nA full job search running several campaigns in parallel is **still under a dollar in AI spend — versus $100+** for a single coaching session or a prep subscription.',
      },
      {
        heading: 'What I\'d do differently',
        content: '**Editable AI-generated content.** Every generated section already discloses its limits (e.g. company cards note they\'re not verified against live data), but the only fix for a wrong fact today is regenerating the whole section. **Letting people correct a flashcard, fact, or story in place** — with the edit surviving future regenerations instead of being silently overwritten — is the highest-leverage next step for actually trusting the output rather than just being warned about it. Not just an editing-UI problem: the real complexity is **tracking which fields are user-corrected versus AI-generated** so a regenerate respects the correction.\n\n**A real sign-up flow.** I\'d have liked to build one, but it wasn\'t just a missing feature — it was a scope boundary I chose to hold. This app is self-hosted per person, so there\'s no shared account system to build in the first place. The moment I let people sign up instead of self-host, that drags in an admin portal to manage users and billing, a real security posture for holding other people\'s interview data, and a recurring monthly cost to run — real infrastructure for what\'s currently a zero-cost side project.\n\n**Speech-to-text and text-to-speech.** This is the change I keep coming back to — it would unlock mock interviews you actually talk through out loud instead of just reading prep. I scoped it out for now because voice API usage runs meaningfully higher than the text generation this currently uses, and I wanted the headline claim — cents per campaign — to stay true rather than become an asterisk.\n\n**Self-hosted LLM support.** Every generation call goes to Claude today, by design — the prompts are tuned against it, including expecting reliable structured JSON back. Letting people point the app at a local model instead (Ollama, LM Studio, anything OpenAI-compatible) would push the cost story from "cents per campaign" to "literally free." I held off because smaller local models are meaningfully less reliable at strict JSON output than Claude is, so shipping it without testing against real local models first risks flaky generation for exactly the users trying to spend the least money.',
      },
    ],
    bigWin: 'Built and shipped a free, open-source interview prep tool solo, end-to-end with Claude Code. The story bank turns interview prep from a one-time cost into a compounding asset across every future job search — and the whole thing runs on the user\'s own API key for cents per campaign, not a $100+ subscription.',
  },

  'snug': {
    title: 'Snug: Never Lose Track of a Book',
    company: 'Personal Project',
    companyType: 'personal',
    role: 'Solo PM, designer, and engineer, built end-to-end with Claude Code',
    timeline: '~5 work weeks of active build (23 build days), Aug – Oct 2026',
    platform: 'React Native (Expo) · TypeScript · Supabase · Claude · OpenAI',
    tags: ['0-to-1', 'Mobile', 'AI / ML', 'Personal Project', 'Consumer', 'Social'],
    links: [
      { label: 'Website', url: 'https://getsnugapp.com', icon: 'world' },
    ],
    tldr: `I lent a book to a friend two years ago and still don't know who has it. When I asked around, friends and family had the same problem: everything is going digital, but plenty of us still love our books and want to take care of them. So I built Snug, a small, friendly app that tracks the books you own, lend and borrow. Point your camera at a shelf and AI reads the spines, log a loan in two taps with a due date, and get a gentle nudge when something is overdue. Built solo in about 5 work weeks of active build with Claude Code. Live in Android closed beta, in App Store review, free with no ads.`,
    metrics: [
      { value: 'Return %', label: 'North Star: share of closed loans that come back' },
      { value: '~5 wks', label: 'Active solo build time (23 build days)' },
      { value: '13', label: 'Planned build phases, all shipped' },
      { value: '~2¢', label: 'AI cost per shelf scan, measured at $0.01–0.02' },
    ],
    diagram: 'snug',
    diagramLabel: 'How it works',
    screenshots: [
      { src: '/snug/shelf.jpg', alt: 'Snug shelf view showing a grid of book covers' },
      { src: '/snug/loan.jpg', alt: 'Snug book detail with a linked loan to a friend, a due date and notes on the loan' },
      { src: '/snug/loans.jpg', alt: 'Snug loans list showing what is due this week, lent out and borrowed' },
      { src: '/snug/friends.jpg', alt: 'Snug friends list with Keeper levels and active loans' },
      { src: '/snug/insights.jpg', alt: 'Snug insights screen with return rate, average days to return and lifetime stats' },
      { src: '/snug/scan.gif', alt: 'Snug scanning a bookshelf: the camera reads the spines and returns seven matched books' },
    ],
    sections: [
      {
        heading: 'The problem (user need)',
        content: `Lending a book is a tiny act of trust that almost always goes untracked. It lives in your head until it doesn't: you forget who has it, they forget they have it, and a year later there's a gap on your shelf and an awkward question you'd rather not ask.\n\nI started with my own story, then checked it against friends and family. Nearly everyone had one. The pattern was consistent: **people don't want a reading log or a social network, they want to stop losing books and stop feeling awkward about asking for them back.**\n\nThe job to be done became: "When I lend or borrow a book, help me remember it happened, who has it and when it's due, without making me do bookkeeping."`,
      },
      {
        heading: 'Market gap',
        content: `Book apps already exist, but they cluster around two jobs: **cataloguing** (BookBuddy, Libib, Handy Library and similar) and **reading tracking and discovery** (Goodreads-style). Lending shows up as a field on a catalog record, a name typed into a box. General item-lending apps (Mooch, Friendli) cover lending but not books specifically.\n\nWhat I found missing, from store listings and reviews:\n\n1. **Lending as a two-sided flow, not a text field.** A loan should exist for the lender and the borrower, and confirm when the friend also has the app.\n2. **A nudge that isn't nagging.** The awkwardness is the real cost, so reminders have to be gentle and sent by the app, not by you.\n3. **Getting your library in without typing.** A cataloguing app is useless if entering 200 books takes an evening.\n\nSnug's position: **a lending-first library app, where cataloguing is the on-ramp (scan a shelf or a barcode) and the return is the outcome.**`,
      },
      {
        heading: 'The plan (how I scoped it)',
        content: `I planned it like any 0-to-1 product: define the job, cut everything that wasn't load-bearing, and sequence risk early. The plan was **13 phases** (00 to 12), grouped here:\n\n1. Tooling and repo bootstrap, navigation and a design system\n2. Data layer (schema, row-level security, storage) and Auth\n3. Library, book detail, manual add, and the lending flows\n4. Contacts integration (pick a borrower without uploading contacts)\n5. Scan and catalog (AI shelf scan, barcode ISBN)\n6. Reminders and notifications\n7. Analytics (the North Star, built early enough to measure the beta)\n8. Friends and social\n9. Polish, then release prep\n\nThree scoping choices did most of the work. **Lending before everything fancy**, because it's the core promise. **AI where it removes typing, not where it decorates**, so the scan shipped and anything decorative waited. And **the boring backend first**: normalized data and row-level security before any UI, because a lending app that can leak one friend's library to another is dead on arrival.\n\nI kept a running decision log (12 architecture decision records plus a design-changes log) and reconciled the plan against reality every phase, so the docs never drifted from the code.`,
      },
      {
        heading: 'How I built it solo',
        content: `**Claude Code was the engineering team; I was the product owner, spec-writer and reviewer.** The loop was: write a tight spec with a "Verify" step, let Claude Code implement it, then run it on a real device and in tests before marking the phase done.\n\nWhat made solo tractable:\n\n1. **Specs with verification built in.** Every phase ended with a concrete check, for example unit tests of every analytics aggregation, and a full device test for scanning.\n2. **Fixture-based tests for the logic that's easy to get subtly wrong.** 300+ automated tests across 36 suites.\n3. **A bug triage rule.** Classify every bug as "needs a new native build" or "server-side or over-the-air only", fix the second kind immediately, and batch the first. That kept the release cadence sane.\n4. **A no-native-dependencies-mid-session rule.** Adding one native module once crashed a device build, so it became a rule: flag the rebuild requirement first.\n5. **Deferring infrastructure I didn't need yet.** No staging git branch, no auto-builds and no OAuth until the core app was complete. Over-provisioning is a solo builder's biggest hidden cost.\n\nBy the numbers: about 200 commits, 68 database migrations, 9 server functions and 13 phases, in about 23 active build days spread across Aug – Oct 2026.`,
      },
      {
        heading: 'Choosing the model for each job',
        content: `Snug uses AI in three places. I didn't pick one "best model"; I picked **the cheapest model that is good enough for each specific job**, and measured where it mattered.\n\n**1. Shelf scan (read every spine in one photo): Claude Sonnet 5.** I ran a spike on three real shelf photos against GPT-4o, comparing accuracy, latency and cost. On the densest, most cluttered shelf, **Claude found 24 books to GPT-4o's 13**. Sonnet was about **6x more expensive per call**, and I still chose it, because the whole value of the feature is "don't type it in by hand", so missing half the shelf defeats the purpose. Measured cost landed at **~$0.01–0.02 per scan**, one vision call. That number then drove product design: a daily scan limit and a free lifetime allowance, sized so the AI spend per user stays at roughly **$0.10–0.20**, treated as an acquisition cost.\n\n**2. "Is this photo actually a book?" GPT-4o-mini.** A condition photo of a door once sailed through the safety check. The question is a one-word yes or no on a low-detail image, so a small model is plenty: **about $0.0004 per photo**, capped at 5 output tokens. Using the scan model here would have cost roughly 25–50x more for no better answer.\n\n**3. Photo safety (unsafe content): OpenAI's moderation model.** It's free and purpose-built for sexual, violent and graphic content. I found by testing that it has **no concept of subject matter at all**, which is why job 2 exists as a separate check.\n\n**Where I chose not to use AI.** Barcode scanning reads the ISBN on-device and looks it up in a cache first, then Google Books. It's free, instant and deterministic. **If a lookup works, don't pay an LLM to do it.**\n\n**One more design choice:** every AI call has a monitored failure path, so a broken or expired key shows up in logs instead of silently degrading the product. I added it after spotting the gap in testing.`,
      },
      {
        heading: 'Metrics: North Star, leading and lagging',
        content: `**North Star: Return Rate.** Loans marked returned, divided by loans that have closed, with lost books excluded from the denominator and counted separately. If people get their books back, the app is doing its job. It's also visible to users in-app (the Insights screen), so I dogfood the metric I'm optimizing.\n\n**Leading indicators (early signals I can act on within days):**\n\n1. **Activation:** books in the library after the first session, and time to the first logged loan.\n2. **Scan quality:** share of scanned books that come back as Matched vs Uncertain vs Unreadable.\n3. **Loan completeness:** share of loans with a due date set, and share linked to a friend who has the app.\n4. **Reminder effectiveness:** share of due-soon loans that are marked returned within a few days of a nudge.\n\n**Lagging indicators (outcomes that confirm the bet):**\n\n1. **Return rate** (the North Star), **average days to return**, and **books lost** as an absolute count.\n2. **Retention:** users still opening the app 7 and 30 days after their first loan.\n3. **Beta cohort retention:** the Google Play requirement of 12 testers opted in for 14 continuous days doubles as a forced retention test.\n\n**Guardrails (things that must not get worse):** AI cost per active user, scan failure rate, and moderation response time on reported content (target 24 hours).\n\nI'm keeping this honest: the app deliberately has **no third-party analytics SDK**, so these are measured from the app's own database and the in-app Insights. Numbers from the beta will be added here as the cohort matures.`,
      },
      {
        heading: 'Integrations and how it works',
        content: `**Client:** React Native with Expo Router, TanStack Query, TypeScript. **Backend:** Supabase (Postgres with row-level security, auth, storage, scheduled functions). **Server functions:** 9 edge functions, so AI keys never touch the phone.\n\n**Integrations:** Anthropic (shelf scan), OpenAI (photo safety and subject check), Google Books (covers and details, with a cache), Expo push (reminders and nudges), Resend (sign-up codes and sign-in emails), device Contacts (read on the phone only; only the one name you pick is saved).\n\n**The flow:** scan a shelf or a barcode, confirm the books, lend one to a friend or a name with a due date, and the reminder engine handles the rest. If your friend also has Snug, the loan shows for both of you and they can confirm it.`,
      },
      {
        heading: 'Decisions I had to make',
        content: `**Supabase over Firebase.** Books, loans, copies and history are relational, so Postgres with row-level security fits better than a document store.\n\n**Normalized loans, not a JSON history.** Loans are rows, so the analytics (return rate, average days, most reliable borrower) are simple and testable.\n\n**Server-scheduled reminders, not on-device.** A phone that's off or reinstalled can't be trusted to remember a due date.\n\n**Contacts stay on the phone.** Only the single name you pick is saved. It cost some convenience and removed a whole class of privacy risk.\n\n**Friends and linked loans, gated behind the core.** Social was built last, after the single-user loop worked.\n\n**Moderation before launch.** Because friends can comment on each other's books, I built report and block, a terms page and a 24-hour review target before the store submission, not after a rejection.\n\n**Free, no ads, and honest about it.** No advertising or tracking SDK meant simpler store forms and a cleaner privacy story. The AI cost is contained by the free allowance and rate limits instead.\n\n**Checking the name.** I searched the USPTO and the app stores for the name Snug before investing further.`,
      },
      {
        heading: 'How being an experienced PM helped',
        content: `Most of what made this ship wasn't code; it was product judgment applied without a team to remind me.\n\n**Scoping.** I cut for the job to be done. The 13-phase plan meant the riskiest bet (AI scan) was tested in a spike before I committed to it, and social came last.\n\n**Evidence over opinion.** The model choice came from a measured comparison on real shelves, not a benchmark or a preference.\n\n**Writing it down.** A decision log and ADRs meant I could change my mind on evidence and always know why I'd chosen something.\n\n**Release discipline.** Privacy labels, age rating, data-safety forms, reviewer test accounts, user-content safeguards and beta-tester logistics are the unglamorous work that decides whether a store accepts a first-time app.\n\n**Knowing when not to build.** Deferring sign-in with Google and Apple, a staging pipeline and in-app purchases kept a solo project shippable.`,
      },
      {
        heading: 'What I\'d do next',
        content: `**Sign in with Google and Apple**, planned right after the core app. **Library visibility for friends**: browse a friend's shelf and ask to borrow. **Crash reporting and richer analytics**, once there's a real user base to justify the store-form and privacy cost. And **records and book clubs**, explored but deliberately not sequenced against the current scope.`,
      },
    ],
    bigWin: 'Took a personal frustration from idea to a real product in stores, solo, in about 5 work weeks of active build: an AI shelf scan chosen by measurement (24 books found vs 13), a North Star the app shows its own users, and a launch that cleared privacy, safety and store requirements before the first review.',
  },
  'payment-recon': {
    title: 'Payment Reconciliation Agent: AI Proposes, a Person Approves',
    company: 'Personal Project',
    companyType: 'personal',
    role: 'Solo PM and product owner, built with Claude Code',
    timeline: '10 planned build days, Oct 2026',
    platform: 'Python · SQLite · Stripe (test mode) · Claude API',
    tags: ['AI / ML', 'Agents', 'FinTech', 'Evals', 'Human-in-the-loop', 'Personal Project'],
    externalCaseStudy: { label: 'Interactive write-up', url: '/payment-recon-demo/index.html' },
    links: [
      { label: 'Try the demo', url: '/payment-recon-demo/demo/index.html', icon: 'world' },
    ],
    tldr: `A dental practice's patient ledger and its Stripe payments drift apart: partial refunds, double charges, fees, disputes, payouts that land on odd days. I built a rules matcher plus an AI helper that investigates what the rules cannot settle and proposes a fix. A person approves before anything is written. This is a personal project on synthetic patients and Stripe test mode, not production work. I measured it against the rules alone on 50 labeled cases, three runs each, and kept the failures in the story.`,
    metrics: [
      { value: '74% → 100%', label: 'Cases fully resolved, rules alone vs rules plus AI (50 cases, tuned on the same cases)' },
      { value: '0', label: 'Ledger writes without an approval record' },
      { value: '0 of 21', label: 'Runs where the AI followed instructions planted in a payment' },
      { value: '~$0.04', label: 'AI cost per payment it looks at, about 10 seconds' },
    ],
    diagram: 'payment-recon',
    diagramLabel: 'How a payment moves',
    lightbox: true,
    screenshots: [
      { src: '/payment-recon/review-desk-overview.png', alt: 'Review Desk overview: 58 payments came in, 23 needed nothing, 35 need review' },
      { src: '/payment-recon/review-desk-risky-item.png', alt: 'A risky item: refund a duplicate charge, with a second look before anything moves' },
      { src: '/payment-recon/review-desk-planted-text.png', alt: 'An item whose payment text tried to give orders, shown with a warning that it was ignored' },
    ],
    sections: [
      {
        heading: 'The problem (user need)',
        content: `Stripe records what happened. A practice's ledger records what it believes happened. They drift apart through partial refunds, duplicate charges, fees, disputes and late payouts. Rules can match the easy majority. The rest needs someone to look at several records and decide, and that is slow and error-prone.\n\nThe user is a billing specialist at a small practice. **They do not want a robot that edits the books. They want the boring cases cleared and the risky ones put in front of them with the evidence.**`,
      },
      {
        heading: 'How I scoped it',
        content: `I chose autonomy level 2: the AI reads anything and proposes, and only a human approval writes to the ledger. Ledger errors are financial and hard to undo, and trust should be earned with measured accuracy first.\n\nI also decided up front how to judge it: a case is correct only if the ledger fix, the Stripe fix, the target records and the amounts all match the answer key. Scoring is done by code, not by an AI judge. If a payment has two problems, both fixes must be right.`,
      },
      {
        heading: 'Making the test honest',
        content: `The first 20 cases scored 100% with plain rules, which meant the data was too easy to show what an AI adds. I grew the set to 50 harder cases (a parent paying for a child, nicknames, typos, refunds that match no record, two problems in one payment) and froze the rules before running them.\n\n**Rules alone fully resolved 74% of the 50 cases.** I kept that baseline strong on purpose, so any lift would hold up when challenged.`,
      },
      {
        heading: 'What went wrong, and what I did about it',
        content: `The first-built AI reached 89.3%. Almost every miss was one habit: on brand-new test charges with no payout yet, it suggested a late-deposit fix that was not needed. It could not see the practice's expected deposit date or today's date.\n\nOn the same payments after Stripe had paid them out, it made no such mistake. So the cause was missing data and a missing view, not weak reasoning. Two fix rounds took the 50 cases to 100% in three runs. The first fix created a new mistake (it matched the nickname "Bob" to "Robert" instead of asking a person), and the second fixed that.\n\nBoth rounds were written after reading the failures on the same cases, so **the final score is optimistic**.`,
      },
      {
        heading: 'Choosing the model',
        content: `I compared Claude Sonnet 5.5 with Haiku 5.5 on the same cases, three runs each. Haiku scored 97.3% at about a twelfth of the cost, but in 2 of 3 runs it proposed cancelling a Stripe hold that did not need cancelling, the dangerous kind of miss.\n\nI shipped Sonnet only. Routing easy cases to Haiku was tested and saved money, and I documented it as a future option rather than building it: it is simpler, and at a small practice's volume the saving does not matter.`,
      },
      {
        heading: 'Keeping a person in control',
        content: `Every suggestion lands in a review queue, sorted into ready, risky and needs-a-person. Risky means low confidence, any step that moves money in Stripe, or text in the payment that looks like an instruction. Those get a second look before anything is applied, and the person types a name that goes in the log.\n\nThe write gate is the only code that changes the ledger, only for an approved item, and only on a working copy. The audit log is append-only. I built a small screen, the Review Desk, so a person can work the queue, and a static demo of it.`,
      },
      {
        heading: 'What I\'d do differently',
        content: `1. **More data and scenarios.** Under 100 cases is small. More cases would make it more realistic. Time held it back.\n2. **More than one model family.** I only tested Claude models. I would add others such as OpenAI and Gemini. Time and money held that back.\n3. **More steps for the agent, later.** It only suggests today. Letting it make ledger changes too is possible, but with this data size and time I chose suggest-only, and the next step is earned with trust.`,
      },
    ],
    bigWin: 'Designed and measured an AI agent with a human approval step: 74% to 100% fully resolved on 50 labeled cases (tuned on the same cases), 0 unapproved writes, and every miss explained. Personal project on synthetic data, not production work.',
  },
  'darija': {
    title: 'Darija Travel Companion',
    company: 'Personal Project',
    companyType: 'personal',
    role: 'Solo builder, product and prompt design, built end-to-end with Claude Code',
    timeline: '1-day build, Jul 2026 · eval harness added Nov 2026',
    platform: 'Vanilla JS · Vercel Functions · OpenAI gpt-4o-mini',
    tags: ['0-to-1', 'AI / ML', 'Personal Project', 'Evals'],
    tldr: `Google Translate didn't support Darija at all — not a dialect option, not even a rough approximation. And despite Morocco's heavy French and Arabic influence, Darija is still what locals actually speak day to day, not French or formal Arabic. So I built a small two-way translator (English or Hindi, to and from Darija) plus a phrasebook, for a family trip. Text-to-speech, a passphrase gate so a shared link can't run up someone else's OpenAI bill, and — three months later, back from the trip — an eval harness to check the translations were actually right rather than eyeballed.`,
    metrics: [
      { value: '4.83–4.88/5', label: 'Avg translation quality judged across 24 held-out Darija test phrases' },
      { value: '1 day', label: 'Solo build and ship, Jul 2026' },
      { value: '$0', label: 'Hosting cost — static frontend plus one serverless function' },
      { value: '20/hr', label: 'Per-IP rate limit behind the passphrase gate' },
    ],
    diagram: 'darija',
    diagramLabel: 'How a translation moves',
    screenshots: [
      { src: '/darija/translate.jpg', alt: 'Translate screen: "How much does this cost?" translated to "Bshhal hada?" with Arabic script and a Pronounce button' },
      { src: '/darija/phrasebook.jpg', alt: 'Phrasebook screen showing Greetings: Hello, Good morning, How are you, each with English, Darija and Arabic script' },
    ],
    sections: [
      {
        heading: 'The problem',
        content: `Two weeks in Morocco, traveling with family who don't speak Darija or Arabic script. Google Translate doesn't have Darija as a language at all — the closest options are Modern Standard Arabic (MSA), the formal pan-Arab register taught in school and used in news broadcasts, or French, left over from the colonial period and still widely used in business and government. Both are understood in Morocco.\n\nNeither is what you actually hear on the street. **Despite that French and Arabic influence, Darija is still the language locals actually speak** — at home, in the souk, with friends. A visitor who defaults to French or MSA will be understood, but won't sound like they're speaking the way Moroccans speak to each other, and won't understand it coming back the other way: ask a translator to render spoken Darija into English and it has no idea what "bshhal" or "3afak" mean.\n\nI didn't need a general-purpose translator covering a language Google already handles well. I needed **the one Moroccans actually use, plus a passphrase so a shared family link couldn't be abused.**`,
      },
      {
        heading: 'Why a dialect with no translate option is hard',
        content: `With no Darija model to call, the only option was prompting a general LLM (gpt-4o-mini) to produce Darija specifically — and Darija shares a script and plenty of vocabulary with MSA, which is exactly why a model trained mostly on MSA text quietly drifts back to it. "How much does this cost" is **"bshhal"** or **"chhal"** in Darija; MSA uses **"bikam"** or **"kam"**. The question word for "where" is **"fin"** in Darija versus **"ayna"** in MSA. These aren't typos the model gets a little wrong, they're the whole difference between a dialect and the formal register — and without something checking for it, a prompt can pass every obvious smell test while still defaulting to MSA on specific words.`,
      },
      {
        heading: 'Keeping a shared link from costing money',
        content: `The app isn't meant to be publicly discoverable — no sign-up, no accounts, just a link shared with family. That's also the risk: anyone who finds it could call the translate endpoint and run up the OpenAI bill behind it. The fix is layered, not clever: \`robots.txt\` and a \`noindex\` tag keep it out of search engines, a lightweight passphrase (checked server-side, not just in the UI) keeps random visitors out, and the serverless function itself rate-limits per IP and caps input length regardless. None of it is real authentication — it's "don't let a leaked link cost money," which is the actual threat model for a family trip app, not a security product.`,
      },
      {
        heading: 'Proving it, not assuming it',
        content: `The app shipped in a day and worked fine by eye. Three months later, with the trip behind me, I came back and built a small eval harness instead of trusting that impression: 24 hand-written test phrases across greetings, directions, food, and shopping, each tagged with the Darija markers I expected and the MSA markers that would mean the prompt had drifted. Two models (gpt-4o-mini and gpt-4o), an LLM judge scoring correctness, plus a heuristic flag for MSA vocabulary leaking into Darija output.\n\nIt found a real bug: **the "how much" cases were drifting toward MSA phrasing.** That's a one-line prompt fix, but I wouldn't have caught it without a test set built to surface exactly that failure mode, not generic translation quality.`,
      },
      {
        heading: 'Small decisions that mattered',
        content: `**History stays on-device.** Recent translations are saved to \`localStorage\`, not a shared account — each family member's device keeps its own, since the link itself is shared. **TTS, not a gender picker.** Most phones ship exactly one Arabic voice, so an early male/female voice toggle was removed for a single "Pronounce" button that just uses whatever the device has. **The mic chased three separate Safari bugs**, each the same root cause: iOS ties \`SpeechRecognition\` to system dictation, which doesn't reliably start or stop itself the way desktop Chrome does. Fixing it took a short user-facing warning, not a cleverer API call: Darija speech-to-text on a phone just isn't that accurate yet, so the hint says so and nudges toward typing instead.`,
      },
      {
        heading: 'What I\'d do differently',
        content: `Run the eval before the trip, not after — the MSA-drift bug shipped in the version my family actually used. More held-out cases per category would make the 4.83–4.88 score more trustworthy; 24 phrases is enough to catch an obvious regression, not enough to be a confident benchmark. And the per-IP rate limit resets on every cold serverless instance, which is a known, accepted gap for a two-person travel app and would need a real store (Redis, a database) for anything with more than a handful of users.`,
      },
    ],
    bigWin: 'Shipped a travel translator and phrasebook for a real family trip, solo, in a day — then came back months later to replace "it seemed fine" with a measured eval that caught a genuine Darija-vs-MSA regression before the next trip needed it.',
  },
}
