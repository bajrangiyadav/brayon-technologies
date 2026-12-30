import React from "react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * Lightweight zero-JS wrapper that keeps content immediately visible (opacity: 1)
 * on initial SSR paint to prevent delayed LCP and reduce initial JS bundle size.
 */
export function FadeIn({
  children,
  className = "",
}: FadeInProps) {
  return <div className={className}>{children}</div>;
}

export default FadeIn;
