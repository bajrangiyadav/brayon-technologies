import { Industry } from "@/types/industry";

export const industries: Industry[] = [
  {
    id: "retail",
    slug: "retail",
    name: "Retail & E-Commerce",
    shortName: "Retail",
    headline: "Sell Online, Sync Inventory & Automate Orders Without Spreadsheets",
    description:
      "D2C storefronts, B2B wholesale ordering portals, barcode inventory sync, GST invoicing, and automated dispatch dashboards built for growing retail brands.",
    businessSummary:
      "Whether you run a multi-store retail chain, a dry-fruits D2C brand, or a B2B wholesale trade business, BRAYON replaces WhatsApp orders and Excel stock sheets with one reliable system that tracks sales, payments, and inventory in real time.",
    typicalTimeline: "3–6 Weeks",
    startingBudget: "₹35,000+ ($450+)",
    idealFor: [
      "B2B wholesalers & distributors",
      "D2C consumer & festive gifting brands",
      "Multi-branch retail stores",
      "FMCG & specialty food traders",
    ],
    capabilities: [
      "B2B Wholesale Portals with Tiered Bulk Pricing",
      "Fast D2C Storefronts with Weight/Size Variants",
      "Razorpay, Stripe, UPI & Multi-Mode Checkout",
      "Real-Time Inventory Reservation & Low-Stock Alerts",
      "Automated GST Invoicing & Dispatch Packing Slips",
      "Customer Order History & WhatsApp Notifications",
    ],
    painPoints: [
      {
        problem: "Manual WhatsApp & phone orders cause missed items during festive peaks.",
        solution: "Self-service storefront with instant cart, UPI/card payment & barcode packing slips.",
        outcome: "Faster order fulfillment and accurate stock deduction on every sale.",
      },
      {
        problem: "Inventory mismatch between warehouse stock and online catalog.",
        solution: "Single real-time inventory ledger with low-stock threshold alerts.",
        outcome: "Eliminates overselling and manual daily stock reconciliation.",
      },
      {
        problem: "Wholesale buyers wait hours for custom price quotes.",
        solution: "Role-based B2B portal showing automatic tiered bulk pricing per buyer account.",
        outcome: "Higher average order value and faster repeat B2B orders.",
      },
    ],
    recommendedSystems: [
      "E-Commerce Storefront",
      "Inventory & Stock Management",
      "B2B Wholesale Portal",
      "Admin Order & Dispatch Panel",
    ],
    useCases: [
      "Multi-weight D2C online store with pincode delivery checks and festive gift hampers",
      "Role-gated B2B wholesale ordering portal with tiered volume pricing and credit tracking",
      "Unified warehouse stock sync reducing phone and WhatsApp order mix-ups",
    ],
    relevantServiceSlugs: [
      "ecommerce-development",
      "erp-development",
      "ui-ux-design",
      "digital-marketing-seo",
    ],
    faqs: [
      {
        question: "Can you integrate Razorpay, UPI, and GST invoices automatically?",
        answer:
          "Yes. Every payment triggers instant order confirmation, automated tax calculation, and a downloadable GST-compliant PDF invoice.",
      },
      {
        question: "Will I be able to update prices, stock, and offers myself?",
        answer:
          "Yes. You get a simple admin panel where non-technical staff can manage products, pricing tiers, coupons, and dispatches in seconds.",
      },
    ],
    caseStudyIds: ["safegrowtrade", "ashapura-dry-fruits", "kalratri-dry-fruits"],
    hasDirectExperience: true,
    featured: true,
    primarySector: true,
  },
  {
    id: "manufacturing",
    slug: "manufacturing",
    name: "Manufacturing & Distribution",
    shortName: "Manufacturing",
    headline: "Digitize Production, Raw Materials, Vendors & Dispatch in One ERP",
    description:
      "Custom factory ERP modules covering bill of materials (BOM), raw-material tracking, purchase orders, quality checks, vendor ledgers, and GST billing.",
    businessSummary:
      "Growing manufacturers outgrow generic accounting tools quickly. BRAYON builds custom operational software matched to your exact production stages, shift reporting, raw-material wastage tracking, and distributor dispatch cycles.",
    typicalTimeline: "5–9 Weeks",
    startingBudget: "₹1,00,000+ ($1,200+)",
    idealFor: [
      "Small & mid-size factories",
      "Packaging, textile & assembly units",
      "Industrial parts suppliers",
      "Multi-warehouse distributors",
    ],
    capabilities: [
      "Bill of Materials (BOM) & Raw Material Tracking",
      "Production Batch & Job-Order Scheduling",
      "Vendor Purchase Orders & Pending Ledger Management",
      "Finished Goods Stock Across Multiple Warehouses",
      "Quality Inspection Checklists & Dispatch Slips",
      "Role-Based Owner, Manager & Floor Staff Portals",
    ],
    painPoints: [
      {
        problem: "Raw material shortages discovered only after production halts.",
        solution: "Automated reorder triggers linked directly to active production schedules.",
        outcome: "Predictable purchasing and fewer unplanned line stoppages.",
      },
      {
        problem: "Production logs stuck on paper registers across shifts.",
        solution: "Tablet-friendly floor entry screen feeding a live owner dashboard.",
        outcome: "Daily visibility into output, pending orders, and unit cost.",
      },
      {
        problem: "Disconnected billing, vendor dues, and dispatch records.",
        solution: "Unified ERP connecting sales orders, dispatch challans, and GST invoices.",
        outcome: "One source of truth from raw material inward to final payment.",
      },
    ],
    recommendedSystems: [
      "Custom Manufacturing ERP",
      "Inventory & Warehouse Tracker",
      "Vendor & Purchase Order Portal",
      "GST Billing & Ledger System",
    ],
    useCases: [
      "Raw material BOM tracking with reorder alerts tied to active production batches",
      "Dealer and distributor ordering portal with live stock status and GST invoices",
      "Shop-floor shift output logging feeding an owner dashboard across branches",
    ],
    relevantServiceSlugs: [
      "erp-development",
      "custom-software-development",
      "api-development",
      "it-consulting-maintenance",
    ],
    faqs: [
      {
        question: "Do we need to replace Tally or our existing accounting tool immediately?",
        answer:
          "No. We can run alongside your existing accounting tool and provide clean Excel/CSV/Tally-compatible exports until you are ready to consolidate.",
      },
      {
        question: "Can factory floor staff use it easily without technical training?",
        answer:
          "Yes. Floor-entry screens are designed with large buttons, minimal fields, and clear visual cues — and we conduct hands-on team onboarding.",
      },
    ],
    caseStudyIds: ["safegrowtrade", "hr-saas"],
    hasDirectExperience: false,
    featured: true,
    primarySector: true,
  },
  {
    id: "education",
    slug: "education",
    name: "Education & EdTech",
    shortName: "Education",
    headline: "Trusted Institutional Portals, Exam Systems & Instant Verification",
    description:
      "Student lifecycle platforms, multi-center examination administration, online result publishing, admission portals, and tamper-proof certificate verification engines.",
    businessSummary:
      "With verified live production systems powering real institutions (jbce.in and mhvp.org), BRAYON understands peak result-day traffic, multi-branch franchise control, and tamper-proof digital credential verification.",
    typicalTimeline: "3–7 Weeks",
    startingBudget: "₹45,000+ ($550+)",
    idealFor: [
      "Universities & examination boards",
      "ISO-certified training & computer institutes",
      "Multi-branch coaching & franchise networks",
      "Schools, colleges & certification bodies",
    ],
    capabilities: [
      "Instant Roll-Number & Certificate Verification Engine",
      "High-Concurrency Online Examination Result Publishing",
      "Multi-Center & Franchise Branch Management Portals",
      "Online Student Admissions, Fee Tracking & Receipts",
      "Bilingual Institutional Portals (English / Regional)",
      "Dynamic Course Catalog, Notices & Exam Calendars",
    ],
    painPoints: [
      {
        problem: "Manual verification requests take days and risk forged certificates.",
        solution: "Tamper-proof online roll-number verification engine available 24/7.",
        outcome: "Instant digital authentication with zero physical certificate fraud.",
      },
      {
        problem: "Portal crashes during annual result publication traffic surges.",
        solution: "Indexed database queries, optimized caching, and resilient hosting setup.",
        outcome: "Zero-downtime result lookup across hundreds of examination centers.",
      },
      {
        problem: "Dispersed branch centers send inconsistent student records.",
        solution: "Centralized multi-branch portal with role-based center logins.",
        outcome: "Clean, standardized records across every affiliated location.",
      },
    ],
    recommendedSystems: [
      "Student & Center Management Portal",
      "Online Certificate Verification Engine",
      "Examination & Result System",
      "Admission & Fee Tracking Suite",
    ],
    useCases: [
      "Public roll-number certificate verification portal for employers and institutions",
      "Multi-state examination registration and result publishing portal with role-based center logins",
      "Centralized course catalog, online admission inquiries, and branch follow-up CRM",
    ],
    relevantServiceSlugs: [
      "custom-software-development",
      "web-development",
      "crm-development",
      "cloud-devops",
    ],
    faqs: [
      {
        question: "Can employers verify student certificates publicly in real time?",
        answer:
          "Yes. Just like jbce.in, anyone with a valid roll number or certificate ID can verify authenticity instantly without calling your office.",
      },
      {
        question: "Can the portal handle sudden spikes on result declaration day?",
        answer:
          "Yes. We architect indexed query tables, connection pooling, and caching layers specifically tested for peak concurrent result lookups.",
      },
    ],
    caseStudyIds: ["jbce", "mhvp"],
    hasDirectExperience: true,
    featured: true,
    primarySector: true,
  },
  {
    id: "logistics",
    slug: "logistics",
    name: "Logistics & Transportation",
    shortName: "Logistics",
    headline: "Track Dispatches, Vehicles, Bookings & Deliveries in Real Time",
    description:
      "Dispatch dashboards, slot booking, digital job-cards, driver apps, live GPS tracking, proof-of-delivery capture, and automated customer status alerts.",
    businessSummary:
      "Late updates, double-booked bays, and paper delivery slips erode customer trust. BRAYON builds web & mobile dispatch platforms that give dispatchers, drivers, and end-customers total visibility at every milestone.",
    typicalTimeline: "4–8 Weeks",
    startingBudget: "₹75,000+ ($900+)",
    idealFor: [
      "Courier & last-mile delivery companies",
      "Fleet & transport operators",
      "Automotive workshops & service chains",
      "On-demand driver & field dispatch teams",
    ],
    capabilities: [
      "Job/Dispatch Scheduling & Conflict-Free Slot Allocation",
      "Cross-Platform Driver & Field Agent Mobile App",
      "Digital Handover Inspection, Photos & PDF Job-Cards",
      "Live GPS Map Routing & Distance Calculation",
      "Automated OTP Verification & WhatsApp/SMS Alerts",
      "Trip Costing, Fuel Logs & Customer History Tracking",
    ],
    painPoints: [
      {
        problem: "Double-booked service bays or missed delivery slots.",
        solution: "Automated calendar & bay allocation engine preventing overlapping assignments.",
        outcome: "Higher daily throughput with zero scheduling conflicts.",
      },
      {
        problem: "Customers repeatedly calling to ask 'where is my order/vehicle?'.",
        solution: "Live status tracking link with automated WhatsApp/SMS stage updates.",
        outcome: "Dramatically fewer inbound status calls and higher customer trust.",
      },
      {
        problem: "Paper job-cards and delivery notes lost or unreadable.",
        solution: "Mobile digital inspection cards with timestamps, photos, and signatures.",
        outcome: "Complete searchable audit history linked to every order or vehicle.",
      },
    ],
    recommendedSystems: [
      "Dispatch & Fleet Management Panel",
      "Driver Mobile App (iOS & Android)",
      "Customer Booking & Status Portal",
      "Digital Job-Card & Parts Tracker",
    ],
    useCases: [
      "Online car pick-up/drop driver booking form with vehicle tracking and WhatsApp handoff",
      "PAN-India FTL/PTL freight showcase with quick quote request and fleet capability pages",
      "Mobile driver companion for trip status updates, handover photos, and proof of delivery",
    ],
    relevantServiceSlugs: [
      "web-application-development",
      "mobile-app-development",
      "api-development",
      "web-development",
    ],
    faqs: [
      {
        question: "Does the driver app work on low-connectivity mobile networks?",
        answer:
          "Yes. We design lightweight screens with local offline caching so updates sync reliably once connectivity resumes.",
      },
      {
        question: "Can we integrate Google Maps and automated WhatsApp alerts?",
        answer:
          "Yes. We integrate mapping/routing SDKs and webhook-based WhatsApp or SMS notifications for dispatch, arrival, and completion.",
      },
    ],
    caseStudyIds: ["drivezone", "sm-logistics"],
    hasDirectExperience: true,
    featured: true,
    primarySector: true,
  },
  {
    id: "healthcare",
    slug: "healthcare",
    name: "Healthcare & Clinics",
    shortName: "Healthcare",
    headline: "Secure Appointment Booking, Patient Portals & Clinic Operations",
    description:
      "Privacy-first healthcare software for clinics, diagnostic centers, and care networks — online appointments, digital records, billing, and follow-up automation.",
    businessSummary:
      "Patients expect fast digital booking and instant report access, while clinics need strict data privacy and zero missed follow-ups. BRAYON engineers clean, role-secured clinic and diagnostic workflows tailored to your staff.",
    typicalTimeline: "4–8 Weeks",
    startingBudget: "₹75,000+ ($900+)",
    idealFor: [
      "Multi-specialty clinics & polyclinics",
      "Diagnostic labs & pathology centers",
      "Dental, physiotherapy & wellness chains",
      "Telehealth & home-care startups",
    ],
    capabilities: [
      "Online Doctor Appointment & Slot Management",
      "Role-Based Patient Record & Report Vault",
      "Automated WhatsApp/SMS Appointment Reminders",
      "Secure Prescription & Invoice PDF Generation",
      "Audit Trails, Encryption & Privacy-First Patterns",
      "Multi-Clinic Admin Dashboard & Revenue Reports",
    ],
    painPoints: [
      {
        problem: "Front desk overwhelmed by phone bookings and high patient no-shows.",
        solution: "Online self-booking calendar with automated reminder notifications.",
        outcome: "Smoother front-desk operations and fewer missed appointments.",
      },
      {
        problem: "Patients wait in queues to collect diagnostic reports.",
        solution: "Encrypted online report download portal accessible via verified mobile/ID.",
        outcome: "Instant digital report delivery with full access audit logs.",
      },
      {
        problem: "Sensitive patient records stored across unsecured files and chats.",
        solution: "Role-based access control, TLS encryption, and automated offsite backups.",
        outcome: "Stronger privacy governance and clear accountability.",
      },
    ],
    recommendedSystems: [
      "Clinic & Appointment Management System",
      "Diagnostic Report Portal",
      "Patient CRM & Follow-Up Automation",
      "Billing & Inventory Console",
    ],
    useCases: [
      "Mobile-first clinic booking calendar with automated WhatsApp appointment reminders",
      "Verified patient portal for downloading lab and diagnostic PDF reports securely",
      "Multi-clinic admin dashboard consolidating appointments, billing, and follow-up queues",
    ],
    relevantServiceSlugs: [
      "web-application-development",
      "crm-development",
      "cybersecurity-qa",
      "ai-automation",
    ],
    faqs: [
      {
        question: "How do you protect patient data privacy and security?",
        answer:
          "We enforce HTTPS/TLS 1.3 encryption, hashed authentication, strict role-based access control, parameterized queries, audit logging, and encrypted automated backups on your own cloud account.",
      },
      {
        question: "Can patients book appointments from mobile without downloading an app?",
        answer:
          "Yes. Our web booking flows are mobile-first and work seamlessly inside any browser or directly from a WhatsApp link.",
      },
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: true,
    primarySector: true,
  },
  {
    id: "startups",
    slug: "startups",
    name: "Startups & SaaS Founders",
    shortName: "Startups",
    headline: "Launch Your MVP Fast — Built Clean Enough to Scale After Funding",
    description:
      "Rapid SaaS MVP engineering, multi-tenant web platforms, admin consoles, billing subscriptions, and mobile apps delivered in transparent weekly sprints.",
    businessSummary:
      "Founders don't have time for bloated agency retainers or throwaway prototypes. BRAYON partners directly with you to scope a focused MVP, launch quickly to real paying users, and hand over clean, 100%-owned source code ready for your future engineering team.",
    typicalTimeline: "2–5 Weeks",
    startingBudget: "₹50,000+ ($600+)",
    idealFor: [
      "Non-technical founders building an MVP",
      "B2B SaaS & micro-SaaS startups",
      "Seed-stage teams replacing prototypes",
      "Agencies & operators launching internal tools",
    ],
    capabilities: [
      "Rapid Full-Stack SaaS MVP Engineering (Next.js / Node / Laravel)",
      "Multi-Tenant Workspaces & Role-Based Permissions",
      "Subscription Billing, Trials & Razorpay/Stripe Integration",
      "Founder Admin Console & Usage Analytics",
      "Investor-Ready Staging Demos Every Week",
      "100% Clean Git Repository & IP Ownership Transfer",
    ],
    painPoints: [
      {
        problem: "Long agency timelines burn runway before validating real customer demand.",
        solution: "Scoped MVP sprint focusing strictly on core revenue workflows first.",
        outcome: "Faster launch to live paying users with weekly testable demos.",
      },
      {
        problem: "No-code prototypes hit performance or customization walls quickly.",
        solution: "Modular TypeScript / Next.js / SQL architecture built for clean iteration.",
        outcome: "Easy to extend with new features or hand off to an in-house team.",
      },
      {
        problem: "Unclear code ownership creates issues during investor due diligence.",
        solution: "Full Git repo, cloud infra, docs, and IP transfer under your organization.",
        outcome: "Clean technical asset ready for funding and scale.",
      },
    ],
    recommendedSystems: [
      "Multi-Tenant SaaS MVP",
      "HR / Operations B2B Platform",
      "Founder Analytics & Admin Console",
      "Cross-Platform Mobile App",
    ],
    useCases: [
      "Multi-tenant HR and payroll SaaS platform with role-based portals and PDF payslips",
      "Focused B2B or marketplace MVP launched with authentication, billing, and admin tools",
      "Cross-platform mobile app backed by clean REST APIs ready for investor due diligence",
    ],
    relevantServiceSlugs: [
      "web-application-development",
      "custom-software-development",
      "mobile-app-development",
      "ui-ux-design",
    ],
    faqs: [
      {
        question: "Will investors or future engineers be able to work with your code?",
        answer:
          "Yes. We write strict TypeScript, modular APIs, normalized SQL schemas, and clean documentation with full repository handover and zero vendor lock-in.",
      },
      {
        question: "Can we start with Phase 1 MVP and expand in Phase 2?",
        answer:
          "Absolutely. We recommend validating core workflows in Phase 1 before investing in secondary features or advanced AI automation.",
      },
    ],
    caseStudyIds: ["hr-saas", "drivezone"],
    hasDirectExperience: true,
    featured: true,
    primarySector: true,
  },
  // Preserved legacy slugs so existing links never break
  {
    id: "ecommerce-retail",
    slug: "ecommerce-retail",
    name: "E-Commerce & Wholesale Trade",
    description:
      "Digital commerce platforms, wholesale systems, product catalogues, payments, orders and customer checkout experiences.",
    capabilities: [
      "B2B Wholesale Portals & Commodity Trading",
      "D2C Direct Storefronts with Fast Filtering",
      "Razorpay & Multi-Mode Payment Gateways",
      "Real-Time Inventory Reservation & Stock Tracking",
      "Automated Tax Calculation & GST Invoicing",
    ],
    caseStudyIds: ["safegrowtrade", "ashapura-dry-fruits", "kalratri-dry-fruits"],
    hasDirectExperience: true,
    featured: false,
    typicalTimeline: "3–6 Weeks",
    startingBudget: "₹35,000+ ($450+)",
  },
  {
    id: "logistics-mobility",
    slug: "logistics-mobility",
    name: "Logistics & Mobility",
    description:
      "Driver dispatch platforms, fleet management, real-time routing, handover documentation, and automated trip dispatching.",
    capabilities: [
      "On-Demand Driver Dispatch & OTP Verification",
      "Google Maps Geocoding & Distance Matrix",
      "Real-Time WebSocket State Synchronization",
      "Digital Handover Inspection & PDF Generation",
      "Cross-Platform Push Notifications via FCM",
    ],
    caseStudyIds: ["drivezone", "sm-logistics"],
    hasDirectExperience: true,
    featured: false,
    typicalTimeline: "4–8 Weeks",
    startingBudget: "₹75,000+ ($900+)",
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    name: "AI & Workflow Automation",
    description:
      "Voice automation, conversational lead qualification, media transformation pipelines, and event-driven enterprise workflows.",
    capabilities: [
      "Twilio Media Stream Voice Automation",
      "Autonomous Lead Qualification & CRM Ingest",
      "Automated Document Parsing & Metadata Tagging",
      "WhatsApp Business Bot & Support Routing",
      "Secure API Bridge Engineering",
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: false,
    typicalTimeline: "2–5 Weeks",
    startingBudget: "₹45,000+ ($550+)",
  },
  {
    id: "startups-digital",
    slug: "startups-digital",
    name: "Startups & Digital Businesses",
    description:
      "High-speed MVP delivery, scalable serverless architectures, and investor-ready digital products.",
    capabilities: [
      "Rapid Full-Stack MVP Engineering",
      "Multi-Tenant SaaS Architecture",
      "Role-Based Authentication & Permissions",
      "Weekly Staging Environments & Demos",
    ],
    caseStudyIds: ["hr-saas"],
    hasDirectExperience: true,
    featured: false,
    typicalTimeline: "2–5 Weeks",
    startingBudget: "₹50,000+ ($600+)",
  },
  {
    id: "finance",
    slug: "finance",
    name: "Finance & Accounting",
    shortName: "Finance",
    headline: "Secure Client Portals, GST Billing & Automated Reconciliation Workflows",
    description:
      "Secure transaction portals, double-entry ledger modules, GST-compliant invoicing, payment reconciliation, and automated financial reporting.",
    businessSummary:
      "Financial firms, chartered accountants, and lending/billing teams need auditability, role-based access, and zero manual reconciliation errors. BRAYON engineers structured billing engines and secure client portals built around strict validation and immutable logs.",
    typicalTimeline: "5–10 Weeks",
    startingBudget: "₹1,00,000+ ($1,200+)",
    idealFor: [
      "Accounting, tax & advisory firms",
      "B2B wholesalers with credit ledgers",
      "FinTech startups & billing platforms",
      "Multi-entity finance teams",
    ],
    capabilities: [
      "Double-Entry Ledger & Balance Tracking",
      "GST-Compliant Automated PDF Invoicing",
      "Payment Gateway Reconciliation & Webhooks",
      "Encrypted Client Document & Statement Portals",
      "Role-Based Financial Approvals & Audit Trails",
      "Automated Overdue Payment Reminders",
    ],
    painPoints: [
      {
        problem: "Manual GST breakdowns and invoice preparation create filing delays.",
        solution: "Automated HSN/tax computation and instant PDF invoice generation.",
        outcome: "Consistent, repeatable invoicing with fewer manual entry errors.",
      },
      {
        problem: "Payment confirmations scattered across bank screenshots and emails.",
        solution: "Verified payment gateway webhooks updating ledger statuses automatically.",
        outcome: "Clear real-time view of settled, pending, and overdue balances.",
      },
      {
        problem: "Sensitive tax and client records shared over unorganized chat apps.",
        solution: "Role-protected client portal with TLS encryption and access audit logs.",
        outcome: "Centralized record governance and cleaner client communication.",
      },
    ],
    recommendedSystems: [
      "Automated GST Invoicing Suite",
      "Client Accounting & Document Portal",
      "Ledger & Reconciliation Module",
      "Payment Reminder Automation",
    ],
    useCases: [
      "Self-service client portal for downloading invoices, statements, and tax filings",
      "B2B order-to-invoice automation syncing Razorpay/bank payments with customer ledgers",
      "Internal approval workflow for expense claims, vendor payouts, and monthly close checklists",
    ],
    relevantServiceSlugs: [
      "custom-software-development",
      "erp-development",
      "cybersecurity-qa",
      "api-development",
    ],
    faqs: [
      {
        question: "How do you prevent duplicate payment records or webhook errors?",
        answer:
          "We enforce cryptographic webhook signature verification, transactional database writes, and idempotency checks so retried events never double-post invoices or payments.",
      },
      {
        question: "Do you handle certified financial/regulatory compliance audits?",
        answer:
          "We build with strict security hygiene and audit logging in-house. If a formal regulatory or accredited VAPT certification is required, we coordinate with vetted specialist audit partners.",
      },
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: true,
    primarySector: true,
  },
  {
    id: "real-estate",
    slug: "real-estate",
    name: "Real Estate & Property",
    shortName: "Real Estate",
    headline: "Convert Property Inquiries Faster & Manage Listings, Visits & Leases",
    description:
      "Property listing websites, interactive search filters, site-visit scheduling, broker/lead CRMs, and tenant lease management portals.",
    businessSummary:
      "Real estate teams lose deals when portal inquiries go unfollowed or property listings look outdated on mobile. BRAYON builds fast listing experiences connected directly to a structured lead CRM and WhatsApp follow-up workflow.",
    typicalTimeline: "3–6 Weeks",
    startingBudget: "₹45,000+ ($550+)",
    idealFor: [
      "Real estate developers & builders",
      "Property brokers & channel partners",
      "Commercial leasing & coworking operators",
      "Property management firms",
    ],
    capabilities: [
      "Mobile-First Property Catalogs & Search Filters",
      "Map-Based Location & Nearby Amenities Views",
      "Site-Visit Booking & Automated WhatsApp Reminders",
      "Broker & Lead Pipeline CRM Integration",
      "Tenant Onboarding, Lease & Document Portals",
      "Maintenance Request & Rent Status Tracking",
    ],
    painPoints: [
      {
        problem: "Ad-driven property leads sit unanswered across phone logs and spreadsheets.",
        solution: "Instant CRM lead capture with source/UTM tracking and WhatsApp handoff.",
        outcome: "Faster broker follow-ups and clear visibility into campaign ROI.",
      },
      {
        problem: "Slow, cluttered property pages perform poorly on mobile search.",
        solution: "Lightweight Next.js property showcase with SEO metadata and instant filters.",
        outcome: "Better mobile browsing experience and higher inquiry completion.",
      },
      {
        problem: "Lease renewals, rent receipts, and maintenance tickets tracked manually.",
        solution: "Centralized tenant portal with renewal reminders and ticket statuses.",
        outcome: "Organized documentation and fewer missed follow-ups.",
      },
    ],
    recommendedSystems: [
      "Property Listing & Search Portal",
      "Real Estate Lead CRM",
      "Site-Visit Scheduling Flow",
      "Tenant & Lease Management Console",
    ],
    useCases: [
      "Project microsite with floor plans, gallery, location map, and instant site-visit booking",
      "Broker lead CRM tracking inquiries across website, phone, and WhatsApp with follow-up dates",
      "Tenant management portal storing agreements, rent status, and maintenance requests",
    ],
    relevantServiceSlugs: [
      "web-development",
      "crm-development",
      "digital-marketing-seo",
      "ui-ux-design",
    ],
    faqs: [
      {
        question: "Can leads from Google or Meta ads flow directly into our CRM?",
        answer:
          "Yes. We build SEO-ready landing pages with UTM capture so every inquiry records its exact source campaign inside your CRM admin panel.",
      },
      {
        question: "Can our team update sold units, pricing, and photos ourselves?",
        answer:
          "Yes. An easy admin dashboard lets your team add projects, mark units sold/available, and upload brochures or galleries in seconds.",
      },
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: true,
    primarySector: true,
  },
  {
    id: "professional-services",
    slug: "professional-services",
    name: "Professional Services",
    shortName: "Prof. Services",
    headline: "Client Portals, Lead Pipelines & Automated Onboarding for Service Firms",
    description:
      "Authoritative firm websites, client intake portals, engagement tracking, proposal workflows, document vaults, and invoice management.",
    businessSummary:
      "Consultancies, legal practices, CA firms, agencies, and B2B service providers run on trust and responsiveness. BRAYON builds polished corporate websites, client self-service portals, and streamlined lead-to-invoice CRMs tailored to your practice.",
    typicalTimeline: "3–6 Weeks",
    startingBudget: "₹35,000+ ($450+)",
    idealFor: [
      "Management & IT consultancies",
      "Chartered accountants & legal practices",
      "Architecture, engineering & design studios",
      "B2B agencies & advisory firms",
    ],
    capabilities: [
      "Authoritative Corporate Websites & Case Study Hubs",
      "Consultation Booking & Multi-Step Intake Forms",
      "Client Document Vaults & Deliverable Sharing",
      "Lead Pipeline, Follow-Up & Proposal CRM",
      "Automated Billing, GST Invoices & Retainer Tracking",
      "Role-Based Partner, Manager & Client Views",
    ],
    painPoints: [
      {
        problem: "Outdated firm website fails to convey senior credibility to enterprise buyers.",
        solution: "Clean, structured corporate site highlighting expertise, process, and verified work.",
        outcome: "Stronger first impression and higher-trust consultation inquiries.",
      },
      {
        problem: "Client onboarding documents and approvals buried inside long email chains.",
        solution: "Dedicated client portal organizing deliverables, approvals, and invoices in one place.",
        outcome: "Faster onboarding and clearer project status visibility.",
      },
      {
        problem: "Partners lack visibility into active inquiries and pending proposals.",
        solution: "Simple internal CRM with status filters, notes, follow-up alerts, and CSV export.",
        outcome: "Predictable pipeline follow-through without heavyweight SaaS bloat.",
      },
    ],
    recommendedSystems: [
      "Corporate Authority Website",
      "Lead & Proposal CRM",
      "Client Onboarding & Document Portal",
      "Retainer & GST Billing System",
    ],
    useCases: [
      "Consultation booking funnel with preferred date/time slots and instant CRM logging",
      "Role-protected document exchange portal for CA, legal, or advisory client files",
      "Internal pipeline tracker managing referrals, proposals sent, and follow-up reminders",
    ],
    relevantServiceSlugs: [
      "web-development",
      "crm-development",
      "digital-marketing-seo",
      "it-consulting-maintenance",
    ],
    faqs: [
      {
        question: "Can we manage our case studies, articles, and services easily?",
        answer:
          "Yes. We structure your content cleanly and can attach an admin panel or structured CMS workflow whenever your team publishes frequent updates.",
      },
      {
        question: "Can clients book calls directly from our website?",
        answer:
          "Yes. Just like our own website, visitors can pick a date, time slot, and meeting mode while every request logs automatically in your CRM with email/WhatsApp alerts.",
      },
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: true,
    primarySector: true,
  },
  {
    id: "legal-technology",
    slug: "legal-technology",
    name: "Legal Technology",
    description:
      "Contract workflows, digital sign-offs, matter management, and automated document parsing.",
    capabilities: [
      "Document Generation & Watermarking",
      "Versioned Contract Storage & Audit Logs",
      "Role-Protected Matter Records",
      "Client Intake & Form Automation",
    ],
    caseStudyIds: [],
    hasDirectExperience: false,
    featured: false,
    typicalTimeline: "4–8 Weeks",
    startingBudget: "₹75,000+ ($900+)",
  },
];

export function getIndustryBySlug(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}

export function getPrimaryIndustries(): Industry[] {
  return industries.filter((i) => i.primarySector);
}
