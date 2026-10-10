"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function Marquee({ items }: { items: string[] }) {
  const shouldReduceMotion = useReducedMotion();
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "connection" in navigator) {
      const conn = (navigator as any).connection;

      if (
        conn?.effectiveType === "slow-2g" ||
        conn?.effectiveType === "2g"
      ) {
        setIsSlowConnection(true);
      }
    }
  }, []);

  const doubled = [...items, ...items];

  // Disable animation for accessibility or slow connections
  const animationClass =
    shouldReduceMotion || isSlowConnection ? "" : "animate-marquee";

  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max ${animationClass} gap-4 hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center whitespace-nowrap rounded-full border border-grey-200 bg-white px-6 py-3 text-sm font-semibold text-navy-800 shadow-sm"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}