/**
 * Single source of truth for every piece of profile copy.
 * Sourced from LinkedIn (2026-12-31). Update this file, never hardcode copy in components.
 */

export const SITE_URL = "https://agoengdenisa.vercel.app";

export const person = {
  name: "Mas Agung Denisa Bekam",
  shortName: "Agoeng Denisa",
  headline: "Head of AI Enablement at HeyRCG!",
  currentRole: "Head of AI Enablement",
  currentCompany: "HeyRCG!",
  concurrentRole: "Co-Founder & Chief Technology Officer",
  concurrentCompany: "Kyron Engineering",
  location: "Bali, Indonesia",
  remoteFor: "Australia · Singapore · Remote",
  email: "agungmethodist78@gmail.com",
  linkedin: "https://www.linkedin.com/in/agung78/",
  github: "https://github.com/Agung78/",
  resume: "https://drive.google.com/file/d/1_RWa2N-laQPTV45hVfhIcBNuyfB0fBHG/view?usp=sharing",
  availability: "Open to Forward Deployed, Solutions and Platform engineering roles",
} as const;

export const summary = [
  "Head of AI Enablement at HeyRCG! in Australia and Co-Founder & CTO at Kyron Engineering. I translate client business problems into architecture, then ship and operate production platforms across Vue, NestJS, Next.js, GCP, BigQuery and Snowflake.",
  "Former Assistant Professor. Teaching taught me to explain the same system to an engineer and to a venue manager.",
] as const;

/** Hero ledger: active commitments in three facts. */
export const nowStrip = [
  { label: "Leading", value: "AI Enablement at HeyRCG! (Australia · Remote, since Nov 2026)" },
  { label: "Building", value: "Kyron Engineering as Co-Founder & CTO (Bali · Hybrid, since Oct 2026)" },
  { label: "Based", value: "Bali, Indonesia · Working across Australia, Singapore & Remote" },
] as const;

/** How an engagement runs. Each step restates work already described in caseStudies / roles. */
export const engagement = [
  {
    step: "Problem",
    title: "Start from the business requirement",
    body: "Translate what the client needs into the best-fit architecture, and sequence delivery against their long-term goals rather than the next ticket.",
  },
  {
    step: "Embedded",
    title: "Work inside the client's constraints",
    body: "Production apps on Vue 3, NestJS, Express and Prisma, alongside the client's security, governance and stakeholder reality.",
  },
  {
    step: "Shipped",
    title: "Own it in production",
    body: "Cloud Run, managed Postgres and CI/CD on GCP, with CVE tracking, dependency audits and automated SAST/DAST in the pipeline.",
  },
  {
    step: "Measured",
    title: "Report in the client's terms",
    body: "Analytics over Snowflake and BigQuery: repeat-visit rates, cross-venue visitation and discovery-source attribution on the dashboards clients read.",
  },
] as const;

export type SystemTier = {
  label: string;
  items: readonly string[];
};

export type SystemArchitecture = {
  id: string;
  name: string;
  role: string;
  summary: string;
  fact: string;
  caseStudySlug: string;
  liveUrl?: string;
  liveLabel?: string;
  tiers: readonly [SystemTier, SystemTier, SystemTier];
};

