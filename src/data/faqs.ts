export type FAQCategory =
  | "All"
  | "Pricing"
  | "Delivery"
  | "Maintenance"
  | "Hosting"
  | "Security"
  | "Ownership";

export interface FAQItem {
  question: string;
  answer: string;
  category: Exclude<FAQCategory, "All">;
}

export const FAQ_CATEGORIES: FAQCategory[] = [
  "All",
  "Pricing",
  "Delivery",
  "Maintenance",
  "Hosting",
  "Security",
  "Ownership",
];

export const COMPLETE_FAQS: FAQItem[] = [
  {
    category: "Pricing",
    question: "How much does custom software development cost?",
    answer:
      "Pricing depends on feature scope and integrations. As a realistic starting guide: business websites start from ₹15,000+ ($200+), e-commerce platforms from ₹35,000+ ($450+), custom business software or mobile apps from ₹75,000+ ($900+), and full CRM/ERP platforms from ₹1,00,000+ ($1,200+). Every client receives a fixed, itemized quote before work starts.",
  },
  {
    category: "Pricing",
    question: "What are your payment terms and milestone schedule?",
    answer:
      "We follow a transparent milestone structure with zero surprise charges: 30% upon project kickoff and scope sign-off, 40% upon working staging demo and core feature completion, and the final 30% upon production deployment, team training, and full source code handover.",
  },
  {
    category: "Delivery",
    question: "How long does it take to build and launch a project?",
    answer:
      "A focused business website or MVP typically launches in 2 to 4 weeks. E-commerce stores take 3 to 5 weeks, and custom multi-role CRM, ERP, or mobile apps typically require 4 to 8 weeks. You receive weekly working demo links so progress is always visible.",
  },
  {
    category: "Delivery",
    question: "Can we start with a smaller MVP and add modules later?",
    answer:
      "Yes — we strongly recommend launching Phase 1 with your highest-impact daily workflows first. Once your team or customers validate it live, we add advanced automations, mobile apps, or reports in Phase 2 based on real usage.",
  },
  {
    category: "Delivery",
    question: "How many revisions are included during development?",
    answer:
      "You get structured review and revision rounds at every milestone stage — UI design preview, core feature staging, and pre-launch testing. We refine each delivered milestone until it matches the agreed project scope.",
  },
  {
    category: "Maintenance",
    question: "What happens after the software goes live? Do you provide support?",
    answer:
      "Yes. Every project includes a post-launch warranty period covering bug fixes, deployment monitoring, and team onboarding guidance. After warranty, you can choose an affordable monthly maintenance plan for security patches, backups, and new feature enhancements — or manage it internally.",
  },
  {
    category: "Maintenance",
    question: "Can you upgrade or modernize our existing legacy software?",
    answer:
      "Yes. We audit slow or outdated PHP, .NET, or spreadsheet-heavy systems, fix reliability bottlenecks, add modern mobile-friendly modules, and migrate historical records carefully with zero data loss.",
  },
  {
    category: "Hosting",
    question: "Who provides the domain, cloud hosting, and server setup?",
    answer:
      "You can use your existing provider, or we can help you set up AWS, DigitalOcean, Vercel, or hardened Linux hosting. All domains, servers, SSL certificates, and billing accounts are registered strictly in your organization's name and email — never locked under our account.",
  },
  {
    category: "Hosting",
    question: "Will you handle deployment, SSL, and ongoing backup configuration?",
    answer:
      "Yes. We handle production deployment, HTTPS/SSL encryption, environment security headers, and automated daily database backup setup as part of every complete delivery.",
  },
  {
    category: "Security",
    question: "How do you keep our business and customer data secure?",
    answer:
      "We follow secure-by-default engineering: HTTPS/TLS encryption, hashed passwords (Bcrypt/Argon2), parameterized SQL queries against injection, CSRF/XSS protection, strict role-based access control (RBAC), audit logs, and automated offsite database backups.",
  },
  {
    category: "Security",
    question: "Do you sign an NDA to protect our business idea and data?",
    answer:
      "Yes. We are happy to sign a mutual Non-Disclosure Agreement (NDA) before you share sensitive workflows, client lists, pricing structures, or existing codebases.",
  },
  {
    category: "Ownership",
    question: "Will we receive 100% source code and intellectual property ownership?",
    answer:
      "Yes. Upon final milestone settlement, 100% of the private Git repository, source code, database schema scripts, documentation, and production credentials are transferred directly to your organization. There are zero licensing fees or vendor lock-in.",
  },
];
