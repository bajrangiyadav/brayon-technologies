import { CaseStudy } from "@/types/caseStudy";

export const caseStudies: CaseStudy[] = [
  {
    id: "PROJECT_01",
    slug: "jbce",
    title: "Jay Balaji Computer Education (JBCE)",
    projectType: "Educational Institute & Student Verification Portal",
    category: "Web Applications",
    industry: "Education & IT Training",
    clientId: "CLIENT_01",
    clientDisplayName: "Jay Balaji Computer Education (ISO 9001:2015 Certified)",
    liveUrl: "https://jbce.in/",
    deploymentStatus: "live-client",
    shortDescription:
      "A centralized educational web platform engineered for student lifecycle management, course administration, franchise branch operations, and tamper-proof online certificate verification.",
    overview:
      "Jay Balaji Computer Education (JBCE) is a premier IT education and certification provider running under government registration with ISO 9001:2015 accreditation. BRAYON Technologies architected and built the public web platform, centralized student enrollment workflows, franchise center management, and real-time online certificate verification engine to ensure zero document forgery.",
    challenge: {
      title: "Manual Student Record Keeping & Physical Certificate Verification Delays",
      description:
        "As JBCE expanded across multiple training centers, managing student admissions, course schedules, and certificate issuance through manual paperwork caused significant operational bottlenecks. Employers and regulatory bodies required an instant, reliable digital mechanism to verify student certificates without physical branch visits.",
      painPoints: [
        "Inability for employers and institutions to verify student completion certificates in real time.",
        "Manual record keeping across dispersed branch centers causing duplicated student entries.",
        "Paper-dependent examination scheduling and delayed notification dispatch for students.",
        "Lack of a centralized digital course catalog with online registration and lead capture.",
      ],
    },
    solution: {
      title: "Secure Verification Database, Role-Based Center Management & Dynamic Course Portal",
      description:
        "BRAYON Technologies engineered a high-availability web platform featuring an instant roll-number verification engine, a centralized student management system, dynamic course curriculum management, and dedicated branch inquiry funnels.",
      highlights: [
        "Architected an instant online certificate & student verification engine with tamper-proof roll-number indexing.",
        "Engineered branch center registration workflows with standardized documentation and approval gates.",
        "Built responsive, mobile-first course catalog showcasing web development, programming, and advanced certification syllabi.",
        "Integrated dynamic student enquiry capture pipelines with automated branch routing.",
        "Delivered lightweight, optimized frontend assets for responsive mobile and desktop browsing.",
      ],
    },
    features: [
      "Online Student Verification Engine",
      "Roll Number & Certificate Search",
      "Dynamic IT Course Directory",
      "Branch & Franchise Enquiry Workflow",
      "Online Student Admission Forms",
      "Examination Calendar & Notices",
      "Administrative Management Scaffolding",
      "SEO & Mobile-First Responsive Layout",
    ],
    contribution: [
      "Portal information architecture and responsive frontend implementation",
      "Roll-number student and certificate lookup database indexing",
      "Course directory, admission form, and branch inquiry workflows",
      "Production deployment and ongoing technical support",
    ],
    technologies: [
      "php",
      "mysql",
      "javascript",
      "html-css",
      "bootstrap",
      "rest-apis",
    ],
    architecture: {
      frontend: ["Responsive HTML5 / CSS3", "Bootstrap Responsive Grid", "Vanilla JavaScript (ES6+)"],
      backend: ["PHP Server Runtime", "Structured Query Handlers", "Input Sanitization & CSRF Security"],
      database: ["MySQL Relational Store", "Indexed Roll Number Records", "Student & Course Schema"],
      cloud: ["Apache Web Server", "Linux Host Environment", "SSL/TLS Security"],
      integrations: ["Tawk.to Live Messaging", "Google Tag Manager", "Google Analytics 4"],
    },
    heroImage: "/projects/jbce.png",
    thumbnailImage: "/projects/jbce.png",
    gallery: [
      {
        src: "/projects/jbce.png",
        caption: "JBCE Student & Certificate Verification Portal (jbce.in)",
        alt: "Jay Balaji Computer Education live website screenshot",
      },
    ],
    results: [
      "Live in production at jbce.in supporting online student verification lookups",
      "Online roll-number verification reduces manual certificate checking",
      "Responsive layout accessible across mobile and desktop devices",
      "Centralized course catalog and branch inquiry workflows",
    ],
    featured: true,
    published: true,
    seo: {
      title: "Jay Balaji Computer Education (JBCE) Case Study | BRAYON Technologies",
      description:
        "How BRAYON Technologies engineered the educational portal and instant certificate verification platform for Jay Balaji Computer Education (https://jbce.in/).",
      keywords: [
        "Jay Balaji Computer Education",
        "jbce.in case study",
        "student certificate verification system",
        "educational web portal engineering",
        "BRAYON Technologies portfolio",
      ],
    },
  },
  {
    id: "PROJECT_02",
    slug: "mhvp",
    title: "Mumbai Hindi Vidyapeeth (MHVP)",
    projectType: "Academic Portal & Examination Management System",
    category: "Enterprise",
    industry: "Higher Education & Examination Systems",
    clientId: "CLIENT_02",
    clientDisplayName: "Mumbai Hindi Vidyapeeth (मुंबई हिन्दी विद्यापीठ)",
    liveUrl: "https://mhvp.org/",
    deploymentStatus: "live-client",
    shortDescription:
      "A high-concurrency multi-center academic examination platform powering student registrations, examination center administration, and instant online student result publishing.",
    overview:
      "Mumbai Hindi Vidyapeeth (MHVP) is a historic academic institution administering recognized Hindi examinations including Uttama, Bhasharatna, Sahitya Sudhakar, Sahitya Ratnakar, and Shiksha Acharya across multi-state centers. BRAYON Technologies engineered and supports their digital academic portal, center registration network, and high-concurrency online student examination result publishing infrastructure.",
    challenge: {
      title: "Multi-Center Examination Coordination & Peak Result Traffic Surges",
      description:
        "With hundreds of affiliated examination centers across Maharashtra and other states, managing paper-based student enrollments and distributing exam results manually created weeks of operational delay. During annual result announcement days, thousands of students accessed the portal concurrently, requiring bulletproof backend query efficiency.",
      painPoints: [
        "Extreme server traffic spikes when thousands of candidates check results simultaneously.",
        "Manual, error-prone tabulation and distribution of examination marks across multi-state centers.",
        "Coordinating affiliated examination center accreditations, enrollments, and syllabus distribution.",
        "Strict requirement for role separation between central Vidyapeeth admins, center coordinators, and students.",
      ],
    },
    solution: {
      title: "High-Throughput Result Query Engine & Distributed Center Administration Portal",
      description:
        "We engineered an enterprise academic portal featuring dedicated center login areas, automated candidate enrollment pipelines, an online result lookup engine, and comprehensive academic rulebook (Upanityam) and examination calendar distribution.",
      highlights: [
        "Architected an indexed student result lookup system designed for reliable performance during result publishing.",
        "Engineered multi-level administrative control panels separating central committee governance from center-level operations.",
        "Delivered online student inquiry, center affiliation application, and hall-ticket roll distribution workflows.",
        "Built responsive Hindi/English bilingual typography and institutional layout honoring Vidyapeeth heritage.",
        "Configured database connection pooling and structured hosting for examination season reliability.",
      ],
    },
    features: [
      "Student Online Examination Result Engine",
      "Affiliated Center Registration & Directory",
      "Central Admin & Center Login Portals",
      "Examination Calendar (Pariksha Panchang)",
      "Curriculum & Syllabus Digital Dissemination",
      "Bilingual Institutional Web Experience",
      "Computer Skill Certification (OCC Uttama)",
      "Student Inquiry & Admission Routing",
    ],
    contribution: [
      "Institutional web portal development and bilingual Hindi/English layout",
      "Indexed student result lookup workflows and examination center pages",
      "Role-separated admin and center portal integration",
      "Production maintenance and examination-cycle technical support",
    ],
    technologies: [
      "javascript",
      "html-css",
      "bootstrap",
      "rest-apis",
      "sql-server",
    ],
    architecture: {
      frontend: ["Responsive Semantic HTML5", "Bilingual Typography System", "Bootstrap Modular CSS"],
      backend: ["Enterprise Web Application Framework", "Role-Based Authentication Filters", "Structured Data Query APIs"],
      database: ["Relational Examination Database", "Indexed Roll Numbers & Center IDs", "Historic Result Archives"],
      cloud: ["Secure Hosted Infrastructure", "Connection Pooling & Traffic Balancing", "Continuous Data Backup"],
      integrations: ["Student Result Verification Service", "Center Login Scaffolding", "Online Registration Webhooks"],
    },
    heroImage: "/projects/mhvp.png",
    thumbnailImage: "/projects/mhvp.png",
    gallery: [
      {
        src: "/projects/mhvp.png",
        caption: "MHVP Multi-Center Examination & Result Portal (mhvp.org)",
        alt: "Mumbai Hindi Vidyapeeth live website screenshot",
      },
    ],
    results: [
      "Live in production at mhvp.org supporting multi-state examination centers",
      "Online result lookup reduces manual tabulation and distribution delays",
      "Centralized workflows for administrative committees and center coordinators",
    ],
    featured: true,
    published: true,
    seo: {
      title: "Mumbai Hindi Vidyapeeth (MHVP) Case Study | BRAYON Technologies",
      description:
        "How BRAYON Technologies engineered the examination management portal and online student result system for Mumbai Hindi Vidyapeeth (https://mhvp.org/).",
      keywords: [
        "Mumbai Hindi Vidyapeeth",
        "mhvp.org case study",
        "examination result system engineering",
        "academic portal development",
        "BRAYON Technologies case studies",
      ],
    },
  },
  {
    id: "PROJECT_03",
    slug: "safegrowtrade",
    title: "SafeGrowTrade",
    projectType: "E-Commerce & Wholesale B2B Platform",
    category: "E-commerce",
    industry: "B2B Trade & Commerce",
    clientId: "CLIENT_03",
    clientDisplayName: "SafeGrowTrade",
    liveUrl: "https://safegrowtrade.com",
    deploymentStatus: "live-client",
    shortDescription:
      "A complete e-commerce and wholesale trade management platform featuring automated ordering, wholesale tier pricing, secure online payments, and centralized admin panel.",
    overview:
      "SafeGrowTrade operates in product supply and commercial trade. Before partnering with BRAYON, product inventories, orders, and wholesale buyer quotations were handled manually across chat and spreadsheets. BRAYON architected and deployed a centralized web application and admin management suite.",
    challenge: {
      title: "Manual Product & Order Management Bottlenecks",
      description:
        "Manual product listing, disjointed buyer inquiries, paper-based order management, and delayed payment confirmations were creating severe operational bottlenecks as order volume scaled.",
      painPoints: [
        "Manual product catalog updates across multiple channels.",
        "Disorganized order tracking leading to fulfillment delays.",
        "No tiered wholesale pricing mechanism for bulk vs retail buyers.",
        "Manual payment reconciliation through bank screenshots.",
      ],
    },
    solution: {
      title: "Centralized E-Commerce Engine & Comprehensive Admin Control Suite",
      description:
        "We built a robust e-commerce platform with automated order pipelines, dynamic wholesale price tiers, secure payment gateway integrations, and an intuitive administrative backend.",
      highlights: [
        "Centralized product management with categorized inventory controls.",
        "Automated order lifecycle tracking from checkout to dispatch.",
        "Tiered wholesale pricing rules for registered business accounts.",
        "Seamless online payment gateway integration with instant status verification.",
        "Full administrative control panel with daily sales reporting.",
      ],
    },
    features: [
      "Product Management & Cataloging",
      "Wholesale Pricing Engine",
      "Order Management & Status Tracking",
      "Payment Gateway Integration",
      "Comprehensive Admin Control Panel",
      "Customer Account & Invoicing Portal",
      "Mobile-Responsive Storefront",
      "Automated Email & SMS Order Confirmations",
    ],
    contribution: [
      "Full-stack Laravel storefront and responsive catalog UI",
      "Database schema design for products, orders, and wholesale pricing tiers",
      "Payment gateway checkout and admin management panel implementation",
      "Production Linux hosting setup, SSL configuration, and deployment",
    ],
    technologies: ["php", "laravel", "mysql", "javascript", "tailwind", "rest-apis", "razorpay"],
    architecture: {
      frontend: ["Responsive Blade / Tailwind Layouts", "Vanilla JS & Alpine State Handlers"],
      backend: ["Laravel PHP Runtime", "Eloquent ORM", "Transactional Payment Handlers"],
      database: ["MySQL Relational Store", "Indexed Orders & Inventory Tables"],
      cloud: ["Hardened Linux Hosting", "SSL Encryption", "Automated Daily Database Backups"],
      integrations: ["Payment Gateway", "WhatsApp Notifications", "Transactional Email Service"],
    },
    heroImage: "/projects/safegrowtrade.png",
    thumbnailImage: "/projects/safegrowtrade.png",
    gallery: [
      {
        src: "/projects/safegrowtrade.png",
        caption: "SafeGrowTrade Wholesale B2B E-Commerce Storefront (safegrowtrade.com)",
        alt: "SafeGrowTrade live website screenshot",
      },
    ],
    results: [
      "Live production storefront at safegrowtrade.com replacing scattered spreadsheet catalogs",
      "Centralized order processing and digital payment confirmation",
      "Structured wholesale pricing tiers for B2B buyers",
      "Unified admin controls for products, stock, and orders",
    ],
    featured: true,
    published: true,
    seo: {
      title: "SafeGrowTrade E-Commerce Case Study | BRAYON Technologies",
      description:
        "How BRAYON Technologies engineered the centralized e-commerce and wholesale management platform for SafeGrowTrade.",
      keywords: ["SafeGrowTrade", "e-commerce case study", "wholesale platform development", "BRAYON Technologies"],
    },
  },
  {
    id: "PROJECT_04",
    slug: "ashapura-dry-fruits",
    title: "Ashapura Dry Fruits",
    projectType: "E-Commerce & Retail Storefront",
    category: "E-commerce",
    industry: "FMCG & Dry Fruits Retail",
    clientId: "CLIENT_04",
    clientDisplayName: "Ashapura Dry Fruits",
    liveUrl: "https://ashapuradryfruits.com/",
    deploymentStatus: "live-client",
    shortDescription:
      "A full-featured online store for dry fruits, nuts, spices, healthy combo packs, and festive/corporate gift hampers with pincode delivery checks and order tracking.",
    overview:
      "Ashapura Dry Fruits operates a retail and bulk gifting storefront selling premium dry fruits, nuts, spices, healthy combos, and pantry staples. BRAYON built the responsive online catalog, pincode-based delivery selector, track-order flow, cart checkout, and bulk gifting inquiries.",
    challenge: {
      title: "Festive Rush Bottlenecks & Scattered Order Logs",
      description:
        "High volumes during festive seasons made manual phone and messaging orders difficult to fulfill accurately without item mix-ups and stock discrepancies.",
      painPoints: [
        "Inability to handle peak seasonal ordering volume via phone and chat alone.",
        "Frequent out-of-stock orders caused by unsynchronized inventory.",
        "No self-service way for customers to browse combos, hampers, or track orders.",
      ],
    },
    solution: {
      title: "Modern D2C Storefront with Combos, Gifting & Order Tracking",
      description:
        "Engineered a responsive storefront supporting multi-weight packs (100g–1kg), dietary browsing categories, festive gift hampers, bulk orders, and live order tracking.",
      highlights: [
        "Multi-weight product options (100g–1kg) with real-time price updates.",
        "Dedicated Combos, Gifts, Bulk Orders, and Track Order sections.",
        "Pincode delivery check and mobile-friendly shopping cart flow.",
        "Dietary category filtering (Raw, Salt Free, Sugar Free, Organic, Vegan).",
      ],
    },
    features: [
      "Multi-Weight Product Variants (100g–1kg)",
      "Combos, Gift Hampers & Bulk Orders",
      "Pincode Delivery Checker",
      "Online Order Tracking",
      "Category & Dietary Filtering",
      "Customer Sign-In & Cart Checkout",
    ],
    contribution: [
      "Responsive D2C e-commerce UI and category/dietary filtering",
      "Multi-weight product variant selection, cart, and order tracking flows",
      "Pincode delivery checker, combo gifting, and bulk inquiry integration",
      "Deployment and storefront performance optimization",
    ],
    technologies: ["react", "nextjs", "typescript", "tailwind", "nodejs", "mysql"],
    architecture: {
      frontend: ["Next.js App Router", "Tailwind CSS", "Responsive Product Catalog"],
      backend: ["Node.js APIs", "Order Management Workflows"],
      database: ["MySQL Relational Store", "Inventory & Order Schemas"],
      cloud: ["Cloud Hosting", "CDN Asset Delivery"],
      integrations: ["Payment Gateway", "Order Tracking", "WhatsApp Support"],
    },
    heroImage: "/projects/ashapura-dry-fruits.png",
    thumbnailImage: "/projects/ashapura-dry-fruits.png",
    gallery: [
      {
        src: "/projects/ashapura-dry-fruits.png",
        caption: "Ashapura Dry Fruits Live Online Store (ashapuradryfruits.com)",
        alt: "Ashapura Dry Fruits live website screenshot",
      },
    ],
    results: [
      "Live online storefront serving Mumbai, Thane, Navi Mumbai, Kalyan and beyond",
      "Self-service ordering across retail packs, combos, gift hampers, and bulk inquiries",
      "Centralized order tracking and streamlined customer checkout experience",
    ],
    featured: true,
    published: true,
    seo: {
      title: "Ashapura Dry Fruits Case Study | BRAYON Technologies",
      description: "How BRAYON built the digital ordering platform for Ashapura Dry Fruits.",
      keywords: ["Ashapura Dry Fruits", "D2C food retail website", "custom e-commerce software"],
    },
  },
  {
    id: "PROJECT_05",
    slug: "drivezone",
    title: "DriveZone India",
    projectType: "Car Pick-Up, Drop & Driver Service Platform",
    category: "Web Applications",
    industry: "Automotive Mobility & Driver Services",
    clientId: "CLIENT_05",
    clientDisplayName: "DriveZone India Pvt. Ltd.",
    liveUrl: "https://drivezoneindia.com/",
    deploymentStatus: "live-client",
    shortDescription:
      "Online driver booking and vehicle tracking platform for car pick-up & drop services, doorstep delivery, driver outsourcing, and automotive service center support.",
    overview:
      "DriveZone India Pvt. Ltd. provides trained, verified drivers for car pick-up and drop services across service centers and car owners. BRAYON built their digital presence featuring an instant Book a Driver form, vehicle tracking flow, service showcase, multi-city coverage, and WhatsApp integration.",
    challenge: {
      title: "Manual Driver Bookings & Limited Vehicle Movement Visibility",
      description:
        "Coordinating car pick-up/drop requests across phone calls made it difficult to collect complete vehicle and location details quickly or share status updates.",
      painPoints: [
        "Manual phone coordination for pickup time slots, vehicle numbers, and locations.",
        "Service centers and customers needed a clear way to track assigned vehicles.",
        "Lack of a unified digital platform covering driver outsourcing and corporate requests.",
      ],
    },
    solution: {
      title: "Direct Driver Booking Portal & Vehicle Tracking Experience",
      description:
        "Built a clean web platform with an above-the-fold quick driver request form, dedicated Track Your Vehicle action, clear service catalog, and instant WhatsApp support.",
      highlights: [
        "Inline Book a Driver request form capturing name, mobile, vehicle number, pickup/drop, date, and time slot.",
        "Dedicated Track Your Vehicle portal link for customer visibility.",
        "Structured service pages covering Car Pick-up & Drop, Doorstep Pick-up, Post-Service Delivery, and Driver Outsourcing.",
        "Direct WhatsApp and phone call actions across desktop and mobile.",
      ],
    },
    features: [
      "Online Book a Driver Request Form",
      "Track Your Vehicle Portal",
      "Service Center & Corporate Driver Offerings",
      "Multi-City Locations & Client Showcase",
      "WhatsApp & Direct Call Integration",
    ],
    contribution: [
      "Responsive web platform UX/UI and service architecture",
      "Inline Book a Driver request form and vehicle tracking entry workflow",
      "WhatsApp, click-to-call, and multi-city service showcase integration",
      "SSL deployment and mobile responsiveness hardening",
    ],
    technologies: ["react", "typescript", "nodejs", "postgresql", "tailwind", "rest-apis"],
    architecture: {
      frontend: ["Responsive React Web Platform", "Mobile-First Booking UI"],
      backend: ["Node.js APIs", "Booking Request Handling"],
      database: ["Relational Booking & Driver Schema"],
      cloud: ["SSL-Secured Cloud Hosting"],
      integrations: ["WhatsApp Business Link", "GPS Tracking Workflow"],
    },
    heroImage: "/projects/drivezone.png",
    thumbnailImage: "/projects/drivezone.png",
    gallery: [
      {
        src: "/projects/drivezone.png",
        caption: "DriveZone India Driver Booking & Tracking Portal (drivezoneindia.com)",
        alt: "DriveZone India live website screenshot",
      },
    ],
    results: [
      "Live production site serving automotive service centers and car owners",
      "Streamlined driver requests capturing vehicle and pickup/drop details in one form",
      "Clear service visibility with direct vehicle tracking and WhatsApp booking",
    ],
    featured: true,
    published: true,
    seo: {
      title: "DriveZone Automotive Platform Case Study | BRAYON Technologies",
      description: "How BRAYON built the workshop management and booking system for DriveZone.",
      keywords: ["DriveZone", "automotive software", "service booking portal development"],
    },
  },
  {
    id: "PROJECT_06",
    slug: "hr-saas",
    title: "HR SaaS & Team Workforce Platform",
    projectType: "B2B SaaS HR & Payroll Management",
    category: "Enterprise",
    industry: "Enterprise SaaS & HR Tech",
    clientId: "CLIENT_06",
    clientDisplayName: "Private Enterprise Client (Confidential)",
    deploymentStatus: "private-client",
    shortDescription:
      "A multi-tenant employee lifecycle, attendance tracking, leave management, and automated salary slip generator built for growing businesses.",
    overview:
      "A B2B SaaS platform engineered by BRAYON to solve everyday HR friction for growing SMBs and companies with distributed teams without paying exorbitant enterprise subscription fees.",
    challenge: {
      title: "Fragmented Attendance Logs & Manual Payroll Calculation",
      description:
        "Companies were losing hours every month matching biometric logs with leave requests and manually producing salary slips in Excel.",
      painPoints: [
        "Manual calculation of payroll deductions, PF, and leaves in spreadsheets.",
        "Scattered employee documentation and compliance files.",
        "No self-service employee portal for leave requests and payslip downloads.",
      ],
    },
    solution: {
      title: "Cloud HR Platform with Multi-Tenant Access & One-Click Payroll",
      description:
        "Engineered a scalable multi-tenant SaaS application providing role-based portals for company HR admins, managers, and employees.",
      highlights: [
        "Employee self-service dashboard for leave requests and salary slips.",
        "Configurable leave policies (Casual, Sick, Paid) with manager approval chains.",
        "One-click monthly payroll generation with PDF payslip batch downloads.",
        "Role-based security ensuring complete data privacy across departments.",
      ],
    },
    features: [
      "Employee Directory & Profile Records",
      "Leave Request & Multi-Level Approval Flow",
      "Automated Monthly Payroll Calculation",
      "Instant PDF Payslip Generation",
      "Biometric & Clock-in Log Synchronization",
    ],
    contribution: [
      "Multi-tenant Next.js frontend and Laravel REST API architecture",
      "Database schema for employee records, leave approvals, and payroll",
      "Queue-driven PDF payslip generation and role-based access control",
      "Private enterprise deployment and security configuration",
    ],
    technologies: ["nextjs", "typescript", "laravel", "mysql", "redis", "tailwind"],
    architecture: {
      frontend: ["Next.js 16", "Tailwind CSS", "Component-Based UI"],
      backend: ["Laravel REST API", "Queue-Driven Batch PDF Generation"],
      database: ["MySQL Enterprise Store", "Multi-Tenant Separation Schema"],
      cloud: ["Linux Hardened Servers", "Redis In-Memory Queue Store"],
      integrations: ["Transactional Email Service", "PDF Generation Engine"],
    },
    heroImage: "/projects/hr-saas.jpg",
    thumbnailImage: "/projects/hr-saas.jpg",
    gallery: [
      {
        src: "/projects/hr-saas.jpg",
        caption: "HR SaaS & Team Workforce Platform Overview",
        alt: "HR SaaS platform workspace visual",
      },
    ],
    results: [
      "Unified employee records, leave approvals, and payroll generation in one portal",
      "Employee self-service access for leave requests and PDF payslips",
      "Role-based access separating admins, managers, and staff",
    ],
    featured: true,
    published: true,
    seo: {
      title: "HR SaaS & Workforce Platform Case Study | BRAYON Technologies",
      description: "How BRAYON engineered a multi-tenant HR and payroll platform.",
      keywords: ["HR SaaS software", "payroll management portal", "custom B2B SaaS development"],
    },
  },
  {
    id: "PROJECT_07",
    slug: "sm-logistics",
    title: "SM Logistics",
    projectType: "PAN-India Logistics & Freight Booking Website",
    category: "Web Applications",
    industry: "Logistics & Supply Chain",
    clientId: "CLIENT_07",
    clientDisplayName: "SM Logistics",
    liveUrl: "https://www.smlogisticsonline.in/",
    deploymentStatus: "live-client",
    shortDescription:
      "A clear, conversion-focused logistics platform showcasing road transport (FTL/PTL), container services, ODC cargo, warehousing, fleet details, and quick WhatsApp booking.",
    overview:
      "SM Logistics offers pan-India freight, container, and warehousing solutions for businesses across FMCG, automotive, industrial goods, e-commerce, and healthcare. BRAYON built a responsive website that clearly communicates services, industries served, fleet coverage, and lets shippers request quotes or book directly over WhatsApp.",
    challenge: {
      title: "Making Freight Services Clear & Easy to Book",
      description:
        "Commercial shippers want quick clarity on transport modes, industry coverage, and an effortless way to request a freight quote without filling out complicated forms.",
      painPoints: [
        "No centralized web presence detailing FTL/PTL, container, ODC, and warehousing services.",
        "Friction in requesting fast transport quotes across mobile and desktop.",
        "Lack of structured pages highlighting industries served and fleet capabilities.",
      ],
    },
    solution: {
      title: "Structured Logistics Showcase with Instant Quote & WhatsApp Booking",
      description:
        "Designed and built a responsive website featuring clear service breakdowns, industry sections, fleet highlights, live tracking messaging, and one-tap WhatsApp/call booking.",
      highlights: [
        "Clear service coverage: Road Transport (FTL/PTL), Container Services, ODC, Multi-modal Transport, and Warehousing.",
        "Dedicated industry pages covering FMCG, Automotive, Construction, E-commerce, Manufacturing, and Pharma.",
        "Direct Get Quote, Book Now, and Order on WhatsApp flows for quick shipper inquiries.",
        "Mobile-first layout engineered for fast loading on business and field connections.",
      ],
    },
    features: [
      "Road Transport (FTL/PTL) & Container Services",
      "ODC & Multi-Modal Transport Showcase",
      "Warehousing & Industry Coverage Pages",
      "Fleet Overview & Why Choose Us Sections",
      "Direct Quote & WhatsApp Booking CTAs",
      "Mobile-Responsive Navigation & Layout",
    ],
    contribution: [
      "Information architecture and responsive Next.js website build",
      "Service, fleet, and industry coverage sections tailored for commercial shippers",
      "Direct Get Quote, WhatsApp booking, and click-to-call conversion flows",
      "HTTPS cloud deployment and mobile optimization",
    ],
    technologies: ["nextjs", "react", "typescript", "tailwind"],
    architecture: {
      frontend: ["Responsive Web Interface", "Mobile-First Navigation", "Optimized Hero Media"],
      backend: ["Structured Inquiry & Contact Routing"],
      database: ["Static Content & Inquiry Workflow"],
      cloud: ["HTTPS-Secured Cloud Hosting"],
      integrations: ["WhatsApp Direct Booking", "Phone Click-to-Call"],
    },
    heroImage: "/projects/sm-logistics.png",
    thumbnailImage: "/projects/sm-logistics.png",
    gallery: [
      {
        src: "/projects/sm-logistics.png",
        caption: "SM Logistics Live Freight & Booking Website (smlogisticsonline.in)",
        alt: "SM Logistics live website screenshot",
      },
    ],
    results: [
      "Live production website presenting PAN-India freight and warehousing capabilities",
      "Simplified shipper inquiry flow with instant WhatsApp and phone quote options",
      "Clear coverage across key industrial sectors and fleet offerings",
    ],
    featured: true,
    published: true,
    seo: {
      title: "SM Logistics Case Study | BRAYON Technologies",
      description:
        "How BRAYON Technologies built the PAN-India logistics and freight booking website for SM Logistics (https://www.smlogisticsonline.in/).",
      keywords: [
        "SM Logistics",
        "smlogisticsonline.in",
        "logistics website development",
        "freight booking platform",
        "BRAYON Technologies portfolio",
      ],
    },
  },
  {
    id: "PROJECT_08",
    slug: "kalratri-dry-fruits",
    title: "Kalratri Dry Fruits",
    projectType: "D2C Dry Fruits E-Commerce Storefront",
    category: "E-commerce",
    industry: "FMCG & Dry Fruits Retail",
    clientId: "CLIENT_08",
    clientDisplayName: "Kalratri Dry Fruits",
    liveUrl: "https://kalratridryfruits.com/",
    deploymentStatus: "live-client",
    shortDescription:
      "A modern online dry fruits storefront featuring categorized shopping, festive gift hampers, multi-weight variants (250g/500g/1kg), wishlist, cart checkout, and bulk order inquiries.",
    overview:
      "Kalratri Dry Fruits delivers pure, natural dry fruits, nuts, seeds, makhana, trail mixes, combos, and gift hampers across India. BRAYON built an engaging, mobile-friendly e-commerce storefront with fast product discovery, tabbed best-seller catalogs, weight selection, wishlist management, and secure online checkout.",
    challenge: {
      title: "Presenting a Wide Dry Fruits & Gifting Catalog Clearly Online",
      description:
        "With dozens of categories spanning everyday nuts, healthy snacks, seeds, makhana, trail mixes, and festive gift boxes, shoppers needed simple navigation and effortless pack-size selection.",
      painPoints: [
        "Broad catalog across 10+ product categories required intuitive visual discovery.",
        "Buyers needed instant 250g / 500g / 1kg pack selection right inside product listings.",
        "Separating individual retail checkout from corporate and bulk order inquiries.",
      ],
    },
    solution: {
      title: "Clean Visual E-Commerce Store with Multi-Weight & Bulk Order Flows",
      description:
        "Built a fast, mobile-first online store with icon-based category navigation, hero banners for seasonal gifting, interactive weight selectors, wishlist, cart, and a dedicated Bulk Order flow.",
      highlights: [
        "Visual category strip covering Gifting, Combos, Snacks, Confectionary, Nuts, Dry Fruits, Seeds, Makhana, and Trail Mixes.",
        "Tabbed product showcase (All-Time Favorites, Best Sellers & New Arrivals, Featured Products).",
        "Inline 250g / 500g / 1kg variant selectors, quantity controls, wishlist toggles, and Add to Cart.",
        "Search bar, customer Login/Signup, dedicated Bulk Order inquiry route, and floating WhatsApp support.",
      ],
    },
    features: [
      "10+ Visual Product Categories & Search",
      "Multi-Weight Variant Selectors (250g / 500g / 1kg)",
      "Wishlist, Cart & Secure Checkout",
      "Festive Hampers, Combos & Bulk Orders",
      "Customer Accounts (Login / Signup)",
      "Floating WhatsApp Customer Support",
    ],
    contribution: [
      "Mobile-first storefront UX and 10+ visual category navigation",
      "Inline 250g / 500g / 1kg variant state, wishlist, and cart flows",
      "Bulk order inquiry route, customer account flow, and WhatsApp support widget",
      "Production HTTPS deployment and asset optimization",
    ],
    technologies: ["nextjs", "react", "typescript", "tailwind", "rest-apis"],
    architecture: {
      frontend: ["Responsive E-Commerce Storefront", "Interactive Variant State", "Optimized Imagery"],
      backend: ["Catalog & Cart APIs", "Order Processing Workflows"],
      database: ["Structured Product, Variant & Order Schemas"],
      cloud: ["HTTPS Cloud Deployment", "Fast Asset Delivery"],
      integrations: ["Online Payment Checkout", "WhatsApp Support Widget"],
    },
    heroImage: "/projects/kalratri-dry-fruits.png",
    thumbnailImage: "/projects/kalratri-dry-fruits.png",
    gallery: [
      {
        src: "/projects/kalratri-dry-fruits.png",
        caption: "Kalratri Dry Fruits Live Online Store (kalratridryfruits.com)",
        alt: "Kalratri Dry Fruits live website screenshot",
      },
    ],
    results: [
      "Live production D2C store selling dry fruits, snacks, combos, and gift boxes across India",
      "Effortless browsing across 10+ categories with inline pack-size selection",
      "Integrated retail checkout alongside dedicated bulk order inquiry workflow",
    ],
    featured: true,
    published: true,
    seo: {
      title: "Kalratri Dry Fruits Case Study | BRAYON Technologies",
      description:
        "How BRAYON Technologies built the online e-commerce store for Kalratri Dry Fruits (https://kalratridryfruits.com/).",
      keywords: [
        "Kalratri Dry Fruits",
        "kalratridryfruits.com",
        "dry fruits ecommerce website",
        "D2C store development",
        "BRAYON Technologies portfolio",
      ],
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getRelatedCaseStudies(currentSlug: string, count = 2): CaseStudy[] {
  return caseStudies
    .filter((cs) => cs.slug !== currentSlug && cs.published)
    .slice(0, count);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => cs.featured && cs.published);
}

export function getCaseStudiesByCategory(category: string): CaseStudy[] {
  if (category === "All") return caseStudies.filter((cs) => cs.published);
  return caseStudies.filter((cs) => cs.category === category && cs.published);
}

export function getCaseStudiesByIndustry(industry: string): CaseStudy[] {
  if (industry === "All") return caseStudies.filter((cs) => cs.published);
  return caseStudies.filter((cs) => cs.industry === industry && cs.published);
}