export const systemArchitectures: readonly SystemArchitecture[] = [
  {
    id: "tmrw-labs",
    name: "TMRW LABS",
    role: "Forward Deployed Engineer · HeyRCG!",
    summary:
      "4-service distributed hospitality platform powering WiFi onboarding and cross-venue customer intelligence.",
    fact: "1,400+ commits since 2025",
    caseStudySlug: "tmrw-labs-wifi-customer-intelligence",
    liveUrl: "https://tmrwlabs.io/",
    liveLabel: "tmrwlabs.io",
    tiers: [
      {
        label: "Edge & sources",
        items: [
          "WiFi captive portal",
          "8 POS, CRM & booking syncs (Moka, SevenRooms, Mailchimp, TikTok Ads +4)",
        ],
      },
      {
        label: "Core services",
        items: [
          "NestJS API",
          "Vue 3 dashboard",
          "Cron scheduler",
          "BullMQ queue consumer",
        ],
      },
      {
        label: "Analytics & hardening",
        items: [
          "Snowflake & BigQuery pipelines",
          "PostHog privacy-safe replay",
          "GCP Cloud Run with SAST / DAST",
        ],
      },
    ],
  },
  {
    id: "customer-zero",
    name: "Customer Zero",
    role: "Forward Deployed Engineer · HeyRCG!",
    summary:
      "Multi-tenant data-connector platform unifying marketing, commerce and finance APIs behind a governed vault.",
    fact: "6 OAuth adapters + MCP surface",
    caseStudySlug: "customer-zero-framework",
    liveUrl: "https://customerzero.ikmj.com.au/",
    liveLabel: "customerzero.ikmj.com.au",
    tiers: [
      {
        label: "OAuth connectors",
        items: ["GA4 & Google Ads", "Meta Ads & Shopify", "Xero & Clockify"],
      },
      {
        label: "Platform core",
        items: [
          "Vue 3 + brand design system",
          "Express + Prisma API",
          "GCP Secret Manager vault",
        ],
      },
      {
        label: "Governance & AI",
        items: [
          "Invitation & audit modules",
          "MCP tool surface",
          "OAuth one-time code + CSP / HSTS",
        ],
      },
    ],
  },
  {
    id: "collaboripe",
    name: "AI Enablement & CollaboRipe",
    role: "Head of AI Enablement · HeyRCG!",
    summary:
      "Internal SOP and agent-skills platform backing end-to-end client delivery across hospitality and engineering.",
    fact: "OIDC + RBAC · 3 client tracks",
    caseStudySlug: "heyrcg-ai-enablement-collaboripe",
    liveUrl: "https://wiki.heyrcg.com/",
    liveLabel: "wiki.heyrcg.com",
    tiers: [
      {
        label: "Internal platform",
        items: [
          "CollaboRipe SOP & skills wiki",
          "OIDC auth & RBAC",
          "Reusable agent skills",
        ],
      },
      {
        label: "Delivery standards",
        items: [
          "Discovery & proposals",
          "Architecture blueprints",
          "E2E QA & security audit baselines",
        ],
      },
      {
        label: "Client accounts",
        items: [
          "8DP Engineering CMMS",
          "Mexicola customer sync",
          "Financial audit",
        ],
      },
    ],
  },
] as const;

export const proofFigures = [
  {
    figure: "1,400+",
    label: "Commits since 2025",
    detail:
      "Across the 4-service TMRW LABS hospitality platform (API, dashboard, cron, BullMQ consumer).",
  },
  {
    figure: "Weeks → Hours",
    label: "Datamart turnaround",
    detail:
      "AIA Singapore PL/SQL stored procedures rewritten to PySpark and SparkSQL on Azure Databricks.",
  },
  {
    figure: "3 cycles",
    label: "Pen-tests remediated",
    detail:
      "EY, Accenture and Black Duck security cycles resolved on the AIA Singapore PayEZ gateway.",
  },
] as const;

