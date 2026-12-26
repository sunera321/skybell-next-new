import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden grad-navy px-6 pb-24 pt-40 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-heading text-7xl font-extrabold text-orange-500 sm:text-8xl">404</p>
        <h1 className="mt-4 text-balance text-3xl font-bold sm:text-4xl">This page has gone offline</h1>
        <p className="mt-4 text-invert-muted">
          The link may be broken or the page may have moved. Try one of these instead, or{" "}
          <a href={site.phoneHref} className="font-semibold text-white underline underline-offset-4">
            call us on {site.phone}
          </a>
          .
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" icon="ArrowRight">Back to Home</Button>
          <Button href="/services" variant="outline-light">View Services</Button>
        </div>
        <p className="mt-8 text-sm text-invert-muted">
          Looking to get in touch?{" "}
          <Link href="/contact" className="font-semibold text-white hover:text-orange-500">
            Contact our team
          </Link>
        </p>
      </div>
    </section>
  );
}
