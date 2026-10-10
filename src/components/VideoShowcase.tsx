import Reveal from "./Reveal";
import { Button } from "./ui";
import VideoBackground from "./VideoBackground";

export default function VideoShowcase({
  eyebrow,
  title,
  desc,
  ctaLabel,
  ctaHref,
  video = "/video/hero-smart-building.mp4",
  poster = "/video/hero-smart-building-poster.jpg",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  desc: string;
  ctaLabel: string;
  ctaHref: string;
  video?: string;
  poster?: string;
  align?: "left" | "right";
}) {
  return (
    <section className="relative isolate h-[70vh] min-h-[440px] overflow-hidden text-white">
      <VideoBackground src={video} poster={poster} />
      <div
        className="absolute inset-0"
        style={{
          background:
            align === "left"
              ? "linear-gradient(90deg, rgba(6,15,34,.92) 10%, rgba(6,15,34,.55) 55%, rgba(6,15,34,.35) 100%)"
              : "linear-gradient(270deg, rgba(6,15,34,.92) 10%, rgba(6,15,34,.55) 55%, rgba(6,15,34,.35) 100%)",
        }}
      />
      <div
        className={`relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 ${
          align === "right" ? "justify-end" : ""
        }`}
      >
        <Reveal className="max-w-lg">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em]">
            {eyebrow}
          </span>
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-4 text-invert-muted">{desc}</p>
          <Button href={ctaHref} variant="white" icon="ArrowRight" className="mt-8">
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
