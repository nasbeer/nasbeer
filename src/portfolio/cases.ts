// Case-study content for /work/<slug> pages.
// Facts come from each product's public site and Nasbeer's CV. No invented metrics:
// "shipped" lists capabilities that exist. Add real numbers in `numbers` when available.

export interface CaseFeature { t: string; d: string }
export interface CaseStudy {
  slug: string;
  name: string;
  hue: number;
  img: string;
  video?: string;
  url?: string;
  urlLabel?: string;
  kicker: string;
  tagline: string;
  role: string;
  platforms: string[];
  stack: string[];
  problem: string;
  before?: string[];
  after?: string[];
  approach: string[];
  features: CaseFeature[];
  shipped: string[];
  numbers?: [string, string][];
  guide: string; // what the guide character says about it
}

const gen = (f: string) => `${import.meta.env.BASE_URL}images/gen/${f}.webp`;
const vid = (f: string) => `${import.meta.env.BASE_URL}images/gen/cover-${f}.mp4`;

export const CASES: CaseStudy[] = [
  {
    slug: 'promptforger',
    name: 'PromptForger',
    hue: 205,
    img: gen('promptforger'),
    video: vid('promptforger'),
    url: 'https://promptforger.in',
    urlLabel: 'promptforger.in',
    kicker: 'AI SaaS · Web & Mobile',
    tagline: 'One brief. A whole launch.',
    role: 'Product, architecture and full-stack engineering',
    platforms: ['Web app', 'iOS & Android', 'MCP / API'],
    stack: ['React', 'React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Vitest', 'LLM orchestration'],
    problem:
      'Freelancers and small agencies juggle a different tool for strategy, copy, visuals, ads, landing pages and UI code — then copy-paste between them for every client. Each launch means re-explaining the brand and stitching outputs together by hand.',
    before: ['A separate tool for every deliverable', 'Brand colours, fonts and voice re-entered each time', 'Landing pages with no way to capture leads', 'Work scattered across downloads and chats'],
    after: ['One brief runs a crew of AI specialists', 'Reusable brand kits applied to every generation', 'Publish a site with forms wired to a lead inbox', 'Projects, media and versions in one workspace'],
    approach: [
      'Designed a multi-agent pipeline: one client brief fans out to specialist tasks (strategy, copy, visuals, ads, landing page, UI code), each returning a reviewable deliverable.',
      'Built tiered generation engines — from a fast single pass to engines that design a system, build every page, then review and polish it.',
      'Made publishing production-grade: supported HTML and React sites go live with contact forms automatically connected to a shared lead inbox.',
      'Opened the platform to other AI tools through MCP and workspace API keys, with role-based workspaces and credit-based billing that refunds failed jobs.',
    ],
    features: [
      { t: 'Multi-page website builder', d: 'Create and revise full sites from a prompt or a reference URL, with 8 art directions and a motion library (3D tilt cards, parallax, magnetic buttons, scroll reveals).' },
      { t: 'UI screens & code', d: 'Generate editable multi-screen UI concepts and interface code; export SVG or JSON.' },
      { t: 'Product ads & media', d: 'Turn product references into image and video ad concepts, plus narration in Indian languages.' },
      { t: 'Brand kits', d: 'Reuse colours, fonts, voice and selected brand images across every generation.' },
      { t: 'Lead inbox', d: 'Published sites collect enquiries (including WhatsApp numbers) into a shared inbox per workspace.' },
      { t: 'Teams & integrations', d: 'Role-based workspaces, MCP connection for AI assistants, and API keys.' },
    ],
    shipped: ['Web workspace and mobile companion', 'Website publishing with connected forms', 'Credits, plans and refunds for failed jobs', 'MCP server and workspace API keys', 'In-app help assistant'],
    guide: "PromptForger is my AI launch studio — one client brief becomes copy, visuals, ads, a landing page and UI code. Click in to see how the agent pipeline works!",
  },
  {
    slug: 'caploq',
    name: 'Caploq',
    hue: 210,
    img: gen('caploq'),
    video: vid('caploq'),
    url: 'https://www.caploq.com',
    urlLabel: 'caploq.com',
    kicker: 'FinTech SaaS · Private capital',
    tagline: 'Where ambition meets capital.',
    role: 'Product, architecture and full-stack engineering',
    platforms: ['Web app', 'iOS & Android'],
    stack: ['Next.js', 'React', 'React Native', 'TypeScript', 'PostgreSQL', 'Row-level security', 'LLMs', 'E-signatures'],
    problem:
      'Most funding rounds run across a slide tool, a spreadsheet, a file share, an e-signature product and a long email thread. Founders rebuild the same story for every investor, and investors track deals and diligence in scattered places with no single source of truth.',
    before: ['Deck in one tool, numbers in a spreadsheet', 'Data room links shared over email', 'Diligence tracked in ad-hoc checklists', 'Signing and cap table updates done elsewhere'],
    after: ['One workspace from first pitch to signed agreement', 'NDA-gated data room with a full view log', 'Shared diligence checklists with requests and risks', 'Built-in signing, cap table and portfolio tracking'],
    approach: [
      'Designed one workflow for the whole private-capital relationship: prepare, discover, pitch, diligence, agree and manage, with every module sharing the same data and permissions.',
      'Built an AI Pitch Studio that drafts an 18-slide investor deck from approved company data and flags gaps instead of inventing numbers.',
      'Made security structural: tenant isolation with row-level security in the database, short-lived signed file links, and an append-only, hash-chained audit log.',
      'Kept AI checkable: answers grounded in records the user can already access, with verified, company-reported and estimated figures kept apart.',
    ],
    features: [
      { t: 'AI Pitch Studio', d: 'An 18-slide investor deck generated from your profile and recorded financials, with missing inputs flagged.' },
      { t: 'Financial intelligence', d: 'Statements, burn, runway, forecasts and valuation scenarios in one view.' },
      { t: 'Discovery & matching', d: 'Find investors or companies by sector, stage, geography and cheque size, with the reasons for each match.' },
      { t: 'Virtual data room', d: 'NDA-gated, expiring access with a full view log.' },
      { t: 'Document Studio & Caploq Sign', d: 'NDA, LOI, term sheet and SAFE drafts with versions, signed with a locked hash and audit trail.' },
      { t: 'Equity & portfolio', d: 'Cap table with a dilution simulator; holdings, valuation marks, IRR, MOIC, TVPI and DPI for investors.' },
    ],
    shipped: ['Web app plus iOS and Android', 'Company and investor workspaces', 'Deals pipeline with enforced stages', 'Data room, diligence, documents and e-signing', 'AI Copilot grounded in permitted records'],
    guide: 'Caploq is my private-capital workspace: founders and investors go from first pitch to signed agreement in one place, with an AI Pitch Studio and a secure data room.',
  },
  {
    slug: 'swaylo',
    name: 'Swaylo',
    hue: 300,
    img: gen('swaylo'),
    video: vid('swaylo'),
    url: 'https://www.swaylo.in',
    urlLabel: 'swaylo.in',
    kicker: 'HealthTech · AI Companion',
    tagline: "A women's health companion that actually listens.",
    role: 'Product, mobile & web engineering, AI and safety design',
    platforms: ['iOS & Android (Expo)', 'Web'],
    stack: ['React Native', 'Expo', 'React', 'TypeScript', 'Supabase', 'Edge Functions', 'LLM', 'Voice'],
    problem:
      "Women track cycles in one app, pregnancy in another, keep lab reports in a gallery and have no safe, judgement-free place to ask \"is this normal?\" — and when something is genuinely urgent, generic apps don't know the difference.",
    approach: [
      'Built cycle, pregnancy, mood and symptom tracking around phase-aware guidance (energy, nutrition and exercise tips that change through the cycle).',
      'Designed an AI health copilot with selectable personas and voices, grounded in the user\'s own logs and uploaded reports — with clear "AI companion, not a doctor" boundaries.',
      'Encoded clinical red-flag triage (e.g. heavy bleeding, pregnancy warning signs, post-birth infection or clot symptoms) that escalates from "keep tracking" to "seek emergency care now".',
      'Made privacy granular: separate consents for storage, AI processing (never used for training), voice, wearables, clinician links and family sharing.',
    ],
    features: [
      { t: 'Cycle & pregnancy tracking', d: 'Phase-aware insights, fertile-window estimates and irregularity flags (e.g. long cycles, PCOS indicators to discuss with a clinician).' },
      { t: 'AI health copilot', d: 'Chat or talk to a companion persona; it reads your patterns and uploaded reports in plain language.' },
      { t: 'Lab report explainer', d: 'Explains markers like haemoglobin, ferritin, thyroid, vitamin D, B12 and HbA1c, with questions to ask your doctor.' },
      { t: 'Medication checks', d: 'Flags common interactions (e.g. contraception, thyroid tablets and iron timing) and reminders.' },
      { t: 'Mental-health check-ins', d: 'Validated PHQ-9, GAD-7 and EPDS (postnatal) screeners to help decide when to talk to someone.' },
      { t: 'Shield SOS', d: 'One press alerts trusted contacts with your location.' },
    ],
    shipped: ['Tracking, mood and symptoms', 'AI insights and medication reminders', 'Report analysis, voice and doctor-ready reports', 'Up to 4 private profiles with consent-based sharing', 'Apple Health / Health Connect wearables'],
    guide: "Swaylo is a women's health companion — cycle and pregnancy tracking, an AI copilot, and a one-press SOS called Shield. Safety and privacy were the hardest (and most important) parts!",
  },
  {
    slug: 'spotphysio',
    name: 'SpotPhysio',
    hue: 175,
    img: gen('spotphysio'),
    video: vid('spotphysio'),
    url: 'https://spotphysio.com',
    urlLabel: 'spotphysio.com',
    kicker: 'HealthTech · Marketplace',
    tagline: 'Physiotherapy near you, booked in a minute.',
    role: 'Product, full-stack and mobile engineering',
    platforms: ['iOS & Android', 'Web'],
    stack: ['React', 'React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Docker', 'Razorpay', 'Maps'],
    problem:
      'Finding a physio means asking around, calling clinics in working hours and waiting for callbacks. After the visit, exercises live on a paper sheet that disappears in a week, and scans travel to every appointment by hand.',
    before: ['Ask around for a name, then hope they’re nearby', 'Call clinics and wait for a callback', 'Take time off for a ten-minute follow-up', 'Exercises on a paper sheet'],
    after: ['Physios within 25 km on a map, nearest first', 'Clinic, home or video slot booked in a few taps', 'Follow-ups by in-app video', 'Guided exercises with demos and a timer'],
    approach: [
      'Built a two-sided marketplace: patients discover and book; physiotherapists manage clinics, hours, modes of care and patients.',
      'Location search with GPS or a dropped pin, which also works without location permission.',
      'Integrated Razorpay checkout so the app never sees or stores card details, and in-app video so there is no link to send.',
      'Designed honest data: unconfirmed practices are labelled as such instead of showing invented open slots.',
    ],
    features: [
      { t: 'Book in a minute', d: 'Clinic visits, home visits or video consults with secure Razorpay payment.' },
      { t: 'Exercise prescriptions', d: 'Physios build plans from an exercise library (sets, reps, frequency, medicines); patients follow demos with a guided timer.' },
      { t: 'Records in one place', d: 'Appointments, prescriptions and uploaded scans stay together for the next flare-up.' },
      { t: 'Referrals', d: 'Refer a patient to a colleague with a different speciality, notes included.' },
      { t: '9 languages incl. RTL', d: 'English, Malayalam, Hindi, Tamil, Telugu, Marathi, French, Spanish and Arabic (full right-to-left), plus dark mode and larger text.' },
      { t: 'Practice tools', d: 'Multiple clinics, hours, specialities and patient lists for physiotherapists.' },
    ],
    shipped: ['Patient and physiotherapist apps', 'Map search, booking and payments', 'In-app video consults', 'Exercise library and guided sessions', 'Multilingual UI with RTL'],
    guide: "SpotPhysio is a physiotherapy marketplace — find a physio nearby, book clinic, home or video sessions, and follow guided exercise plans. It speaks nine languages, Arabic included!",
  },
  {
    slug: 'khudse',
    name: 'Khudse',
    hue: 330,
    img: gen('khudse'),
    video: vid('khudse'),
    url: 'https://khudse.me',
    urlLabel: 'khudse.me',
    kicker: 'Wellness · AI Mobile App',
    tagline: 'Heal, rebuild confidence, and move forward — one day at a time.',
    role: 'Mobile and backend engineering, AI features',
    platforms: ['iOS & Android'],
    stack: ['React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes'],
    problem:
      'After a breakup or a hard chapter, people need daily, private support to process feelings and rebuild confidence — not a feed, and not a one-off pep talk.',
    approach: [
      'Designed the app around small daily steps, so progress is visible and momentum builds.',
      'Used AI to personalise reflection and encouragement to where the user is in their journey.',
      'Built the backend for privacy and scale with containerised services on Kubernetes, PostgreSQL and Redis.',
    ],
    features: [
      { t: 'Daily growth plan', d: 'Small, achievable steps each day to heal and move forward.' },
      { t: 'AI-guided reflection', d: 'Personalised prompts and encouragement based on the user’s check-ins.' },
      { t: 'Private by design', d: 'Emotional wellness data handled with care and kept private.' },
    ],
    shipped: ['Cross-platform mobile app', 'AI-personalised daily journey', 'Scalable containerised backend'],
    guide: "Khudse (formerly Outdated) is an AI wellness app for healing and self-growth — small daily steps to rebuild confidence after a hard chapter.",
  },
  {
    slug: 'compass',
    name: 'Compass Portal — Core42 AI',
    hue: 260,
    img: gen('compass'),
    video: vid('compass'),
    url: 'https://core42.ai',
    urlLabel: 'core42.ai',
    kicker: 'Enterprise AI SaaS',
    tagline: 'Managing AI models, subscriptions and usage at enterprise scale.',
    role: 'Backend lead (Sr Full Stack Engineer at Core42)',
    platforms: ['Web portal', 'Mobile companion', 'Azure Marketplace'],
    stack: ['Python', 'FastAPI', 'Django', 'Node.js', 'React', 'React Native', 'PostgreSQL', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'Azure'],
    problem:
      'Enterprise customers needed one secure place to access AI models, manage subscriptions bought through Azure, track API usage and handle billing.',
    approach: [
      'Led backend development in Python (FastAPI/Django) and Node.js.',
      'Architected the Azure SaaS Marketplace integration for subscription lifecycle management.',
      'Built a microservices architecture with Docker, Kubernetes and CI/CD pipelines.',
      'Added Prometheus + Grafana monitoring for system health.',
    ],
    features: [
      { t: 'Model & subscription management', d: 'Self-serve access to AI models tied to Azure Marketplace subscriptions.' },
      { t: 'Usage analytics & billing', d: 'API usage tracking with billing views for enterprise accounts.' },
      { t: 'API Playground', d: 'Try models directly — also available in the React Native companion app.' },
      { t: 'Observability', d: 'Prometheus metrics and Grafana dashboards for platform health.' },
    ],
    shipped: ['Compass Portal backend', 'Azure SaaS Marketplace integration', 'React Native companion with API Playground', 'Monitoring stack'],
    numbers: [['Dec 2024', 'Best Performer award at Core42']],
    guide: "Compass is Core42's enterprise AI portal. I led the backend — Azure Marketplace subscriptions, usage analytics and a microservices platform on Kubernetes.",
  },
];

export const CASE_BY_SLUG: Record<string, CaseStudy> = Object.fromEntries(CASES.map((c) => [c.slug, c]));
