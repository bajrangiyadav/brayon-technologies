import React from "react";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

/**
 * Lightweight zero-JS wrapper that keeps content immediately visible (opacity: 1)
 * on initial SSR paint so above-the-fold LCP is never blocked by animation hydration.
 */
export function FadeUp({
  children,
  className = "",
}: FadeUpProps) {
  return <div className={className}>{children}</div>;
}

export default FadeUp;
