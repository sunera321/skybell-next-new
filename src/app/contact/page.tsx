import type { Metadata } from "next";
import { MapPin, Mail, Clock } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SectionHeading } from "@/components/ui";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SkyBell (Pvt) Ltd for a free consultation on networking, security, PABX, cloud and infrastructure solutions in Sri Lanka.",
};

const contactLines = [
  { icon: MapPin, label: "Office Address", value: site.address, href: undefined },
  { icon: Mail, label: "Email Us", value: site.email, href: `mailto:${site.email}` },
  { icon: WhatsAppIcon, label: "Call / WhatsApp", value: site.phone, href: site.phoneHref },
  { icon: Clock, label: "Working Hours", value: site.hours, href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Let's talk about your project"
        desc="Reach out for a free consultation — our team typically responds within one business day."
      />

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="h-full rounded-3xl grad-navy p-10 text-white">
              <h3 className="text-xl font-bold text-white">Get In Touch</h3>
              <p className="mt-2 mb-2 text-sm text-invert-muted">
                Contact us now for a price estimation, or to discuss your requirements with our solution engineers.
              </p>
              <div className="divide-y divide-white/10">
                {contactLines.map((line) => (
                  <div key={line.label} className="flex gap-4 py-4.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-500">
                      <line.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <strong className="mb-0.5 block text-sm text-white">{line.label}</strong>
                      {line.href ? (
                        <a href={line.href} className="text-sm text-invert-muted hover:text-white">{line.value}</a>
                      ) : (
                        <span className="text-sm text-invert-muted">{line.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex gap-2.5">
                <a href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp" className="flex h-10.5 w-10.5 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-500">
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                </a>
                <a href={`mailto:${site.email}`} aria-label="Email" className="flex h-10.5 w-10.5 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-500">
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
            <div className="mt-8 overflow-hidden rounded-3xl border border-grey-200 shadow-sm">
              <iframe
                src="https://www.google.com/maps?q=YMBA%20Building%2C%20Colombo%2008%2C%20Sri%20Lanka&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SkyBell office location map"
                className="h-85 w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-grey-50 px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            center
            eyebrow="FAQ"
            eyebrowIcon="CircleHelp"
            title="Frequently Asked Questions"
            className="mx-auto mb-12"
          />
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>
    </>
  );
}
