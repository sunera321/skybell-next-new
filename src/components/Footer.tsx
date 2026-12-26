import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { site, navLinks } from "@/lib/data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grad-navy pt-20 text-invert-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="SkyBell logo" width={40} height={40} className="h-10 w-auto" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-xl font-extrabold text-white">
                  Sky<span className="text-orange-500">Bell</span>
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-invert-muted">
                  {site.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm">
              Sri Lanka&apos;s trusted IT, Manage WiFi Solution, Networking &amp; ELV solutions partner — delivering reliable, scalable
              infrastructure for SMEs and enterprise clients island-wide.
            </p>
            <div className="mt-6 flex gap-2.5">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-500"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-500"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold text-white">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="transition-colors hover:text-white">Networking Solutions</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">CCTV &amp; Security</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">PABX &amp; Telecom</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Smart Automation</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Cloud &amp; IT Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-semibold text-white">Contact Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <a href={site.phoneHref} className="hover:text-white">{site.phone}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-6 text-xs">
          <span>&copy; {year} {site.legalName}. All Rights Reserved.</span>
          <span>Designed &amp; built for {site.legalName}</span>
        </div>
      </div>
    </footer>
  );
}
