/**
 * Centralized Site Configuration & Production Metadata
 * 
 * Provides verified company details, canonical domain resolution,
 * and SEO constants across all pages, structured data, sitemaps, and robots.
 */

// Normalized base URL without trailing slash
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.brayontechnologies.com';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

const rawWhatsappEnv = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^\d]/g, "");

export const COMPANY_INFO = {
  name: 'BRAYON Technologies',
  legalName: 'BRAYON Technologies',
  alternateNames: ['BRAYON Tech', 'BRAYON'],
  slogan: 'Building Digital Experiences That Move Businesses Forward.',
  tagline: 'Custom Software, Web Platforms, ERP/CRM & Cloud Engineering',
  brandMessage: 'Building Digital Experiences That Move Businesses Forward.',
  supportingMessage:
    'We combine strategy, design, and engineering to build powerful digital solutions that solve real business problems.',
  description:
    'BRAYON Technologies is a modern technology and digital solutions company helping businesses in India, the US, the UK, and globally transform ideas into scalable digital products. We engineer custom software, web applications, CRM/ERP platforms, e-commerce systems, and mobile applications with senior technical leadership.',
  founder: {
    name: 'Bajrangi Yadav',
    role: 'Founder — BRAYON Technologies',
    title: 'Founder & Solutions Architect',
    email: 'bajrangi@brayontechnologies.com',
    url: `${SITE_URL}/about#founder`,
  },
  contact: {
    email: 'info@brayontechnologies.com',
    founderEmail: 'bajrangi@brayontechnologies.com',
    supportEmail: 'info@brayontechnologies.com',
    salesEmail: 'info@brayontechnologies.com',
    phone: '+91-7385121432',
    phoneDisplay: '+91 73851 21432',
    whatsappNumber: rawWhatsappEnv.length >= 10 ? rawWhatsappEnv : '917385121432',
    address: {
      locality: 'Mumbai',
      region: 'Maharashtra',
      country: 'IN',
      countryName: 'India',
    },
  },
  social: {
    github: 'https://github.com/bajrangiyadav',
    githubRepo: 'https://github.com/bajrangiyadav/brayon-technologies',
    instagram:
      (process.env.NEXT_PUBLIC_INSTAGRAM_URL || '').trim() ||
      'https://www.instagram.com/brayontechnologies/',
    x:
      (process.env.NEXT_PUBLIC_X_URL || '').trim() ||
      'https://x.com/brayontechnolog',
    facebook:
      (process.env.NEXT_PUBLIC_FACEBOOK_URL || '').trim() ||
      'https://www.facebook.com/brayontechnologies',
    linkedin:
      (process.env.NEXT_PUBLIC_LINKEDIN_URL || '').trim() ||
      'https://www.linkedin.com/in/brayon-technologies-584597459/',
    youtube:
      (process.env.NEXT_PUBLIC_YOUTUBE_URL || '').trim() ||
      'https://www.youtube.com/@BrayonTechnologies',
  },
  assets: {
    logo: `${SITE_URL}/brayon-icon-square.png`,
    ogImage: `${SITE_URL}/brayon-og-image.jpg`,
    favicon: `${SITE_URL}/favicon.ico`,
  },
};

/** Returns only verified, non-empty social profile URLs for sameAs & footer links. */
export function getActiveSocialProfiles(): { label: string; url: string; key: string }[] {
  const candidates = [
    { key: 'instagram', label: 'Instagram', url: COMPANY_INFO.social.instagram },
    { key: 'x', label: 'X', url: COMPANY_INFO.social.x },
    { key: 'facebook', label: 'Facebook', url: COMPANY_INFO.social.facebook },
    { key: 'linkedin', label: 'LinkedIn', url: COMPANY_INFO.social.linkedin },
    { key: 'youtube', label: 'YouTube', url: COMPANY_INFO.social.youtube },
    { key: 'github', label: 'GitHub', url: COMPANY_INFO.social.github },
  ];
  return candidates.filter((item) => /^https?:\/\//i.test(item.url));
}

/**
 * Returns a fully-qualified canonical URL for any route path.
 */
export function getAbsoluteUrl(path = ''): string {
  if (!path || path === '/') return SITE_URL;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}
