export interface IndustryPainPoint {
  problem: string;
  solution: string;
  outcome: string;
}

export interface IndustryFAQ {
  question: string;
  answer: string;
}

export interface Industry {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  headline?: string;
  description: string;
  businessSummary?: string;
  typicalTimeline?: string;
  startingBudget?: string;
  idealFor?: string[];
  capabilities: string[];
  painPoints?: IndustryPainPoint[];
  recommendedSystems?: string[];
  useCases?: string[];
  relevantServiceSlugs?: string[];
  faqs?: IndustryFAQ[];
  caseStudyIds: string[];
  hasDirectExperience: boolean;
  featured: boolean;
  primarySector?: boolean; // Featured in the 9-industry directory & homepage finder
}
