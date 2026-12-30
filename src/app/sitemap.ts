import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { insights } from "@/data/insights";
import { industries } from "@/data/industries";
import { getAllServiceSlugs } from "@/data/servicesData";
import { SITE_URL } from "@/utils/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteLastUpdated = new Date("2026-12-30T00:00:00.000Z");

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: siteLastUpdated, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/services`, lastModified: siteLastUpdated, changeFrequency: "weekly", priority: 0.95 },
    { url: `${SITE_URL}/industries`, lastModified: siteLastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/case-studies`, lastModified: siteLastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/process`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/engagement-models`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/technology`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/brayon-ai`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/insights`, lastModified: siteLastUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.95 },
    // Dedicated commercial SEO landing pages
    { url: `${SITE_URL}/laravel-development`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/custom-software-development`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/crm-erp-development`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ecommerce-development`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/mobile-app-development`, lastModified: siteLastUpdated, changeFrequency: "monthly", priority: 0.9 },
    // Canonical legal pages
    { url: `${SITE_URL}/privacy`, lastModified: siteLastUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: siteLastUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified: siteLastUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceDetailPages: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: siteLastUpdated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const industryPages: MetadataRoute.Sitemap = industries.map((ind) => ({
    url: `${SITE_URL}/industries/${ind.slug}`,
    lastModified: siteLastUpdated,
    changeFrequency: "monthly",
    priority: ind.primarySector ? 0.85 : 0.7,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = caseStudies
    .filter((p) => p.published)
    .map((p) => ({
      url: `${SITE_URL}/case-studies/${p.slug}`,
      lastModified: siteLastUpdated,
      changeFrequency: "monthly",
      priority: 0.85,
    }));

  const insightPages: MetadataRoute.Sitemap = insights
    .filter((i) => i.published)
    .map((insight) => {
      const parsed = new Date(insight.publishedAt);
      return {
        url: `${SITE_URL}/insights/${insight.slug}`,
        lastModified: Number.isNaN(parsed.getTime()) ? siteLastUpdated : parsed,
        changeFrequency: "monthly",
        priority: 0.8,
      };
    });

  // Deduplicate defensively by URL
  const seen = new Set<string>();
  return [
    ...staticPages,
    ...serviceDetailPages,
    ...industryPages,
    ...caseStudyPages,
    ...insightPages,
  ].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
