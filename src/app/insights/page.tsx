import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/layout/Footer';
import { InsightsClient } from './InsightsClient';
import { insights, insightCategories } from '@/data/insights';
import { SITE_URL, COMPANY_INFO } from '@/utils/siteConfig';

export const metadata: Metadata = {
  title: 'Engineering Insights & Technical Architecture',
  description:
    'Deep dives into software architecture, AI automation workflows, e-commerce engineering, and reliable web systems written by BRAYON engineers.',
  alternates: {
    canonical: `${SITE_URL}/insights`,
  },
  openGraph: {
    title: 'Engineering Insights & Technical Architecture',
    description:
      'Deep dives into software architecture, AI automation workflows, e-commerce engineering, and reliable web systems written by BRAYON engineers.',
    url: `${SITE_URL}/insights`,
    siteName: COMPANY_INFO.name,
    type: 'website',
    images: [
      {
        url: '/brayon-og-image.jpg',
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'BRAYON Technologies Engineering Insights',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Insights & Technical Architecture',
    description:
      'Deep dives into software architecture, AI automation workflows, e-commerce engineering, and reliable web systems.',
    images: ['/brayon-og-image.jpg'],
  },
};

export default function InsightsPage() {
  // Schema.org CollectionPage and ItemList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'BRAYON Technologies Engineering Insights',
    description:
      'Technical publications, architectural paradigms, and software engineering deep dives.',
    url: `${SITE_URL}/insights`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: insights
        .filter((i) => i.published)
        .map((insight, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/insights/${insight.slug}`,
          name: insight.title,
        })),
    },
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-grow pt-24 sm:pt-28">
        <InsightsClient initialInsights={insights} categories={insightCategories} />
      </main>
      <Footer />
    </div>
  );
}