export type CaseStudyDomain = "AI & Platforms" | "Data & Cloud" | "Fintech";

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  period: string;
  domain: CaseStudyDomain;
  liveUrl?: string;
  liveLabel?: string;
  problem: string;
  deployed: string;
  outcome: string;
  tech: readonly string[];
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "tmrw-labs-wifi-customer-intelligence",
    client: "TMRW LABS",
    title: "WiFi onboarding and customer intelligence for multi-venue hospitality",
    period: "2026 — Present",
    domain: "AI & Platforms",
    liveUrl: "https://tmrwlabs.io/",
    liveLabel: "tmrwlabs.io",
    problem:
      "Hospitality venues put guests on WiFi but could not see who comes back, who visits more than one venue, or where guests discovered them.",
    deployed:
      "A four-service distributed system: API, dashboard, cron scheduler and queue consumer. Vue 3, NestJS, Express and Prisma, with the captive-portal onboarding flow at the edge.",
    outcome:
      "In production. Client dashboards report repeat-visit rates, cross-venue visitation and discovery-source attribution from Snowflake and BigQuery pipelines.",
    tech: ["Vue 3", "NestJS", "Express", "Prisma", "Snowflake", "BigQuery"],
  },
  {
    slug: "heyrcg-ai-enablement-collaboripe",
    client: "HeyRCG!",
    title: "AI Enablement division and CollaboRipe internal platform",
    period: "Nov 2026 — Present",
    domain: "AI & Platforms",
    liveUrl: "https://wiki.heyrcg.com/",
    liveLabel: "wiki.heyrcg.com",
    problem:
      "HeyRCG! needed a dedicated AI Enablement division with repeatable delivery standards, shared operational playbooks, and end-to-end technical ownership across client accounts.",
    deployed:
      "Built CollaboRipe, the division's internal SOP and skills wiki with OIDC authentication and role-based access control, alongside reusable agent skills, E2E QA scenarios, and security audit baselines. Owned client discovery, proposals, architecture and delivery for 8DP Engineering CMMS, Mexicola customer sync, and financial audit.",
    outcome:
      "Division operating across active client accounts with standardized AI-led delivery practices and an internal knowledge platform in production.",
    tech: ["OIDC", "RBAC", "Agent Skills", "E2E QA", "Security Baselines"],
  },
  {
    slug: "adfc-pns-system",
    client: "Australian Dairy Farmers Corporation",
    title: "PNS System and PNS Estimator",
    period: "2026 — Present",
    domain: "Data & Cloud",
    liveUrl: "https://pns-frontend-prod-13575056249.australia-southeast1.run.app/",
    liveLabel: "PNS Estimator",
    problem:
      "A production system for an Australian industry body needed infrastructure that could scale and stay secure without a platform team behind it.",
    deployed:
      "Architected and scaled the GCP footprint: Cloud Run, managed Postgres and CI/CD, with continuous CVE tracking, dependency auditing and SAST/DAST in the pipeline.",
    outcome:
      "The PNS System runs on infrastructure I designed, with security maintained as a continuous practice instead of a release-gate scramble.",
    tech: ["GCP", "Cloud Run", "Postgres", "CI/CD", "SAST / DAST"],
  },
  {
    slug: "customer-zero-framework",
    client: "Customer Zero",
    title: "Customer Zero Framework & Applied AI | IKMJ",
    period: "2026 — Present",
    domain: "AI & Platforms",
    liveUrl: "https://customerzero.ikmj.com.au/",
    liveLabel: "customerzero.ikmj.com.au",
    problem:
      "Customer Zero needed a management dashboard and a platform to run it on, shaped around how the client actually works.",
    deployed:
      "The Customer Zero management dashboard on Vue 3, NestJS, Express and Prisma, with GCP infrastructure and CI/CD architected and scaled alongside it.",
    outcome:
      "Dashboard and infrastructure in production on the same GCP foundation as the other HeyRCG! systems.",
    tech: ["Vue 3", "NestJS", "Prisma", "GCP", "CI/CD"],
  },
  {
    slug: "aia-payez-nextjs-migration",
    client: "AIA Singapore",
    title: "PayEZ payment gateway: Java to Next.js, then end-to-end ownership",
    period: "2021 — 2026",
    domain: "Fintech",
    liveUrl: "https://payez2.aia.com.sg/",
    liveLabel: "payez2.aia.com.sg",
    problem:
      "AIA's PayEZ gateway ran on Java, slow to change and inconsistent across surfaces, while sitting under repeated penetration testing and compliance scrutiny.",
    deployed:
      "Migrated PayEZ from Java to Next.js with a Storybook component library, then led frontend for PayEZ Elevate and a UI/UX redesign to the Digital Design Standard. Integrated UOB TMRW and OCBC payments and PayEZ inside the AIA+ Singapore app.",
    outcome:
      "Remediated three pen-test cycles (EY, Accenture, Black Duck). UOB TMRW and OCBC rails live. Adobe Analytics and a feedback system wired in.",
    tech: ["Next.js", "Storybook", "Adobe Analytics", "Chainlit"],
  },
  {
    slug: "aia-datamart-azure-databricks",
    client: "AIA Singapore",
    title: "Datamart migration to Azure Databricks",
    period: "2021 — 2022",
    domain: "Data & Cloud",
    problem:
      "PL/SQL stored procedures ground through the Datamart on a cycle measured in weeks.",
    deployed:
      "Rewrote them as SparkSQL and PySpark on Azure Databricks, built the Azure Data Factory pipelines, and converted Autosys jobs to JIL scripts.",
    outcome: "Processing went from weeks to hours.",
    tech: ["Azure Databricks", "PySpark", "SparkSQL", "Azure Data Factory", "Autosys / JIL"],
  },
] as const;

