import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, COMPANY_INFO, getActiveSocialProfiles } from "@/utils/siteConfig";
import { NewYearOfferPopup } from "@/components/common/NewYearOfferPopup";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const rawGtmId = (process.env.NEXT_PUBLIC_GTM_ID || "GTM-MMBZC6DD").trim();
const GTM_ID = /^GTM-[A-Z0-9]+$/i.test(rawGtmId) ? rawGtmId : "";

const rawGaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "").trim();
const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "";

const rawGscToken = (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "").trim();

export const viewport: Viewport = {
  themeColor: "#070a12",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BRAYON Technologies | IT Services & Software, Mumbai",
    template: "%s | BRAYON Technologies",
  },
  description:
    "Mumbai IT services company building custom websites, e-commerce stores, CRM/ERP systems, mobile apps, and automation tailored to your business.",
  applicationName: COMPANY_INFO.name,
  authors: [{ name: COMPANY_INFO.founder.name, url: `${SITE_URL}/about` }],
  keywords: [
    "IT Services Company in Mumbai",
    "Software Development Company in India",
    "Website Development Company",
    "Laravel Development Company",
    "Custom CRM Software Development",
    "ERP Software Development",
    "E-commerce Development Company",
    "Mobile App Development Company",
    "BRAYON Technologies",
  ],
  referrer: "origin-when-cross-origin",
  creator: COMPANY_INFO.founder.name,
  publisher: COMPANY_INFO.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brayon-icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brayon-icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "BRAYON Technologies | IT Services & Custom Software Development",
    description:
      "Custom websites, e-commerce platforms, CRM/ERP systems, mobile apps, and workflow automation led by senior engineering leadership in Mumbai.",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/brayon-og-square.png",
        width: 800,
        height: 800,
        type: "image/png",
        alt: "BRAYON Technologies - IT Services & Software Development",
      },
      {
        url: "/brayon-og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "BRAYON Technologies - IT Services & Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAYON Technologies | IT Services & Software Development",
    description:
      "Practical websites, e-commerce platforms, CRM/ERP software, and mobile apps tailored to your business.",
    images: ["/brayon-og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  ...(rawGscToken
    ? {
        verification: {
          google: rawGscToken,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.alternateNames,
    legalName: COMPANY_INFO.legalName,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brayon-icon-square.png`,
      width: 256,
      height: 256,
    },
    image: `${SITE_URL}/brayon-og-image.jpg`,
    description: COMPANY_INFO.description,
    slogan: COMPANY_INFO.slogan,
    sameAs: getActiveSocialProfiles().map((profile) => profile.url),
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/about#founder`,
      name: COMPANY_INFO.founder.name,
      jobTitle: COMPANY_INFO.founder.title,
      email: COMPANY_INFO.founder.email,
      url: `${SITE_URL}/about`,
    },
    telephone: COMPANY_INFO.contact.phone,
    email: COMPANY_INFO.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY_INFO.contact.address.locality,
      addressRegion: COMPANY_INFO.contact.address.region,
      addressCountry: COMPANY_INFO.contact.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: COMPANY_INFO.contact.phone,
        email: COMPANY_INFO.contact.supportEmail,
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: COMPANY_INFO.contact.phone,
        email: COMPANY_INFO.contact.salesEmail,
        availableLanguage: ["English", "Hindi"],
      },
    ],
    priceRange: "₹15,000 - ₹5,00,000+",
    currenciesAccepted: "INR, USD, EUR, GBP, AED",
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT & Software Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Development",
            url: `${SITE_URL}/services/web-development`,
            description:
              "Fast, responsive corporate websites, customer portals, and SEO-ready web platforms.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software Development",
            url: `${SITE_URL}/custom-software-development`,
            description:
              "Bespoke web applications, verification engines, and SaaS MVPs built with Next.js, Laravel, and Node.js.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Laravel Development",
            url: `${SITE_URL}/laravel-development`,
            description:
              "Enterprise Laravel applications, RESTful APIs, queued workers, and legacy PHP modernization.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom CRM & ERP Software Development",
            url: `${SITE_URL}/crm-erp-development`,
            description:
              "Multi-branch CRM and ERP platforms, inventory tracking, role-based access, and GST billing.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce Development",
            url: `${SITE_URL}/ecommerce-development`,
            description:
              "D2C storefronts and B2B wholesale ordering platforms with Razorpay, Stripe, and UPI checkout.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mobile App Development",
            url: `${SITE_URL}/mobile-app-development`,
            description:
              "Cross-platform iOS and Android applications built with React Native and Flutter.",
          },
        },
      ],
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className="min-h-screen bg-[#070a12] text-slate-100 antialiased selection:bg-blue-600 selection:text-white"
        suppressHydrationWarning
      >
        {GTM_ID ? (
          <>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
            <Script id="brayon-gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
          </>
        ) : null}
        {children}
        <NewYearOfferPopup />
        <Analytics />
        <SpeedInsights />
        {GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="brayon-ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true, send_page_view: true });`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
