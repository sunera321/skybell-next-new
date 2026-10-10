import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Reveal from "./Reveal";

export default function PageHero({
  crumb,
  title,
  desc,
}: {
  crumb: string;
  title: string;
  desc: string;
}) {
  return (
    <section className="relative overflow-hidden grad-navy pb-20 pt-40 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(600px 300px at 85% 0%, rgba(33,150,216,.25), transparent 60%), radial-gradient(500px 260px at 10% 100%, rgba(245,165,36,.16), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-4 flex items-center gap-2 text-sm text-invert-muted">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span>{crumb}</span>
          </div>
          <h1 className="max-w-2xl text-balance text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-xl text-lg text-invert-muted">{desc}</p>
        </Reveal>
      </div>
    </section>
  );
}