export const stackGroups = [
  {
    title: "Client surfaces",
    items: ["Vue 3", "Next.js", "React", "TypeScript", "Tailwind CSS", "Storybook", "React Native"],
  },
  {
    title: "Services",
    items: ["NestJS", "Express", "Node.js", "Prisma", "Python", "Chainlit"],
  },
  {
    title: "Data pipelines",
    items: ["BigQuery", "Snowflake", "Azure Databricks", "PySpark", "SparkSQL", "Azure Data Factory"],
  },
  {
    title: "Platform and security",
    items: ["Google Cloud Platform", "Cloud Run", "Managed Postgres", "CI/CD", "SAST / DAST", "CVE tracking", "Docker", "Snyk", "Veracode"],
  },
  {
    title: "Applied AI",
    items: ["Claude Code", "OpenAI Codex", "Keras", "TensorFlow", "scikit-learn", "NLTK", "EasyOCR"],
  },
] as const;

export type RoleCategory = "leadership" | "engineering" | "teaching";

export type RoleLink = {
  label: string;
  href: string;
};

export type Role = {
  company: string;
  title: string;
  type: string;
  period: string;
  location: string;
  current: boolean;
  category: RoleCategory;
  links?: readonly RoleLink[];
  points: readonly string[];
};

export const roles: readonly Role[] = [
  {
    company: "HeyRCG!",
    title: "Head of AI Enablement",
    type: "Full-time",
    period: "Nov 2026 — Present",
    location: "Australia · Remote",
    current: true,
    category: "leadership",
    links: [
      { label: "CollaboRipe", href: "https://wiki.heyrcg.com/" },
      { label: "8Degree Projects", href: "https://8dp.co/" },
      { label: "Will Meyrick", href: "https://willmeyrick.com/" },
    ],
    points: [
      "Lead HeyRCG's new AI Enablement division: client ownership, solution design and delivery.",
      "Own client accounts end to end: discovery, proposals, architecture and delivery (8DP Engineering CMMS, Mexicola customer sync, financial audit).",
      "Built Collaboripe, the division's internal AI-enablement platform: SOP and skills wiki with OIDC auth and role-based access.",
      "Define AI-led delivery standards: reusable agent skills, QA end-to-end scenarios and security audit baselines.",
    ],
  },
  {
    company: "HeyRCG!",
    title: "Forward Deployed Engineer",
    type: "Full-time",
    period: "Mar 2026 — Present",
    location: "Australia · Remote",
    current: true,
    category: "engineering",
    links: [
      { label: "TMRW LABS", href: "https://tmrwlabs.io/" },
      { label: "Customer Zero", href: "https://customerzero.ikmj.com.au/" },
      {
        label: "PNS Estimator",
        href: "https://pns-frontend-prod-13575056249.australia-southeast1.run.app/",
      },
    ],
    points: [
      "Platform engineering (TMRW LABS): built and operate a 4-service distributed system (NestJS API, Vue dashboard, cron scheduler, BullMQ queue consumer) powering WiFi captive-portal onboarding and customer intelligence across multi-venue hospitality networks. 1,400+ commits since 2025.",
      "Integrations: shipped POS/CRM/booking syncs for GymMaster, Revasi, Abacus, Moka, Quinos Cloud, SevenRooms, Mailchimp and TikTok Ads, with retries, backoff, webhooks and concurrency locks.",
      "Customer Zero: designed a multi-tenant data-connector platform (Vue 3 + Express + Prisma) with OAuth adapters (GA4, Google Ads, Meta Ads, Shopify, Xero, Clockify), a GCP Secret Manager credential vault, invitation and audit modules, an MCP surface, and a brand design system.",
      "Analytics and observability: built report-readiness and customer-summary pipelines (opt-in rate, cohort retention, POS analytics) and PostHog product analytics with privacy-safe session replay.",
      "Security and hardening: OAuth one-time code exchange, Helmet/HSTS/CSP headers, open-redirect and XSS fixes, secret redaction in logs, and SAST/DAST scanning plus CVE remediation.",
      "Architected and scaled GCP infrastructure (Cloud Run, managed Postgres, CI/CD) for tmrwlabs.io, the Australian Dairy Farmers Corporation PNS System and Customer Zero.",
      "Technical strategy: turn business requirements into best-fit architecture and sequence delivery against long-term goals.",
    ],
  },
  {
    company: "Kyron Engineering",
    title: "Co-Founder & Chief Technology Officer",
    type: "Full-time",
    period: "Oct 2026 — Present",
    location: "Bali, Indonesia · Hybrid",
    current: true,
    category: "leadership",
    links: [{ label: "Kyron Engineering", href: "https://www.kyronengineering.com/contact/" }],
    points: [
      "Co-founder and CTO of Kyron Engineering, an embedded engineering capability partner that builds and operates systems with clients and measures progress toward their independence.",
      "Own technical strategy, systems architecture, reliability engineering, and technical standards.",
      "Review every project proposal and system blueprint for feasibility, maintainability, and security.",
      "Lead delivery engineering, hiring and mentoring, platform IP, and technical risk.",
    ],
  },
  {
    company: "AI WorkLabs",
    title: "Co-Founder & CTO",
    type: "Part-time",
    period: "Jan 2025 — Dec 2026",
    location: "Indonesia · On-site",
    current: false,
    category: "leadership",
    links: [{ label: "AI WorkLabs", href: "https://www.aiworklabs.com/" }],
    points: [
      "Founded and lead engineering for AI agent products that automate team alerts and predict customer churn risk.",
      "Designed the platform architecture end to end, from prototype through production deployment.",
      "Build and mentor the engineering team, setting technical standards and delivery practices.",
      "Translate client business goals into scoped AI solutions aligned with company growth objectives.",
    ],
  },
  {
    company: "PT. Timedoor Indonesia",
    title: "Programming Teacher",
    type: "Freelance",
    period: "Jul 2021 — Dec 2026",
    location: "Bali, Indonesia · Remote",
    current: false,
    category: "teaching",
    links: [{ label: "Timedoor Academy", href: "https://timedooracademy.com/" }],
    points: [
      "Instructed an intermediate-level course on Vanilla JavaScript and Phaser3, focusing on game development techniques.",
      "Instructed pro-level course on Full-stack (Frontend, Backend, Database), focusing on end-to-end app development.",
      "Taught web development using HTML, CSS, and JavaScript, emphasizing front-end design best practices.",
      "Delivered mobile development training with React Native for cross-platform applications.",
      "Taught introductory AI with Python using Keras, NLTK, TensorFlow, scikit-learn, and EasyOCR.",
    ],
  },
  {
    company: "AIA Singapore",
    title: "Full-Stack Engineer (Lead, PayEZ)",
    type: "Full-time",
    period: "Apr 2022 — Feb 2026",
    location: "Singapore · Hybrid",
    current: false,
    category: "engineering",
    links: [{ label: "AIA PayEZ", href: "https://payez2.aia.com.sg/" }],
    points: [
      "Owned the PayEZ payment gateway end to end: requirements analysis, feature delivery, bug fixes and security hardening.",
      "Led frontend development for the PayEZ Elevate project and directed a DDS-compliant UI/UX redesign.",
      "Integrated UOB TMRW and OCBC payment methods, and supported the PayEZ integration into the AIA+ Singapore app.",
      "Remediated findings across 3 penetration-testing cycles (EY, Accenture, Black Duck), improving performance and security.",
      "Built an internal ChatGPT-style AI assistant using Chainlit.",
      "Integrated Adobe Analytics tagging and a customer feedback review system into PayEZ.",
      "Enhanced UI/UX for a healthcare project and built custom customer welcome pages with HumanableCX.",
      "Owned business, internal security and GRC (governance, risk, compliance) alignment for PayEZ.",
    ],
  },
  {
    company: "AIA Singapore",
    title: "Data Engineer",
    type: "Contract",
    period: "May 2021 — Apr 2022",
    location: "Singapore",
    current: false,
    category: "engineering",
    points: [
      "Converted PL/SQL stored procedures to SparkSQL/PySpark on Azure Databricks as part of the Datamart migration, cutting processing cycles from weeks to hours.",
      "Developed data pipelines using Azure Data Factory for efficient data integration.",
      "Migrated the PayEZ payment gateway from Java to Next.js, improving performance and maintainability.",
      "Created and documented components with Storybook for consistent, tested UI.",
      "Extracted and transformed Autosys job definitions into new JIL scripts, streamlining job scheduling.",
    ],
  },
  {
    company: "Yayasan Perguruan Sutomo",
    title: "Computer Teacher",
    type: "Full-time",
    period: "Jul 2018 — Jun 2021",
    location: "Medan, North Sumatra, Indonesia",
    current: false,
    category: "teaching",
    points: [],
  },
  {
    company: "Universitas Mikroskil",
    title: "Assistant Professor",
    type: "Part-time",
    period: "Jul 2018 — May 2021",
    location: "Medan, North Sumatra, Indonesia · On-site",
    current: false,
    category: "teaching",
    points: [],
  },
] as const;

