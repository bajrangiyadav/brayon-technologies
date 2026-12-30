export type DeliveryModel = "in-house" | "hybrid" | "partner-delivered";

export interface ServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  categoryCode: string; // A-L
  category: string;
  deliveryModel: DeliveryModel;
  deliveryNote: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  headline: string;
  description: string;
  targetAudience: string;
  problemsSolved: string[];
  brayonApproach: string;
  keyCapabilities: string[];
  subServices: string[];
  techStack: { name: string; category: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  relatedCaseStudySlugs: string[];
}

export interface ServiceCategoryGroup {
  code: string; // A-L
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliveryModel: DeliveryModel;
  deliveryLabel: string;
  primarySlug: string;
  subServices: { name: string; slug: string }[];
}

export const SERVICE_CATEGORY_GROUPS: ServiceCategoryGroup[] = [
  {
    code: "A",
    id: "web-development",
    title: "Web & Website Development",
    shortTitle: "Web Development",
    summary:
      "Corporate websites, customer portals, and responsive web applications engineered for speed, accessibility, and lead conversion.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "web-development",
    subServices: [
      { name: "Corporate & Business Websites", slug: "web-development" },
      { name: "Full-Stack Web Applications", slug: "web-application-development" },
      { name: "Customer & Institutional Portals", slug: "web-development" },
      { name: "Next.js, React & Laravel Builds", slug: "web-application-development" },
    ],
  },
  {
    code: "B",
    id: "ecommerce",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    summary:
      "D2C storefronts and B2B wholesale ordering platforms with variants, tiered pricing, payment gateways, and order tracking.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "ecommerce-development",
    subServices: [
      { name: "D2C Online Storefronts", slug: "ecommerce-development" },
      { name: "B2B Wholesale Ordering Portals", slug: "ecommerce-development" },
      { name: "Payment Gateway & UPI Integration", slug: "ecommerce-development" },
      { name: "Inventory Sync & Order Tracking", slug: "ecommerce-development" },
    ],
  },
  {
    code: "C",
    id: "crm-erp",
    title: "CRM & ERP Development",
    shortTitle: "CRM & ERP",
    summary:
      "Proprietary sales pipelines, inventory ledgers, multi-branch operations, GST invoicing, and vendor management with zero per-seat fees.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "crm-development",
    subServices: [
      { name: "Custom Sales CRM & Pipelines", slug: "crm-development" },
      { name: "Enterprise & Multi-Branch ERP", slug: "erp-development" },
      { name: "Inventory & Warehouse Management", slug: "erp-development" },
      { name: "GST Billing & Automated Quotations", slug: "erp-development" },
    ],
  },
  {
    code: "D",
    id: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    summary:
      "Bespoke operational platforms, verification engines, SaaS MVPs, and role-based backoffices built around your exact workflows.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "custom-software-development",
    subServices: [
      { name: "Bespoke Operational Software", slug: "custom-software-development" },
      { name: "Multi-Tenant SaaS & MVP Builds", slug: "web-application-development" },
      { name: "Verification & Examination Portals", slug: "custom-software-development" },
      { name: "Legacy System Modernization", slug: "custom-software-development" },
    ],
  },
  {
    code: "E",
    id: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    summary:
      "Cross-platform iOS and Android apps for customers, delivery drivers, and field teams using React Native and Flutter.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "mobile-app-development",
    subServices: [
      { name: "React Native & Flutter Apps", slug: "mobile-app-development" },
      { name: "Customer Ordering & Loyalty Apps", slug: "mobile-app-development" },
      { name: "Driver & Field Operations Apps", slug: "mobile-app-development" },
      { name: "Play Store & App Store Launch", slug: "mobile-app-development" },
    ],
  },
  {
    code: "F",
    id: "ai-automation",
    title: "AI & Automation",
    shortTitle: "AI & Automation",
    summary:
      "Practical LLM workflows, WhatsApp business assistants, invoice data extraction, and automated CRM inquiry routing.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "ai-automation",
    subServices: [
      { name: "WhatsApp & Support AI Assistants", slug: "ai-automation" },
      { name: "Document & Invoice Extraction", slug: "ai-automation" },
      { name: "Lead Triage & Follow-Up Automation", slug: "ai-automation" },
      { name: "RAG Knowledge Base Systems", slug: "ai-automation" },
    ],
  },
  {
    code: "G",
    id: "cloud-devops",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    summary:
      "Reliable cloud deployment, Linux server hardening, Docker packaging, CI/CD pipelines, automated backups, and monitoring.",
    deliveryModel: "hybrid",
    deliveryLabel: "In-House + Cloud Partners",
    primarySlug: "cloud-devops",
    subServices: [
      { name: "AWS, Vercel & VPS Deployment", slug: "cloud-devops" },
      { name: "Docker & CI/CD Pipelines", slug: "cloud-devops" },
      { name: "Automated Backups & Monitoring", slug: "cloud-devops" },
      { name: "Managed 24×7 Infra (Partner-Led)", slug: "cloud-devops" },
    ],
  },
  {
    code: "H",
    id: "api-integration",
    title: "API & System Integration",
    shortTitle: "API & Integration",
    summary:
      "Secure RESTful and GraphQL APIs, payment/shipping gateways, WhatsApp APIs, webhooks, and third-party software bridges.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Engineering",
    primarySlug: "api-development",
    subServices: [
      { name: "RESTful & GraphQL APIs", slug: "api-development" },
      { name: "Payment, SMS & WhatsApp APIs", slug: "api-development" },
      { name: "Shipping, Maps & Accounting Sync", slug: "api-development" },
      { name: "Webhook & Middleware Engineering", slug: "api-development" },
    ],
  },
  {
    code: "I",
    id: "cybersecurity-qa",
    title: "Cybersecurity & Software Testing",
    shortTitle: "Security & QA",
    summary:
      "Application security hardening, automated QA testing, and performance verification — with certified VAPT via vetted partners.",
    deliveryModel: "hybrid",
    deliveryLabel: "Core QA + Security Partners",
    primarySlug: "cybersecurity-qa",
    subServices: [
      { name: "Functional & Regression QA Testing", slug: "cybersecurity-qa" },
      { name: "OWASP App Security Hardening", slug: "cybersecurity-qa" },
      { name: "Cross-Device & Performance Audits", slug: "cybersecurity-qa" },
      { name: "Certified VAPT & ISO Audits (Partner)", slug: "cybersecurity-qa" },
    ],
  },
  {
    code: "J",
    id: "ui-ux-design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    summary:
      "User research, clickable Figma prototypes, design systems, dashboard UX, and conversion-focused responsive interfaces.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Design",
    primarySlug: "ui-ux-design",
    subServices: [
      { name: "Wireframing & Figma Prototyping", slug: "ui-ux-design" },
      { name: "Design Systems & Component Kits", slug: "ui-ux-design" },
      { name: "Admin Dashboard & SaaS UX", slug: "ui-ux-design" },
      { name: "Conversion & Usability Redesigns", slug: "ui-ux-design" },
    ],
  },
  {
    code: "K",
    id: "digital-marketing-seo",
    title: "Digital Marketing & SEO",
    shortTitle: "SEO & Growth",
    summary:
      "Technical SEO, structured data, and Core Web Vitals delivered in-house; paid ads and social campaigns via specialist partners.",
    deliveryModel: "hybrid",
    deliveryLabel: "Tech SEO + Growth Partners",
    primarySlug: "digital-marketing-seo",
    subServices: [
      { name: "Technical SEO & Schema Markup", slug: "digital-marketing-seo" },
      { name: "Landing Page Conversion Setup", slug: "digital-marketing-seo" },
      { name: "Analytics & Funnel Attribution", slug: "digital-marketing-seo" },
      { name: "Paid Ads & Social Media (Partner)", slug: "digital-marketing-seo" },
    ],
  },
  {
    code: "L",
    id: "it-consulting-maintenance",
    title: "IT Consulting & Maintenance",
    shortTitle: "Consulting & AMC",
    summary:
      "Architecture planning, build-vs-buy advisory, legacy code audits, bug fixes, security patching, and ongoing SLA support.",
    deliveryModel: "in-house",
    deliveryLabel: "In-House Advisory",
    primarySlug: "it-consulting-maintenance",
    subServices: [
      { name: "Technical Discovery & Roadmapping", slug: "it-consulting-maintenance" },
      { name: "Codebase & Database Audits", slug: "it-consulting-maintenance" },
      { name: "Ongoing Maintenance & AMC Plans", slug: "it-consulting-maintenance" },
      { name: "Dedicated Support & Feature Sprints", slug: "it-consulting-maintenance" },
    ],
  },
];

