"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  // Detect slow connection or low-end device
  useEffect(() => {
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      const conn = (navigator as any).connection;
      if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
        setIsSlowConnection(true);
      }
    }
  }, []);

  // Disable animations for accessibility or slow connections
  if (shouldReduceMotion || isSlowConnection) {
    return <div className={className}>{children}</div>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2, margin: "-40px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
