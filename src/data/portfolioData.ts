export type ProjectCategory = 'All' | 'Web & B2B' | 'Product Design' | 'AI & Teaching';

export interface ProjectItem {
  id: string;
  indexNumber: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  year: string;
  role: string;
  clientOrContext: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  imageSrc: string;
  liveUrl?: string;
  isUserAdded?: boolean;
}

export interface CareerPillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FoundationStat {
  index: string;
  label: string;
  detail: string;
}

export const PORTFOLIO_EMAIL = 'a.m.hashem20@gmail.com';
export const HERO_PORTRAIT_SRC = '/assets/aistudio/image_8f686488.png';

export const FOUNDATION_HIGHLIGHTS: FoundationStat[] = [
  {
    index: '01',
    label: '4+ Years Experience',
    detail: 'End-to-end product design across web, SaaS, and B2B platforms',
  },
  {
    index: '02',
    label: 'Math & CS Background',
    detail: 'Analytical problem solving paired with human-centered clarity',
  },
  {
    index: '03',
    label: 'Cross-Industry Craft',
    detail: 'Translating business goals and user needs into shipped products',
  },
  {
    index: '04',
    label: 'AI & Teaching',
    detail: 'Experimenting with emerging tech to build working ideas rapidly',
  },
];

export const CAREER_PILLARS: CareerPillar[] = [
  {
    index: '01',
    title: 'Analytical & Systems Thinking',
    subtitle: 'Mathematics & Computer Science Foundation',
    description:
      'Trained in formal logic, algorithms, and software structure, I break down ambiguous workflows into clean information architectures and predictable interaction models.',
  },
  {
    index: '02',
    title: 'Cross-Industry Product Delivery',
    subtitle: '4+ Years Collaborating With Product & Engineering Teams',
    description:
      'From export-oriented industrial manufacturing to SaaS analytics, I partner closely with stakeholders and developers to align commercial objectives with effortless user flows.',
  },
  {
    index: '03',
    title: 'Teaching & AI Product Building',
    subtitle: 'Prototyping Working Products Beyond Static Mockups',
    description:
      'Outside client work, I mentor aspiring designers, explore emerging interfaces, and build functional AI-assisted tools that take concepts directly from sketch to live software.',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'afaq-event-management',
    indexNumber: '01',
    title: 'AFaq — Event Management',
    category: 'Product Design',
    tags: ['Web App', 'Event Management', 'Product Builder'],
    year: '2026',
    role: 'Product Designer & Builder',
    clientOrContext: 'AFaq Fayoum · Event Operations Platform',
    summary:
      'An end-to-end event management platform built to streamline organizing conferences, community gatherings, attendee registrations, and live event schedules in one unified workspace.',
    challenge:
      'Event organizers relied on disconnected spreadsheets, manual registration forms, and fragmented communication channels to coordinate schedules, speakers, and participant check-ins.',
    approach:
      'Designed and built an intuitive management experience centered on clear event timelines, frictionless attendee registration flows, speaker coordination, and real-time capacity visibility.',
    outcome:
      'Shipped a live working web application at afaq-fayoum-1.ai.studio enabling organizers to launch, manage, and track events from a single structured interface.',
    deliverables: [
      'Product Architecture',
      'UX & UI Design',
      'Registration & Schedule Flows',
      'Working Web Application',
    ],
    imageSrc: '/src/assets/images/project_afaq_events_1797268368948.jpg',
    liveUrl: 'https://afaq-fayoum-1.ai.studio/',
  },
  {
    id: 'insutech-revamping',
    indexNumber: '02',
    title: 'Insutech Website Revamping',
    category: 'Web & B2B',
    tags: ['Website', 'Information architecture', 'B2B'],
    year: '2025',
    role: 'Lead Product Designer',
    clientOrContext: 'Insutech International Manufacturing',
    summary:
      'Complete digital repositioning and information architecture overhaul for an international industrial manufacturer, structured around export readiness and rapid B2B quote inquiries.',
    challenge:
      'International procurement buyers struggled to navigate technical insulation specifications, verify ISO/CE compliance standards, and submit targeted export quote requests from a fragmented legacy site.',
    approach:
      'Restructured the product taxonomy by industry application and material class, elevated certification proof points above the fold, and designed a frictionless multi-step Request a Quote flow tailored to global distributors.',
    outcome:
      'Delivered a unified bilingual B2B storefront and technical download center that clarified product discovery and positioned the brand as an export-ready manufacturing partner.',
    deliverables: [
      'Information Architecture',
      'B2B UX & UI Design',
      'Technical Catalog Structure',
      'Responsive Design System',
    ],
    imageSrc: '/src/assets/images/project_insutech_b2b_1797268002215.jpg',
  },
  {
    id: 'aether-analytical-console',
    indexNumber: '03',
    title: 'Aether Operational Analytics',
    category: 'Product Design',
    tags: ['Product Design', 'Data Visualization', 'SaaS'],
    year: '2025',
    role: 'Senior Product Designer',
    clientOrContext: 'B2B Operations & Telemetry SaaS',
    summary:
      'A high-clarity operational dashboard designed to help engineering and product leads monitor retention trends, service health, and revenue velocity without cognitive overload.',
    challenge:
      'Decision-makers were switching between four separate reporting tools to correlate active user cohorts, latency spikes, and quarterly revenue pacing.',
    approach:
      'Applied quantitative hierarchy and progressive disclosure to unify time-series health charts, revenue breakdowns, and task bottlenecks into a single scannable dark-mode workspace.',
    outcome:
      'Established a reusable chart and metric component specification that reduced daily reporting friction and standardized data legibility across product squads.',
    deliverables: [
      'Workflow Mapping',
      'Data Visualization Spec',
      'Dark-Mode Interface System',
      'Interactive Prototype',
    ],
    imageSrc: '/src/assets/images/project_analytics_saas_1797268003542.jpg',
  },
  {
    id: 'promptcanvas-ai-studio',
    indexNumber: '04',
    title: 'PromptCanvas AI Builder',
    category: 'AI & Teaching',
    tags: ['AI Product', 'Interaction Design', 'Prototyping'],
    year: '2026',
    role: 'Designer & Product Builder',
    clientOrContext: 'Independent AI Product Experiment',
    summary:
      'An experimental AI prototyping workspace that bridges natural-language product briefs and structured, editable UI component layouts across desktop and tablet.',
    challenge:
      'Early AI generation tools often produced opaque single-screen outputs that designers could not inspect, iterate on structurally, or map back to a coherent component library.',
    approach:
      'Combined a prompt-structuring sidebar with an inspectable wireframe canvas and live component library panel, allowing builders to refine hierarchy step by step.',
    outcome:
      'Built a working end-to-end prototype demonstrating how structured design constraints make AI-assisted product exploration faster and more dependable.',
    deliverables: [
      'AI UX Architecture',
      'Component Library Logic',
      'Multi-Device Prototype',
      'Front-End Implementation',
    ],
    imageSrc: '/src/assets/images/project_ai_builder_1797268004478.jpg',
  },
];