export const servicesData: Record<string, ServiceDetail> = {
  "custom-software-development": {
    slug: "custom-software-development",
    title: "Custom Software Development Services",
    shortTitle: "Custom Software Development",
    categoryCode: "D",
    category: "Custom Software Development",
    deliveryModel: "in-house",
    deliveryNote: "Designed, architected, and built directly by BRAYON Technologies' in-house engineering team.",
    seoTitle: "Custom Software Engineering & Architecture | BRAYON Technologies",
    seoDescription:
      "Detailed scope, capabilities, tech stack, and process for custom business software, verification portals, and multi-role admin platforms built by BRAYON Technologies.",
    keywords: [
      "Custom Software Development Services",
      "Custom Software Development Company",
      "Software Development Company in India",
      "Bespoke Business Software",
      "Enterprise Software Engineering",
    ],
    headline: "Bespoke Software Architectures Built Around Your Actual Business Operations.",
    description:
      "Off-the-shelf software can force growing companies into rigid workflows, recurring per-user fees, and manual spreadsheet workarounds. BRAYON Technologies designs and builds custom software platforms tailored to your exact business processes, approval hierarchies, and multi-user administrative needs.",
    targetAudience:
      "Growing businesses, educational institutions, SMBs eliminating spreadsheet chaos, and founders needing dedicated software engines.",
    problemsSolved: [
      "Fragmented data scattered across multiple spreadsheets and manual registers",
      "Inflexible commercial SaaS subscriptions charging growing per-user fees",
      "Lack of online verification, audit trails, and multi-branch synchronization",
      "Slow or outdated systems vulnerable to data loss and maintenance bottlenecks",
    ],
    brayonApproach:
      "We begin with operational workflow mapping before writing code. Our architectures use normalized relational databases, strict TypeScript interfaces, role-based access control, and full source-code and IP handover to your organization.",
    keyCapabilities: [
      "Bespoke Business Management & Operational Backoffices",
      "Online Data & Document Verification Engines",
      "Multi-Role Permission Architectures (RBAC)",
      "Automated PDF Invoicing, GST & Reporting Engines",
      "Branch & Franchise Administration Portals",
      "Real-Time Operational Dashboards & Audit Logs",
    ],
    subServices: [
      "Bespoke Business Applications",
      "Verification & Examination Portals",
      "Multi-Role Admin Dashboards",
      "Legacy Software Modernization",
      "Data Migration from Excel & Old Systems",
      "Document & PDF Generation Engines",
    ],
    techStack: [
      { name: "Next.js 16", category: "Frontend" },
      { name: "React 19", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Laravel / PHP", category: "Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "PostgreSQL / MySQL", category: "Database" },
      { name: "Redis", category: "Cache" },
      { name: "Docker", category: "DevOps" },
    ],
    process: [
      {
        step: "01",
        title: "Workflow Audit & Scope",
        description: "We document existing operational bottlenecks, data flows, and clear MVP deliverables.",
      },
      {
        step: "02",
        title: "Architecture & Schema",
        description: "Designing normalized database schemas, wireframes, and API contracts for review.",
      },
      {
        step: "03",
        title: "Milestone Build & Demos",
        description: "Iterative sprints with staging previews so you test working software regularly.",
      },
      {
        step: "04",
        title: "Deploy & Hypercare",
        description: "Production deployment, repository transfer, staff onboarding, and post-launch support.",
      },
    ],
    faqs: [
      {
        question: "How long does custom software development take?",
        answer:
          "Focused business portals and MVPs typically take 2 to 5 weeks. Larger enterprise software or multi-role management systems usually require 5 to 10 weeks, delivered in testable milestones.",
      },
      {
        question: "Do we own the source code and database?",
        answer:
          "Yes, 100%. Upon milestone completion and settlement, the private Git repository, database schemas, deployment configuration, and intellectual property are transferred to your organization.",
      },
      {
        question: "Can custom software integrate with our existing tools?",
        answer:
          "Yes. We build RESTful APIs and webhook integrations for payment gateways, WhatsApp notifications, accounting exports, and existing databases.",
      },
      {
        question: "How do you handle post-launch maintenance?",
        answer:
          "Deployments include a 30-day post-launch warranty for bug fixes and stabilization. Ongoing monthly maintenance and feature-sprint plans are also available.",
      },
    ],
    relatedCaseStudySlugs: ["jbce", "mhvp", "safegrowtrade"],
  },

  "web-development": {
    slug: "web-development",
    title: "Web & Website Development Services",
    shortTitle: "Web Development",
    categoryCode: "A",
    category: "Web & Website Development",
    deliveryModel: "in-house",
    deliveryNote: "Built in-house with modern semantic HTML5, Next.js, React, and Tailwind CSS.",
    seoTitle: "Website Development Company in Mumbai | BRAYON Technologies",
    seoDescription:
      "Website development company in Mumbai building fast, mobile-first corporate websites, institutional portals, and SEO-ready Next.js web platforms with lead capture.",
    keywords: [
      "Web Development Company",
      "Web Development Company in India",
      "Business Website Development",
      "Next.js Development Company",
      "Institutional Portal Development",
    ],
    headline: "Fast, Search-Optimized Web Platforms Engineered For Trust & Conversion.",
    description:
      "Your website is often the first place prospective customers evaluate your credibility. BRAYON Technologies builds responsive, accessible corporate websites and customer portals with clean semantic markup, structured SEO metadata, and direct WhatsApp/CRM inquiry funnels.",
    targetAudience:
      "Businesses, educational institutions, B2B suppliers, and service providers needing a dependable digital presence that turns visitors into inquiries.",
    problemsSolved: [
      "Slow-loading websites that cause visitors to leave before reading your offer",
      "Broken mobile layouts and poor usability across smartphones and tablets",
      "Missing technical SEO foundations such as canonical URLs, sitemaps, and schema markup",
      "Fragile plugin-heavy templates that break during routine updates",
    ],
    brayonApproach:
      "We build lightweight component-based websites with Next.js and Tailwind CSS, focusing on responsive mobile layouts, clean structured data, fast asset delivery, and direct lead-capture flows.",
    keyCapabilities: [
      "Custom Corporate & Agency Websites",
      "Technical SEO Foundations (Schema, OpenGraph, Sitemap, Canonicals)",
      "Mobile-First Responsive Layouts & Accessibility",
      "Interactive Project, Course & Product Catalogs",
      "Lead Capture Funnels Integrated with WhatsApp & CRM",
      "Edge CDN Deployment & Performance Optimization",
    ],
    subServices: [
      "Corporate & Brand Websites",
      "Landing Pages & Lead Funnels",
      "Educational & Institutional Portals",
      "Service & Product Catalog Sites",
      "Bilingual & Multi-Language Websites",
      "Website Redesign & Speed Upgrades",
    ],
    techStack: [
      { name: "Next.js", category: "Framework" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "Node.js", category: "Backend" },
      { name: "Vercel Edge", category: "Cloud" },
    ],
    process: [
      { step: "01", title: "Discovery & Sitemap", description: "Information architecture, page hierarchy, and conversion goals." },
      { step: "02", title: "Visual System", description: "Typography, navy/white/blue or brand palette, and responsive component patterns." },
      { step: "03", title: "Engineering & SEO", description: "Semantic HTML5, responsive layouts, forms, metadata, and structured data." },
      { step: "04", title: "QA & Deployment", description: "Cross-device checks, link verification, Lighthouse review, and live launch." },
    ],
    faqs: [
      {
        question: "Why choose custom-coded websites over generic templates?",
        answer:
          "Custom Next.js sites ship only the code needed for your pages, avoid fragile third-party plugin stacks, support deeper technical SEO, and scale cleanly into portals or e-commerce later.",
      },
      {
        question: "Will our website work properly on mobile phones?",
        answer:
          "Yes. Every layout is designed mobile-first and checked across phone, tablet, laptop, and desktop viewports to prevent horizontal overflow and cramped touch targets.",
      },
      {
        question: "How do website inquiries reach us?",
        answer:
          "Forms validate user input, store inquiries inside your CRM/admin database, dispatch email alerts when SMTP is configured, and offer instant pre-filled WhatsApp handoff.",
      },
    ],
    relatedCaseStudySlugs: ["jbce", "mhvp", "sm-logistics"],
  },

  "web-application-development": {
    slug: "web-application-development",
    title: "Web Application Development Services",
    shortTitle: "Web Applications",
    categoryCode: "A",
    category: "Web & Website Development",
    deliveryModel: "in-house",
    deliveryNote: "Full-stack frontend, backend, database, and deployment delivered by BRAYON Technologies.",
    seoTitle: "Web Application Development Company | BRAYON Technologies",
    seoDescription:
      "Custom web application development for SaaS platforms, admin portals, booking engines, and internal business tools using Next.js, React, Laravel, and Node.js.",
    keywords: [
      "Web Application Development Company",
      "Custom Web Application Development",
      "SaaS Product Development",
      "React Web Application",
      "Next.js Web Applications",
    ],
    headline: "Scalable Web Applications Engineered For Multi-User Business Workflows.",
    description:
      "Modern web applications manage dynamic state, authenticated user roles, concurrent requests, and real-world business rules. BRAYON Technologies builds clean, maintainable web apps using Next.js, React, Laravel, Node.js, and relational SQL databases.",
    targetAudience:
      "SaaS founders, growing businesses, logistics operators, and organizations needing reliable customer or internal web portals.",
    problemsSolved: [
      "Slow, monolithic web tools that struggle under concurrent user activity",
      "Cluttered admin interfaces requiring excessive staff training",
      "Missing role-based access controls and audit history",
      "Fragile codebases that are costly to update or hand off to future developers",
    ],
    brayonApproach:
      "We combine server-rendered views with clean client interactivity, indexed relational schemas, parameterized queries, and modular TypeScript/PHP codebases designed for long-term maintainability.",
    keyCapabilities: [
      "Multi-Tenant SaaS Application Engineering",
      "Role-Based Administrative Backoffices & Dashboards",
      "Booking, Tracking & Customer Self-Service Portals",
      "Subscription Billing & Transactional Checkout",
      "Dynamic Search, Filters & Exportable Reports",
      "Validation, Error Handling & Access Control",
    ],
    subServices: [
      "SaaS Product & MVP Engineering",
      "Admin Panels & Internal Tools",
      "Booking & Scheduling Platforms",
      "Customer Self-Service Portals",
      "Document & Workflow Apps",
      "Progressive Web Apps (PWAs)",
    ],
    techStack: [
      { name: "React 19", category: "Frontend" },
      { name: "Next.js 16", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Laravel / Node.js", category: "Backend" },
      { name: "PostgreSQL / MySQL", category: "Database" },
      { name: "Redis", category: "Cache" },
    ],
    process: [
      { step: "01", title: "Product Blueprint", description: "User roles, core journeys, data models, and milestone scope." },
      { step: "02", title: "API & Database Layer", description: "Schema normalization, indexing, auth, and core endpoints." },
      { step: "03", title: "Frontend Build", description: "Reusable UI components, responsive forms, and clear loading/error states." },
      { step: "04", title: "QA & Rollout", description: "Security checks, staging walkthrough, production launch, and handover." },
    ],
    faqs: [
      {
        question: "Can you build a multi-tenant SaaS application?",
        answer:
          "Yes. We design tenant-isolated data schemas, role-based permissions, admin consoles, and Razorpay or Stripe subscription billing.",
      },
      {
        question: "How do you approach application security?",
        answer:
          "We enforce input validation, parameterized queries to prevent SQL injection, secure password hashing, HttpOnly session cookies, rate limiting, and role checks on protected APIs.",
      },
    ],
    relatedCaseStudySlugs: ["safegrowtrade", "hr-saas", "drivezone"],
  },

  "crm-development": {
    slug: "crm-development",
    title: "Custom CRM Development Services",
    shortTitle: "CRM Development",
    categoryCode: "C",
    category: "CRM & ERP Development",
    deliveryModel: "in-house",
    deliveryNote: "Custom CRM architecture, integrations, and onboarding delivered in-house.",
    seoTitle: "Custom CRM Software Development & Pipelines | BRAYON Technologies",
    seoDescription:
      "Custom CRM software development for sales pipelines, automated WhatsApp/website lead capture, follow-up reminders, and PDF quotations with zero per-seat fees.",
    keywords: [
      "CRM Development Company",
      "Custom CRM Development",
      "CRM Software Development India",
      "Sales Pipeline Automation",
      "Lead Management System",
    ],
    headline: "Custom CRM Software Tailored To Your Exact Sales Pipeline.",
    description:
      "Generic CRMs charge recurring per-seat licensing fees while cluttering your team with unused screens. BRAYON Technologies builds focused, proprietary CRM systems structured around your actual lead sources, follow-up cadence, quotation approvals, and reporting needs.",
    targetAudience:
      "B2B service providers, educational institutions, trading companies, distributors, and sales teams managing high-touch inquiries.",
    problemsSolved: [
      "Qualified leads missed due to manual Excel sheets and scattered chat threads",
      "Rising monthly per-user subscription fees across growing sales teams",
      "Manual re-entry of inquiry details from websites and WhatsApp",
      "Limited management visibility into lead status and follow-up dates",
    ],
    brayonApproach:
      "We connect your website forms, WhatsApp workflows, and team follow-up queues inside one clean admin panel — complete with status tracking, note histories, CSV exports, and role-based access.",
    keyCapabilities: [
      "Automated Website & WhatsApp Lead Capture",
      "Custom Deal Stages & Status Pipeline Tracking",
      "Follow-Up Reminders & Chronological Note History",
      "Dynamic PDF Quotation & Proposal Generation",
      "CSV Export & Manager Reporting Views",
      "Role-Based Owner, Manager & Agent Access",
    ],
    subServices: [
      "Sales & Lead Management CRM",
      "Admission & Institution CRM",
      "WhatsApp-Integrated Inquiry CRM",
      "Quotation & Proposal Workflows",
      "Follow-Up & Task Reminder Engines",
      "Spreadsheet-to-CRM Migration",
    ],
    techStack: [
      { name: "Next.js / React", category: "Frontend" },
      { name: "Laravel / PHP", category: "Backend" },
      { name: "Node.js", category: "Backend" },
      { name: "MySQL / PostgreSQL", category: "Database" },
      { name: "WhatsApp Business API", category: "Integration" },
      { name: "Redis", category: "Queue" },
    ],
    process: [
      { step: "01", title: "Sales Flow Mapping", description: "Auditing lead sources, qualification stages, and follow-up ownership." },
      { step: "02", title: "CRM Data Modeling", description: "Designing contacts, organizations, inquiries, notes, and status rules." },
      { step: "03", title: "Build & Integrations", description: "Connecting form APIs, email alerts, WhatsApp links, and CSV exports." },
      { step: "04", title: "Migration & Onboarding", description: "Importing existing spreadsheet records and training your team." },
    ],
    faqs: [
      {
        question: "Why build a custom CRM instead of buying a SaaS tool?",
        answer:
          "If you have a small team with standard needs, a ready-made CRM works well. When recurring per-seat costs grow or you need tight integration with custom billing, operations, or institutional records, a custom CRM gives you full ownership without seat fees.",
      },
      {
        question: "Can we import our existing customer spreadsheets?",
        answer:
          "Yes. We help clean, deduplicate, and import existing CSV/Excel contact lists and inquiry histories into the new database.",
      },
    ],
    relatedCaseStudySlugs: ["drivezone", "mhvp", "safegrowtrade"],
  },

  "erp-development": {
    slug: "erp-development",
    title: "Custom ERP Software Development Services",
    shortTitle: "ERP Development",
    categoryCode: "C",
    category: "CRM & ERP Development",
    deliveryModel: "in-house",
    deliveryNote: "Modular ERP architecture, database design, and rollout delivered in-house.",
    seoTitle: "ERP Software Development & GST Billing | BRAYON Technologies",
    seoDescription:
      "Custom ERP software development for multi-branch warehouse inventory, purchase orders, vendor ledgers, GST-compliant PDF invoicing, and role-based reporting.",
    keywords: [
      "ERP Software Development Company",
      "Custom ERP Development",
      "Inventory Management ERP",
      "GST Billing Software Development",
      "Multi-Branch ERP System",
    ],
    headline: "Unified ERP Systems Connecting Inventory, Vendors, Billing & Operations.",
    description:
      "When operations outgrow disconnected spreadsheets and manual registers, stock discrepancies and billing delays slow growth. BRAYON Technologies builds modular web ERP systems unifying inventory, purchase orders, GST invoicing, HR records, and branch reporting.",
    targetAudience:
      "Wholesale distributors, multi-branch retailers, manufacturing units, and logistics operators needing consolidated visibility.",
    problemsSolved: [
      "Inventory mismatches across warehouses and sales channels",
      "Manual GST invoicing errors and delayed monthly reconciliations",
      "Paper-based purchase orders and unclear vendor dues",
      "No centralized owner view across branches or departments",
    ],
    brayonApproach:
      "We architect modular ERP systems using ACID transactional databases, immutable stock/invoice logs, and straightforward staff screens so floor and office teams adopt the system quickly.",
    keyCapabilities: [
      "Multi-Branch Real-Time Inventory Tracking",
      "Low-Stock Alerts & Purchase Order Workflows",
      "GST-Compliant Invoicing & Automated PDF Billing",
      "Vendor Ledgers & Dispatch Challan Management",
      "Employee, Leave & Payroll Modules",
      "Role-Based Permissions & Audit Trails",
    ],
    subServices: [
      "Custom Manufacturing & Trade ERP",
      "Multi-Warehouse Inventory Systems",
      "Vendor & Purchase Order Portals",
      "GST Billing & Ledger Automation",
      "HR, Attendance & Payroll Modules",
      "Multi-Branch Owner Dashboards",
    ],
    techStack: [
      { name: "Laravel / Node.js", category: "Backend" },
      { name: "PostgreSQL / MySQL", category: "Database" },
      { name: "React / Next.js", category: "Frontend" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "Redis", category: "Queue" },
      { name: "Docker", category: "Infrastructure" },
    ],
    process: [
      { step: "01", title: "Operational Audit", description: "Mapping departments, stock movements, billing rules, and approvals." },
      { step: "02", title: "Transactional Modeling", description: "Designing reliable ACID schemas for stock, orders, and invoices." },
      { step: "03", title: "Modular Build", description: "Delivering Inventory, Billing, and Admin modules in phases." },
      { step: "04", title: "Rollout & Training", description: "Data import, parallel verification, onboarding, and post-launch support." },
    ],
    faqs: [
      {
        question: "Can an ERP connect multiple warehouses or branches?",
        answer:
          "Yes. Our ERP architectures support centralized databases with branch-scoped permissions and inter-branch stock transfers.",
      },
      {
        question: "Can it export data alongside Tally or existing accounting tools?",
        answer:
          "Yes. You can run alongside Tally or other accounting tools using structured CSV/Excel exports while keeping operations centralized.",
      },
    ],
    relatedCaseStudySlugs: ["safegrowtrade", "hr-saas", "ashapura-dry-fruits"],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    title: "E-Commerce Development Services",
    shortTitle: "E-Commerce Development",
    categoryCode: "B",
    category: "E-commerce Development",
    deliveryModel: "in-house",
    deliveryNote: "Storefront design, backend order engine, and payment integrations delivered in-house.",
    seoTitle: "E-Commerce Storefront & B2B Portal Capabilities | BRAYON Technologies",
    seoDescription:
      "Technical capabilities for D2C online stores and B2B wholesale portals: multi-weight variants, tiered bulk pricing, Razorpay/Stripe/UPI checkout, and order admin.",
    keywords: [
      "E-commerce Website Development Company",
      "E-commerce Development Services",
      "B2B Wholesale E-commerce Portal",
      "D2C Online Store Development",
      "Custom E-commerce Platform",
    ],
    headline: "Conversion-Focused E-Commerce Platforms For D2C & B2B Wholesale Trade.",
    description:
      "BRAYON Technologies builds responsive online stores for retail brands and wholesale trade businesses — supporting multi-weight or size variants, tiered bulk pricing, pincode checks, gift combos, online payments, and centralized admin order controls.",
    targetAudience:
      "FMCG & specialty food brands, wholesale distributors, retailers moving online, and businesses outgrowing rigid store templates.",
    problemsSolved: [
      "Manual phone and WhatsApp order taking during seasonal peaks",
      "No separate bulk/wholesale pricing flow alongside retail sales",
      "Clunky mobile product discovery and checkout friction",
      "Disconnected inventory updates and manual payment confirmation",
    ],
    brayonApproach:
      "We build mobile-first storefronts backed by structured relational order engines, integrated payment gateways (Razorpay, Stripe, UPI), and practical admin panels your team can update daily without calling a developer.",
    keyCapabilities: [
      "D2C Storefronts with Multi-Weight & Size Variants",
      "B2B Wholesale Tiered Pricing & Bulk Order Flows",
      "Pincode Delivery Checks & Order Tracking Pages",
      "UPI, Card & NetBanking Gateways (Razorpay / Stripe)",
      "Combos, Gift Hampers & Wishlist Management",
      "Admin Controls for Products, Stock & Dispatch",
    ],
    subServices: [
      "D2C Brand Storefronts",
      "B2B Wholesale Trade Portals",
      "Festive Gifting & Combo Flows",
      "Razorpay / Stripe / UPI Integration",
      "Order & Inventory Management Admin",
      "WhatsApp & Email Order Notifications",
    ],
    techStack: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "Laravel / Node.js", category: "Backend" },
      { name: "MySQL / PostgreSQL", category: "Database" },
      { name: "Razorpay / Stripe", category: "Payment" },
      { name: "Tailwind CSS", category: "Styling" },
    ],
    process: [
      { step: "01", title: "Catalog Architecture", description: "Structuring categories, variants (weight/size), pricing rules, and combos." },
      { step: "02", title: "Storefront & Checkout UX", description: "Designing fast mobile browsing, search, wishlist, and checkout flows." },
      { step: "03", title: "Payments & Admin Panel", description: "Connecting payment webhooks, order statuses, and stock management." },
      { step: "04", title: "Testing & Launch", description: "End-to-end payment/order testing, mobile QA, and live deployment." },
    ],
    faqs: [
      {
        question: "Can we support both retail D2C and bulk B2B inquiries on one store?",
        answer:
          "Yes. As built for Ashapura Dry Fruits and Kalratri Dry Fruits, we can pair retail checkout with dedicated bulk/corporate gifting inquiry routes or tiered B2B pricing.",
      },
      {
        question: "Can non-technical staff update prices and stock?",
        answer:
          "Yes. Every store includes a clean admin dashboard to add products, update prices, manage inventory, and track order statuses.",
      },
    ],
    relatedCaseStudySlugs: ["safegrowtrade", "ashapura-dry-fruits", "kalratri-dry-fruits"],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development Services",
    shortTitle: "Mobile App Development",
    categoryCode: "E",
    category: "Mobile App Development",
    deliveryModel: "in-house",
    deliveryNote: "Cross-platform iOS & Android engineering delivered in-house using React Native and Flutter.",
    seoTitle: "React Native & Flutter Mobile App Engineering | BRAYON Technologies",
    seoDescription:
      "Technical scope for cross-platform iOS and Android apps built with React Native and Flutter: offline sync, FCM push notifications, GPS maps, and store publishing.",
    keywords: [
      "Mobile App Development Company",
      "React Native App Development",
      "Flutter App Development",
      "Cross Platform Mobile App",
      "iOS and Android App Developers India",
    ],
    headline: "Practical Cross-Platform Mobile Apps Built For Customers & Field Teams.",
    description:
      "From customer ordering and booking apps to driver and field-staff companions, BRAYON Technologies builds cross-platform Android and iOS applications on a shared codebase — reducing development and maintenance cost while delivering smooth mobile experiences.",
    targetAudience:
      "Service businesses, logistics operators, retail brands, and startups needing reliable Android and iOS applications.",
    problemsSolved: [
      "Maintaining two separate native codebases doubling cost and feature lag",
      "Field apps failing to handle unstable mobile data connections cleanly",
      "Delayed status updates and missed push notifications for customers",
      "Overly complicated mobile forms slowing down drivers and technicians",
    ],
    brayonApproach:
      "We build unified React Native / Flutter apps paired with clean REST APIs, Firebase Cloud Messaging notifications, offline-friendly request queuing, and guided store publishing.",
    keyCapabilities: [
      "Unified Android & iOS Apps (React Native / Flutter)",
      "Offline-Friendly Caching & Sync Queues",
      "GPS Maps, Routing & Location Workflows",
      "Push Notifications via Firebase Cloud Messaging",
      "Camera Uploads, QR/Barcode Scanning & Checklists",
      "Google Play Store & Apple App Store Submission Support",
    ],
    subServices: [
      "Cross-Platform React Native Apps",
      "Flutter Business & Consumer Apps",
      "Driver & Field Agent Apps",
      "Customer Ordering & Booking Apps",
      "Push Notification & Map Integrations",
      "App Maintenance & Store Publishing",
    ],
    techStack: [
      { name: "React Native", category: "Mobile" },
      { name: "Flutter", category: "Mobile" },
      { name: "TypeScript", category: "Language" },
      { name: "Node.js / Laravel", category: "Backend" },
      { name: "PostgreSQL / SQLite", category: "Database" },
      { name: "Firebase (FCM)", category: "Cloud" },
    ],
    process: [
      { step: "01", title: "Mobile UX Flows", description: "Thumb-friendly screen architecture and navigation prototypes." },
      { step: "02", title: "API & Sync Layer", description: "Connecting authentication, data endpoints, and local caching." },
      { step: "03", title: "App Engineering", description: "Building core screens, notifications, maps, and payments." },
      { step: "04", title: "Store Release", description: "Device testing, signed builds, and Play Store / App Store submission." },
    ],
    faqs: [
      {
        question: "Do you assist with Google Play Store and Apple App Store publishing?",
        answer:
          "Yes. We help prepare release builds, store listings, privacy declarations, and submission checks under your own developer accounts.",
      },
      {
        question: "Can the mobile app connect to our existing web dashboard?",
        answer:
          "Yes. We connect mobile apps directly to your existing or new backend API so orders, bookings, and staff actions stay synced in real time.",
      },
    ],
    relatedCaseStudySlugs: ["drivezone", "safegrowtrade"],
  },

  "ai-automation": {
    slug: "ai-automation",
    title: "AI & Automation Solutions",
    shortTitle: "AI & Automation",
    categoryCode: "F",
    category: "AI & Automation",
    deliveryModel: "in-house",
    deliveryNote: "Applied LLM integrations, webhook workflows, and WhatsApp automation built in-house.",
    seoTitle: "AI & Business Workflow Automation Solutions | BRAYON Technologies",
    seoDescription:
      "Practical AI and workflow automation services: WhatsApp assistants, invoice extraction, lead qualification pipelines, and RAG knowledge systems.",
    keywords: [
      "AI Automation Solutions",
      "Business Process Automation",
      "WhatsApp AI Assistant Development",
      "Document Extraction AI",
      "LLM Integration Services",
    ],
    headline: "Practical AI & Workflow Automation Built Around Real Business Tasks.",
    description:
      "Rather than chasing hype, BRAYON Technologies applies AI where it removes repetitive manual effort: answering common customer inquiries from verified business data, extracting structured fields from invoices and PDFs, and routing leads automatically into your CRM.",
    targetAudience:
      "Growing teams spending hours on repetitive customer chats, manual document entry, lead follow-ups, and multi-step status updates.",
    problemsSolved: [
      "Customer inquiries sitting unanswered on WhatsApp or email outside business hours",
      "Staff re-typing invoice, order, or form details manually into spreadsheets",
      "Slow lead qualification and inconsistent follow-up sequences",
      "Disjointed tools requiring manual copy-paste between platforms",
    ],
    brayonApproach:
      "We combine LLM APIs with strict schema validation, retrieval-augmented generation (RAG) grounded in your verified documents, and deterministic backend rules with clean human handoff whenever confidence is low.",
    keyCapabilities: [
      "WhatsApp Business API Assistants & Inquiry Routing",
      "Structured Invoice, Receipt & PDF Data Extraction",
      "Automated Lead Qualification & CRM Sync",
      "Knowledge-Grounded RAG Chat Assistants",
      "Event-Driven Webhook & Notification Pipelines",
      "Human-in-the-Loop Escalation & Audit Logs",
    ],
    subServices: [
      "AI Assistants & Chatbots (RAG)",
      "WhatsApp & Email Automation",
      "Document & PDF Data Extraction",
      "Lead Qualification Workflows",
      "Automated Reporting Pipelines",
      "Custom LLM API Integrations",
    ],
    techStack: [
      { name: "Node.js / TypeScript", category: "Backend" },
      { name: "Python", category: "AI / Data" },
      { name: "OpenAI / Gemini / Claude APIs", category: "AI Models" },
      { name: "WhatsApp Cloud API", category: "Integration" },
      { name: "PostgreSQL / pgvector", category: "Database" },
      { name: "Redis", category: "Queue" },
    ],
    process: [
      { step: "01", title: "Workflow Audit", description: "Identifying repetitive tasks where automation delivers clear time savings." },
      { step: "02", title: "Guardrails & Data", description: "Structuring approved knowledge sources, JSON schemas, and fallback rules." },
      { step: "03", title: "Integration Build", description: "Connecting model APIs, webhooks, CRM endpoints, and notification triggers." },
      { step: "04", title: "Supervised Rollout", description: "Reviewing outputs alongside your team before enabling automated handling." },
    ],
    faqs: [
      {
        question: "How do you reduce AI hallucinations?",
        answer:
          "We ground responses in verified internal documents (RAG), validate structured outputs against strict schemas, keep transactional rules in deterministic code, and route uncertain requests to a human.",
      },
      {
        question: "Can automation plug into our existing WhatsApp or CRM?",
        answer:
          "Yes. Using official APIs and webhooks, automated flows can read statuses, create lead records, and send notifications inside your current workflow.",
      },
    ],
    relatedCaseStudySlugs: ["jbce", "safegrowtrade"],
  },

  "cloud-devops": {
    slug: "cloud-devops",
    title: "Cloud & DevOps Services",
    shortTitle: "Cloud & DevOps",
    categoryCode: "G",
    category: "Cloud & DevOps",
    deliveryModel: "hybrid",
    deliveryNote:
      "Deployments, Docker, CI/CD, Linux hardening, and backups are handled in-house. Round-the-clock 24×7 enterprise NOC/SOC operations are delivered with vetted cloud infrastructure partners.",
    seoTitle: "Cloud Deployment & DevOps Services | BRAYON Technologies",
    seoDescription:
      "Practical cloud setup, Docker containerization, CI/CD automation, Linux server hardening, automated backups, and monitoring for web and business software.",
    keywords: [
      "Cloud and DevOps Services",
      "AWS Deployment Consulting",
      "Docker CI CD Setup",
      "Linux Server Hardening",
      "Vercel Production Hosting",
    ],
    headline: "Dependable Cloud Infrastructure, Automated Deployments & Recovery Backups.",
    description:
      "Great software needs stable infrastructure behind it. BRAYON Technologies sets up clean hosting environments across AWS, Vercel, and hardened Linux VPS servers with automated CI/CD deployments, SSL/TLS, monitoring, and tested backup routines.",
    targetAudience:
      "Businesses migrating off fragile shared hosting, startups preparing for production launches, and teams standardizing deployment workflows.",
    problemsSolved: [
      "Manual FTP uploads causing broken releases and unexpected downtime",
      "Missing offsite database backups putting business records at risk",
      "Unsecured server configurations and expired SSL certificates",
      "Overprovisioned cloud bills without right-sizing or caching",
    ],
    brayonApproach:
      "We deploy directly inside your own cloud accounts so you maintain full ownership and billing visibility, using reproducible Docker setups, Git-based CI/CD pipelines, and documented runbooks.",
    keyCapabilities: [
      "AWS, Vercel & Hardened Linux VPS Provisioning",
      "Docker Containerization & Environment Parity",
      "GitHub Actions CI/CD Deployment Pipelines",
      "Automated Database Backups & Restore Drills",
      "SSL/TLS, Security Headers & CDN Configuration",
      "Uptime Monitoring & Error Alerting Setup",
    ],
    subServices: [
      "Cloud Setup & Hosting Migration",
      "Docker & CI/CD Pipeline Automation",
      "Linux VPS & NGINX Hardening",
      "Automated Backup & Recovery Setup",
      "Domain, DNS, SSL & CDN Configuration",
      "24×7 Managed NOC Monitoring (Partner-Delivered)",
    ],
    techStack: [
      { name: "AWS (EC2, S3, RDS)", category: "Cloud" },
      { name: "Vercel", category: "Edge Hosting" },
      { name: "Docker", category: "Containers" },
      { name: "GitHub Actions", category: "CI/CD" },
      { name: "Linux (Ubuntu/Debian)", category: "OS" },
      { name: "NGINX / Cloudflare", category: "Networking" },
    ],
    process: [
      { step: "01", title: "Infra Assessment", description: "Reviewing current hosting, traffic patterns, costs, and backup gaps." },
      { step: "02", title: "Environment Blueprint", description: "Planning staging/production separation, SSL, DNS, and backup policies." },
      { step: "03", title: "Setup & Pipeline", description: "Provisioning servers, Dockerfiles, CI/CD checks, and monitoring alerts." },
      { step: "04", title: "Verification & Runbook", description: "Testing rollbacks and backups, then handing over full account access." },
    ],
    faqs: [
      {
        question: "Will our cloud servers stay under our own company account?",
        answer:
          "Yes. All hosting accounts, domains, and cloud keys remain registered directly under your organization with zero lock-in.",
      },
      {
        question: "Do you offer 24×7 enterprise NOC monitoring?",
        answer:
          "Core setup, uptime alerts, and business-hours DevOps support are handled directly in-house. If you need 24×7 staffed NOC operations, we coordinate with vetted infrastructure partners and disclose that clearly in the proposal.",
      },
    ],
    relatedCaseStudySlugs: ["mhvp", "safegrowtrade", "jbce"],
  },

  "api-development": {
    slug: "api-development",
    title: "API & System Integration Services",
    shortTitle: "API & Integration",
    categoryCode: "H",
    category: "API & System Integration",
    deliveryModel: "in-house",
    deliveryNote: "REST/GraphQL API engineering, webhooks, and third-party integrations delivered in-house.",
    seoTitle: "API Development & System Integration Services | BRAYON Technologies",
    seoDescription:
      "Secure RESTful and GraphQL API development, payment gateway integrations, WhatsApp Business APIs, webhooks, and third-party software connectivity.",
    keywords: [
      "API Development Services",
      "System Integration Services",
      "RESTful API Development",
      "Payment Gateway Integration",
      "WhatsApp Business API Integration",
    ],
    headline: "Secure, Well-Documented APIs Connecting Your Software Ecosystem.",
    description:
      "Disconnected software forces staff to re-enter the same data across multiple tools. BRAYON Technologies builds clean RESTful and GraphQL APIs and reliable webhook integrations connecting your web portals, mobile apps, payment gateways, shipping providers, and messaging tools.",
    targetAudience:
      "Businesses connecting internal software with third-party platforms, mobile apps requiring reliable backends, and teams replacing manual data sync.",
    problemsSolved: [
      "Duplicate manual entry across billing, CRM, shipping, and website tools",
      "Unreliable payment webhooks causing missed or duplicate orders",
      "Undocumented backend endpoints blocking internal or partner developers",
      "Insecure APIs missing authentication, validation, or rate limits",
    ],
    brayonApproach:
      "We define explicit request/response schemas up front, verify webhook signatures, enforce idempotency on financial endpoints, and deliver interactive OpenAPI documentation for long-term clarity.",
    keyCapabilities: [
      "RESTful & GraphQL API Architecture",
      "Token & OAuth Authentication (JWT / Sanctum / Sessions)",
      "Payment, SMS & WhatsApp Gateway Integrations",
      "Signed Webhook Processing & Idempotency",
      "Rate Limiting, Caching & Error Handling",
      "OpenAPI / Swagger & Postman Documentation",
    ],
    subServices: [
      "Custom REST & GraphQL APIs",
      "Mobile App Backend APIs",
      "Payment Gateway (Razorpay/Stripe) Setup",
      "WhatsApp, SMS & Email API Bridges",
      "Shipping, Maps & Logistics Integrations",
      "Legacy Database API Wrappers",
    ],
    techStack: [
      { name: "Laravel / PHP", category: "Backend" },
      { name: "Node.js / TypeScript", category: "Backend" },
      { name: "PostgreSQL / MySQL", category: "Database" },
      { name: "Redis", category: "Cache" },
      { name: "REST / OpenAPI", category: "Contracts" },
      { name: "Webhooks / HMAC", category: "Events" },
    ],
    process: [
      { step: "01", title: "Contract Definition", description: "Agreeing on endpoints, auth model, JSON payloads, and error codes." },
      { step: "02", title: "Build & Validation", description: "Implementing endpoints with schema checks, RBAC, and safe retries." },
      { step: "03", title: "Integration Testing", description: "Testing webhooks, failure modes, and downstream tool synchronization." },
      { step: "04", title: "Docs & Monitoring", description: "Handing over Postman/OpenAPI specs and logging visibility." },
    ],
    faqs: [
      {
        question: "Do you provide API documentation for our internal developers?",
        answer:
          "Yes. Every API delivery includes structured endpoint documentation and sample request/response collections.",
      },
      {
        question: "How do you prevent duplicate payment or order webhooks?",
        answer:
          "We verify cryptographic webhook signatures and enforce idempotency keys / transactional status checks so retried events never duplicate orders.",
      },
    ],
    relatedCaseStudySlugs: ["jbce", "mhvp", "safegrowtrade"],
  },

  "cybersecurity-qa": {
    slug: "cybersecurity-qa",
    title: "Cybersecurity & Software Testing Services",
    shortTitle: "Cybersecurity & QA",
    categoryCode: "I",
    category: "Cybersecurity & Software Testing",
    deliveryModel: "hybrid",
    deliveryNote:
      "Manual/functional QA, responsive testing, performance checks, and OWASP code hardening are delivered in-house. Certified third-party VAPT and regulatory compliance audits are executed with accredited security partners.",
    seoTitle: "Cybersecurity Hardening & QA Testing Services | BRAYON Technologies",
    seoDescription:
      "Application security hardening, OWASP best-practice reviews, manual & automated QA testing, and partner-led certified VAPT audits for business software.",
    keywords: [
      "Software Testing Services",
      "QA Testing Agency India",
      "Web Application Security Hardening",
      "OWASP Security Review",
      "VAPT Audit Partner Coordination",
    ],
    headline: "Thorough Testing & Security Hardening Before Your Customers Ever Touch It.",
    description:
      "Defects and security oversights cost far more in production than during development. BRAYON Technologies embeds functional QA, cross-device checks, and OWASP-aligned application hardening into every release — and coordinates certified VAPT audits through specialist security partners when compliance requires formal attestation.",
    targetAudience:
      "Businesses launching customer portals, e-commerce checkouts, institutional systems, or SaaS apps requiring dependable quality and security hygiene.",
    problemsSolved: [
      "Broken forms, mobile layout bugs, and checkout edge cases reaching live users",
      "Missing security headers, exposed admin routes, or unsanitized inputs",
      "Regressions introduced after routine feature updates",
      "Enterprise buyers requesting third-party security audit coordination",
    ],
    brayonApproach:
      "We pair structured test checklists (functional, responsive, validation, auth, and edge cases) with defensive engineering defaults — parameterized queries, strict headers, secure cookies, and rate limiting. When certified penetration testing is needed, we bring in accredited external VAPT partners transparently.",
    keyCapabilities: [
      "End-to-End Functional & Regression QA Testing",
      "Cross-Browser & Multi-Device Mobile Audits",
      "OWASP-Aligned Input, Auth & Header Hardening",
      "API Security, Rate-Limiting & Role-Access Testing",
      "Core Web Vitals & Performance Verification",
      "Partner-Led Certified VAPT & Compliance Audits",
    ],
    subServices: [
      "Functional & User Acceptance Testing",
      "Cross-Device Mobile & Responsive QA",
      "OWASP Web App Hardening",
      "API Validation & Auth Reviews",
      "Pre-Launch Regression & Bug Bash",
      "Certified VAPT / Pentesting (Partner-Delivered)",
    ],
    techStack: [
      { name: "TypeScript / Zod", category: "Validation" },
      { name: "ESLint / Static Checks", category: "Quality" },
      { name: "HTTPS / HSTS / CSP", category: "Security" },
      { name: "Playwright / Postman", category: "Testing" },
      { name: "Lighthouse", category: "Performance" },
      { name: "OWASP Top 10", category: "Standards" },
    ],
    process: [
      { step: "01", title: "Risk & Scope Review", description: "Mapping critical user flows, sensitive data paths, and auth boundaries." },
      { step: "02", title: "Test & Hardening Pass", description: "Executing structured QA scripts and security configuration checks." },
      { step: "03", title: "Issue Remediation", description: "Documenting defects with reproduction steps and verifying fixes." },
      { step: "04", title: "Sign-Off & Partner VAPT", description: "Release sign-off, or coordinating accredited partner VAPT if required." },
    ],
    faqs: [
      {
        question: "Do you issue formal ISO or third-party VAPT certificates yourselves?",
        answer:
          "No — we are transparent about scope. BRAYON handles application hardening, code reviews, and functional QA in-house. When clients need accredited third-party VAPT reports or compliance certificates, we coordinate with vetted specialist audit partners and fix the identified findings.",
      },
      {
        question: "Can you audit an existing website built by another agency?",
        answer:
          "Yes. We review security headers, auth/form endpoints, mobile responsiveness, broken links, and performance bottlenecks, then deliver a prioritized fix report.",
      },
    ],
    relatedCaseStudySlugs: ["mhvp", "jbce", "safegrowtrade"],
  },

  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX & Product Design Services",
    shortTitle: "UI/UX Design",
    categoryCode: "J",
    category: "UI/UX & Product Design",
    deliveryModel: "in-house",
    deliveryNote: "UX architecture, wireframing, UI design, and reusable design systems delivered in-house.",
    seoTitle: "UI/UX Design & Product Strategy | BRAYON Technologies",
    seoDescription:
      "User-centered UI/UX design services. Intuitive web and mobile interfaces, Figma prototypes, design systems, and conversion-focused dashboard UX.",
    keywords: [
      "UI UX Design Company",
      "UI UX Design Services",
      "Product Design Studio India",
      "Figma UI UX Design",
      "Dashboard UX Design",
    ],
    headline: "Clear, Purpose-Built Digital Interfaces Designed For Real Usability.",
    description:
      "Good interface design is not decorative clutter — it helps users find information, complete orders, and manage daily operations confidently. BRAYON Technologies designs crisp, accessible web and mobile interfaces anchored in consistent design systems.",
    targetAudience:
      "Founders validating new products, businesses redesigning dated websites, and operations teams simplifying complex admin tools.",
    problemsSolved: [
      "High drop-off on inquiry, signup, or checkout flows due to confusing layouts",
      "Inconsistent buttons, colors, and typography across screens",
      "Low contrast or tiny touch targets hurting mobile usability",
      "Rebuilding code repeatedly because flows were not validated visually first",
    ],
    brayonApproach:
      "We map critical user tasks first, then craft clean high-contrast layouts with predictable grid systems, reusable component tokens, and clear mobile responsiveness before production engineering begins.",
    keyCapabilities: [
      "Information Architecture & User Flow Mapping",
      "Wireframes & Interactive Figma Prototypes",
      "Reusable Design Systems & Tailwind Token Kits",
      "High-Clarity Admin & SaaS Dashboard UX",
      "Conversion-Focused Landing & Checkout Flows",
      "Accessible Contrast, Typography & Touch Targets",
    ],
    subServices: [
      "Website & Landing Page UI Design",
      "Mobile App UX & Prototyping",
      "SaaS & Admin Dashboard Design",
      "Design Systems & Component Libraries",
      "Usability Audits & Redesigns",
      "Developer-Ready Handover Specs",
    ],
    techStack: [
      { name: "Figma", category: "Design Tool" },
      { name: "Tailwind CSS", category: "Design Tokens" },
      { name: "Component Systems", category: "Architecture" },
      { name: "WCAG Contrast", category: "Accessibility" },
    ],
    process: [
      { step: "01", title: "Task & Audience Audit", description: "Understanding user goals, friction points, and key conversion actions." },
      { step: "02", title: "Wireframes & Structure", description: "Confirming content hierarchy and navigation before visual polish." },
      { step: "03", title: "Visual Design", description: "Typography, palette, spacing rhythm, and interactive component states." },
      { step: "04", title: "Implementation Handover", description: "Design tokens, responsive breakpoints, and engineering review." },
    ],
    faqs: [
      {
        question: "Do we receive ownership of all design files?",
        answer:
          "Yes. All Figma files, reusable components, icons, and brand UI assets created for your project are handed over on completion.",
      },
      {
        question: "Can you refresh our existing software UI without rebuilding the backend?",
        answer:
          "Yes. We regularly modernize frontends and admin dashboards on top of working backend APIs and databases.",
      },
    ],
    relatedCaseStudySlugs: ["kalratri-dry-fruits", "ashapura-dry-fruits", "drivezone"],
  },

  "digital-marketing-seo": {
    slug: "digital-marketing-seo",
    title: "Digital Marketing & SEO Services",
    shortTitle: "Digital Marketing & SEO",
    categoryCode: "K",
    category: "Digital Marketing & SEO",
    deliveryModel: "hybrid",
    deliveryNote:
      "Technical SEO, structured data, sitemap/robots setup, Core Web Vitals, landing pages, and analytics integration are delivered in-house. Ongoing paid ads (Google/Meta), social media management, and off-page PR campaigns are executed with specialist partner teams.",
    seoTitle: "Technical SEO & Digital Growth Services | BRAYON Technologies",
    seoDescription:
      "Technical SEO, JSON-LD structured data, Core Web Vitals, conversion landing pages, and partner-delivered paid marketing campaigns for growing businesses.",
    keywords: [
      "Technical SEO Services India",
      "SEO Friendly Web Development",
      "Conversion Landing Page Design",
      "Structured Data Schema Setup",
      "Digital Marketing Services",
    ],
    headline: "Search-Ready Technical Foundations Built To Turn Traffic Into Inquiries.",
    description:
      "Marketing campaigns underperform when websites load slowly, lack structured metadata, or confuse visitors after the click. BRAYON Technologies handles technical SEO, schema markup, analytics attribution, and conversion-ready landing pages in-house — and coordinates ongoing paid ads or social media execution with vetted growth partners when needed.",
    targetAudience:
      "Businesses investing in organic search visibility, regional lead generation, e-commerce catalogs, or paid campaign landing pages.",
    problemsSolved: [
      "Missing meta titles, descriptions, canonicals, and XML sitemaps hurting indexing",
      "Slow mobile landing pages wasting paid advertising spend",
      "No UTM attribution or tracking connecting website leads to campaign sources",
      "Disconnected website and marketing vendors blaming each other for poor conversions",
    ],
    brayonApproach:
      "We fix the technical foundation first — clean semantic HTML, unique metadata per route, Organization/Service/Breadcrumb/FAQ schema, internal linking, and fast mobile pages — and pair transparently with specialist marketing partners for ongoing ad media buying.",
    keyCapabilities: [
      "On-Page & Technical SEO Implementation",
      "JSON-LD Structured Data (Service, FAQ, Breadcrumb, Article)",
      "XML Sitemaps, Robots.txt & Canonical URL Governance",
      "Core Web Vitals & Mobile Speed Optimization",
      "UTM Attribution & Conversion Analytics Setup",
      "Partner-Led Google Ads, Meta Ads & Social Campaigns",
    ],
    subServices: [
      "Technical SEO & Site Audits",
      "On-Page Metadata & Internal Linking",
      "Schema Markup & Sitemap Setup",
      "Campaign Landing Page Builds",
      "UTM & Lead Funnel Tracking",
      "Paid Ads & Social Media (Partner-Delivered)",
    ],
    techStack: [
      { name: "Next.js Metadata API", category: "SEO" },
      { name: "JSON-LD Schema.org", category: "Structured Data" },
      { name: "Google Search Console", category: "Indexing" },
      { name: "Vercel Analytics / GA4", category: "Measurement" },
      { name: "Lighthouse", category: "Speed" },
    ],
    process: [
      { step: "01", title: "SEO & Funnel Audit", description: "Checking indexing, metadata, speed, mobile UX, and inquiry friction." },
      { step: "02", title: "Technical Implementation", description: "Deploying clean canonicals, schema, sitemap, internal links, and copy structure." },
      { step: "03", title: "Tracking & Landing Pages", description: "Connecting UTM capture, CRM attribution, and clear CTA pathways." },
      { step: "04", title: "Growth Partner Sync", description: "Coordinating optional paid search/social campaigns with vetted partners." },
    ],
    faqs: [
      {
        question: "Which parts of digital marketing do you handle directly vs via partners?",
        answer:
          "BRAYON directly delivers technical SEO, site architecture, schema markup, landing pages, speed optimization, and analytics/UTM tracking. Ongoing paid media buying (Google/Meta Ads), graphic social retainers, and PR outreach are delivered through vetted specialist partners with transparent billing.",
      },
      {
        question: "Do you guarantee #1 Google rankings?",
        answer:
          "No ethical agency guarantees specific search rankings. We guarantee clean technical foundations, valid structured data, fast performance, and content structured around real buyer intent.",
      },
    ],
    relatedCaseStudySlugs: ["sm-logistics", "ashapura-dry-fruits", "jbce"],
  },

  "it-consulting-maintenance": {
    slug: "it-consulting-maintenance",
    title: "IT Consulting & Maintenance Services",
    shortTitle: "IT Consulting & Maintenance",
    categoryCode: "L",
    category: "IT Consulting & Maintenance",
    deliveryModel: "in-house",
    deliveryNote: "Senior advisory, discovery workshops, code audits, and ongoing maintenance led directly by Bajrangi Yadav.",
    seoTitle: "IT Consulting, Discovery & Software Maintenance | BRAYON Technologies",
    seoDescription:
      "Architecture consulting, build-vs-buy advisory, legacy codebase audits, bug fixes, and ongoing website & software maintenance (AMC) plans.",
    keywords: [
      "IT Consulting Services India",
      "Software Architecture Consulting",
      "Website Maintenance AMC",
      "Legacy Software Audit",
      "Technical Discovery Workshop",
    ],
    headline: "Honest Technical Guidance & Dependable Long-Term Software Support.",
    description:
      "Not every business problem requires building software from scratch. BRAYON Technologies provides straightforward IT advisory to help you choose between ready-made tools and custom builds — plus ongoing maintenance, backups, bug fixes, and incremental enhancements for existing platforms.",
    targetAudience:
      "Business owners planning digital investments, organizations inheriting undocumented legacy software, and clients seeking reliable post-launch support.",
    problemsSolved: [
      "Investing in the wrong platform or overbuilt scope without clear requirements",
      "Existing websites or portals going unmaintained after previous developers left",
      "Security patches, PHP/Node upgrades, and broken integrations piling up",
      "Unpredictable costs whenever small edits or new modules are needed",
    ],
    brayonApproach:
      "We start with plain-language technical clarity — reviewing your workflow, existing codebase, hosting setup, and budget to recommend the simplest maintainable path forward.",
    keyCapabilities: [
      "Build-vs-Buy Technology Advisory",
      "Discovery Scoping, Wireframes & Fixed Estimates",
      "Legacy Codebase & Database Audits",
      "Bug Fixing, Upgrades & Dependency Patching",
      "Monthly Maintenance (AMC) & Backup Checks",
      "Ongoing Feature Sprints & Enhancement Support",
    ],
    subServices: [
      "Technical Discovery & Architecture Audits",
      "Build-vs-Buy Software Advisory",
      "Legacy Codebase Takeover & Stabilization",
      "Framework & Runtime Version Upgrades",
      "Monthly Support & Maintenance (AMC)",
      "Incremental Feature Enhancements",
    ],
    techStack: [
      { name: "Next.js / React", category: "Frontend" },
      { name: "Laravel / PHP", category: "Backend" },
      { name: "Node.js / TypeScript", category: "Backend" },
      { name: "MySQL / PostgreSQL", category: "Database" },
      { name: "Git / CI/CD", category: "Delivery" },
      { name: "AWS / Linux / Vercel", category: "Cloud" },
    ],
    process: [
      { step: "01", title: "Review & Diagnosis", description: "Understanding business goals, existing code/tools, and urgent risks." },
      { step: "02", title: "Prioritized Roadmap", description: "Delivering plain-language recommendations separated into quick wins and phases." },
      { step: "03", title: "Execution or Retainer", description: "Fixing priority items or starting a predictable monthly support cadence." },
      { step: "04", title: "Regular Check-Ins", description: "Transparent progress summaries, backup verification, and backlog planning." },
    ],
    faqs: [
      {
        question: "Can you maintain a website or software originally built by someone else?",
        answer:
          "Yes — after a short codebase audit. We check code quality, security risks, dependencies, and hosting access so we can give you an honest maintenance plan before taking over.",
      },
      {
        question: "Do we have to sign a long-term maintenance contract?",
        answer:
          "No. You can work with us on a one-time audit/fix basis, a flexible monthly support retainer, or ad-hoc feature sprints whenever needed.",
      },
    ],
    relatedCaseStudySlugs: ["mhvp", "jbce", "safegrowtrade"],
  },
};

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData[slug];
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(servicesData);
}

export function getDeliveryModelMeta(model: DeliveryModel): {
  label: string;
  className: string;
} {
  if (model === "in-house") {
    return {
      label: "In-House Delivery",
      className: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
    };
  }
  if (model === "partner-delivered") {
    return {
      label: "Partner-Delivered",
      className: "bg-amber-500/10 text-amber-300 border-amber-500/25",
    };
  }
  return {
    label: "Core In-House + Vetted Partners",
    className: "bg-blue-500/10 text-blue-300 border-blue-500/25",
  };
}
