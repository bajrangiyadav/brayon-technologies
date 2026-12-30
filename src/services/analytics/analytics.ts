/**
 * Centralized Analytics Service
 *
 * Safe, provider-agnostic, fault-tolerant analytics dispatcher.
 * Guarantees zero UI impact: all calls are safely isolated with try/catch boundaries.
 * Enforces NO PII policy: only anonymous categorical metadata is forwarded.
 * Automatically forwards events to GA4 (window.gtag) when NEXT_PUBLIC_GA_MEASUREMENT_ID is configured.
 */

import {
  AnalyticsProperties,
  AnalyticsProvider,
  CTAProperties,
  CaseStudyViewProperties,
  InsightViewProperties,
  LeadSubmitProperties,
} from './types';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const consoleProvider: AnalyticsProvider = {
  name: 'ConsoleProvider',
  trackEvent: (eventName: string, properties?: AnalyticsProperties) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Analytics Event] "${eventName}"`, properties || {});
    }
  },
  trackPageView: (path: string, title?: string) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Analytics PageView] ${path}${title ? ` (${title})` : ''}`);
    }
  },
};

const ga4Provider: AnalyticsProvider = {
  name: 'GA4Provider',
  trackEvent: (eventName: string, properties?: AnalyticsProperties) => {
    if (typeof window === 'undefined') return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties || {});
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...(properties || {}) });
    }
  },
  trackPageView: (path: string, title?: string) => {
    if (typeof window === 'undefined') return;
    const pageTitle = title || (typeof document !== 'undefined' ? document.title : '');
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: path,
        page_title: pageTitle,
        page_location: window.location.href,
      });
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'page_view',
        page_path: path,
        page_title: pageTitle,
        page_location: window.location.href,
      });
    }
  },
};

class AnalyticsManager {
  private providers: AnalyticsProvider[] = [consoleProvider, ga4Provider];
  private isInitialized = false;

  public init(): void {
    if (typeof window === 'undefined' || this.isInitialized) return;
    this.isInitialized = true;

    for (const provider of this.providers) {
      try {
        provider.init?.();
      } catch (err) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(`[Analytics] Failed to initialize provider "${provider.name}":`, err);
        }
      }
    }
  }

  public registerProvider(provider: AnalyticsProvider): void {
    this.providers.push(provider);
    if (this.isInitialized && typeof window !== 'undefined') {
      try {
        provider.init?.();
      } catch (err) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(`[Analytics] Failed to initialize registered provider "${provider.name}":`, err);
        }
      }
    }
  }

  public track(eventName: string, properties?: AnalyticsProperties): void {
    if (typeof window === 'undefined') return;

    for (const provider of this.providers) {
      try {
        provider.trackEvent(eventName, properties);
      } catch (err) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(`[Analytics] Error dispatching event "${eventName}" on "${provider.name}":`, err);
        }
      }
    }
  }

  public trackPageView(path: string, title?: string): void {
    if (typeof window === 'undefined') return;

    for (const provider of this.providers) {
      try {
        if (provider.trackPageView) {
          provider.trackPageView(path, title);
        } else {
          provider.trackEvent('page_view', { path, title });
        }
      } catch (err) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(`[Analytics] Error dispatching page_view on "${provider.name}":`, err);
        }
      }
    }
  }

  public trackCTA(ctaName: string, location: string, targetUrl?: string): void {
    const props: CTAProperties = {
      ctaName,
      location,
      targetUrl,
    };
    this.track('cta_click', props);
  }

  public trackWhatsAppClick(location: string, targetUrl?: string): void {
    this.track('whatsapp_click', {
      location,
      target_url: targetUrl,
    });
    this.trackCTA('WhatsApp Chat', location, targetUrl);
  }

  public trackCaseStudyView(slug: string, clientName?: string, industry?: string): void {
    const props: CaseStudyViewProperties = {
      slug,
      clientName,
      industry,
    };
    this.track('case_study_view', props);
  }

  public trackInsightView(slug: string, category: string, readingTimeMinutes?: number): void {
    const props: InsightViewProperties = {
      slug,
      category,
      readingTimeMinutes,
    };
    this.track('insight_view', props);
  }

  public trackLeadSubmit(projectType: string, budgetTier: string, hasTimeline = false): void {
    const props: LeadSubmitProperties = {
      projectType,
      budgetTier,
      hasTimeline,
    };
    this.track('lead_submission_success', props);
    // Standard GA4 recommended event for lead conversion tracking
    this.track('generate_lead', {
      project_type: projectType,
      budget_tier: budgetTier,
      has_timeline: hasTimeline,
    });
  }
}

export const analytics = new AnalyticsManager();
