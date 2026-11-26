"use client";

/**
 * PageTransition — wraps page content with a short cross-fade + slide.
 * Uses Framer Motion's AnimatePresence is not needed here since Next.js
 * App Router handles route changes; we just animate the mount of each page.
 */

import { motion, useReducedMotion } from "framer-motion";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return <>{children}</>;
}
