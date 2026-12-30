import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/layout/Footer';
import { InsightDetailClient } from './InsightDetailClient';
import { insights } from '@/data/insights';
import { SITE_URL, COMPANY_INFO } from '@/utils/siteConfig';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insights.map((insight) => ({
    slug: insight.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);

  if (!insight) {
    return {
      title: 'Insight Not Found',
    };
  }

  const url = `${SITE_URL}/insights/${insight.slug}`;

  const rawTitle = (insight.seo?.title || insight.title).replace(/\s*\|\s*BRAYON(?:\s+Technologies)?$/i, '');

  return {
    title: rawTitle,
    description: insight.seo?.description || insight.excerpt,
    keywords: insight.seo?.keywords,
    alternates: {
      canonical: `/insights/${insight.slug}`,
    },
    openGraph: {
      title: insight.title,
      description: insight.excerpt,
      url: url,
      siteName: COMPANY_INFO.name,
      type: 'article',
      publishedTime: insight.publishedAt,
      authors: [insight.author],
      tags: insight.tags,
      images: [
        {
          url: '/brayon-og-image.jpg',
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: insight.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: insight.title,
      description: insight.excerpt,
      images: ['/brayon-og-image.jpg'],
    },
  };
}

export default async function InsightDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);

  if (!insight) {
    notFound();
  }

  const relatedInsights = insights
    .filter(
      (item) =>
        item.id !== insight.id &&
        item.published &&
        (item.category === insight.category ||
          item.tags.some((t) => insight.tags.includes(t)))
    )
    .slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: insight.title,
    description: insight.excerpt,
    datePublished: insight.publishedAt,
    author: {
      '@type': 'Person',
      name: insight.author,
      jobTitle: insight.authorRole || 'Senior Engineer',
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/brayon-icon-square.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/insights/${insight.slug}`,
    },
    keywords: insight.tags.join(', '),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Insights',
        item: `${SITE_URL}/insights`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: insight.title,
        item: `${SITE_URL}/insights/${insight.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="flex-grow pt-24 sm:pt-28">
        <InsightDetailClient insight={insight} relatedInsights={relatedInsights} />
      </main>
      <Footer />
    </div>
  );
}
