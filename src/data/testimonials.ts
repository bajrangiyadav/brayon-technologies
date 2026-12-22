export interface TestimonialItem {
  id: string;
  name: string;
  business: string;
  role?: string;
  feedback: string;
  liveUrl?: string;
}

/**
 * Add only approved, verifiable client testimonials here.
 * When this array is empty, the TestimonialsSection automatically hides itself.
 */
export const testimonials: TestimonialItem[] = [];
