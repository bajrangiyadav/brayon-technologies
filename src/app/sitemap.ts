import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { insights } from "@/data/insights";
import { industries } from "@/data/industries";
import { getAllServiceSlugs } from "@/data/servicesData";
import { SITE_URL } from "@/utils/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/industries`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/case-studies`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/portfolio`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/process`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/engagement-models`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/technology`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/brayon-ai`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${SITE_URL}/insights`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    // Standalone SEO service pages
    { url: `${SITE_URL}/custom-software-development`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/crm-erp-development`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/ecommerce-development`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/mobile-app-development`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/laravel-development`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceDetailPages: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: ind.primarySector ? 0.9 : 0.75,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = caseStudies
    .filter((p) => p.published)
    .map((p) => ({
      url: `${SITE_URL}/case-studies/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const insightPages: MetadataRoute.Sitemap = insights
    .filter((i) => i.published)
    .map((insight) => {
      const parsed = new Date(insight.publishedAt);
      return {
        url: `${SITE_URL}/insights/${insight.slug}`,
        lastModified: Number.isNaN(parsed.getTime()) ? now : parsed,
        changeFrequency: "monthly",
        priority: 0.8,
      };
    });

  return [
    ...staticPages,
    ...serviceDetailPages,
    ...industryPages,
    ...caseStudyPages,
    ...insightPages,
  ];
}