export const education = [
  {
    school: "Hacktiv8 Indonesia",
    credential: "Graduate, Fullstack Javascript",
    period: "Nov 2020 — Mar 2021",
  },
  {
    school: "Universitas Mikroskil",
    credential: "Bachelor's degree, Informatics Engineering",
    period: "Jul 2016 — Jul 2020",
  },
] as const;

export const certifications = [
  {
    name: "Working with Difficult People",
    issuer: "LinkedIn Learning",
    date: "Aug 2024",
    credit: "PMI · 0.75 PDUs",
    url:
      "https://www.linkedin.com/learning/certificates/24bf91222ef5a9dca6add4833d89e08e5d2ddbb0bceac6d1d46ec704738a5c88",
  },
  {
    name: "Leading Projects",
    issuer: "LinkedIn Learning",
    date: "Aug 2024",
    credit: "PMI · 2.25 PDUs",
    url:
      "https://www.linkedin.com/learning/certificates/8e47937f0206f17d37a34b711fff17bca32bf028bad6e114b432f718b310036a",
  },
  {
    name: "Cert Prep: PMI Agile Certified Practitioner (PMI-ACP)®",
    issuer: "LinkedIn Learning",
    date: "Apr 2022",
    credit: "PMI · 1.75 PDUs",
    url:
      "https://www.linkedin.com/learning/certificates/46f0d674eb7b9dc756b79a0911ca2ded5e6c87e240f18a6231d4ae31739f9355",
  },
  {
    name: "Critical Thinking for Better Judgment and Decision-Making",
    issuer: "LinkedIn Learning",
    date: "Aug 2021",
    credit: "PMI · 0.75 PDUs",
    url:
      "https://www.linkedin.com/learning/certificates/b6e7239fc8da954ca449733610441ac9dac24822d3e6e5ed6697a7799ca7a085",
  },
  {
    name: "Artificial Intelligence Foundations: Machine Learning",
    issuer: "LinkedIn Learning",
    date: "Jun 2021",
    credit: "NASBA · 1.80 CPE",
    url:
      "https://www.linkedin.com/learning/certificates/9cfe7d7972bbe269e1bf43804404b30703bfafb18469a508d225380f2b36fbd1",
  },
] as const;

/** Proficiency labels are taken directly from the CV. */
export const languages = [
  { name: "Bahasa Indonesia", level: "Professional working" },
  { name: "English", level: "Working" },
  { name: "Bahasa Jawa", level: "Working" },
  { name: "Hokkien", level: "Working" },
  { name: "Bahasa Bali", level: "Elementary" },
] as const;

export const navItems = [
  { href: "#systems", label: "Systems" },
  { href: "#work", label: "Work" },
  { href: "#how", label: "Method" },
  { href: "#stack", label: "Stack" },
  { href: "#journey", label: "Career" },
  { href: "#contact", label: "Contact" },
] as const;
