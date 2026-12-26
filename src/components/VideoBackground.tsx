"use client";

import { useEffect, useRef } from "react";
import clsx from "clsx";

export default function VideoBackground({
  src,
  poster,
  className,
  overlayClassName,
}: {
  src: string;
  poster: string;
  className?: string;
  overlayClassName?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Respect "reduce motion" and data-saver: keep the still poster image only
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (prefersReduced || saveData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05, rootMargin: "50px" } // Start loading before entering viewport
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={clsx("absolute inset-0", className)}>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        poster={poster}
        className="h-full w-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className={overlayClassName} />
    </div>
  );
}
