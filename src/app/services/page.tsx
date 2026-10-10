import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CtaBanner from "@/components/CtaBanner";
import ProcessSteps from "@/components/ProcessSteps";
import VideoShowcase from "@/components/VideoShowcase";
import { SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/Stagger";
import { serviceCategories, valueProps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SkyBell's full range of services: networking, CCTV & security, PABX & telecom, cloud, custom software, AI & automation, and specialized solutions including solar, UPS repair, GPS tracking and agricultural technology.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumb="Services"
        title="Our Area of Expertise"
        desc="Delivering specialised solutions across a wide range of industries, backed by deep knowledge, hands-on experience and a customer-first approach."
      />

      {/* VALUE STRIP */}
      <section className="px-6 pb-4 pt-20">
        <StaggerGroup className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {valueProps.map((v) => (
            <StaggerItem key={v.title}>
              <div className="flex gap-4 rounded-2xl border border-grey-200 bg-white p-5">
                <Icon name={v.icon} className="mt-0.5 h-6 w-6 shrink-0 text-blue-600" />
                <div>
                  <h4 className="mb-1 text-sm font-semibold text-navy-900">{v.title}</h4>
                  <p className="text-[0.85rem] text-ink-muted">{v.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* CATEGORIES */}
      <section className="bg-grey-50 px-6 py-24">
        <div className="mx-auto max-w-7xl space-y-20">
          {serviceCategories.map((cat) => (
            <div key={cat.title}>
              {cat.image ? (
                <Reveal className="relative mb-8 h-56 overflow-hidden rounded-3xl sm:h-64">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1152px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(6,15,34,.92) 15%, rgba(6,15,34,.55) 55%, rgba(6,15,34,.15) 100%)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center gap-4.5 px-8">
                    <div className="flex h-14.5 w-14.5 shrink-0 items-center justify-center rounded-2xl grad-sky text-white">
                      <Icon name={cat.icon} className="h-6.5 w-6.5" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{cat.title}</h2>
                      <p className="text-sm text-invert-muted">{cat.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ) : (
                <Reveal className="mb-8 flex items-center gap-4.5">
                  <div className="flex h-14.5 w-14.5 shrink-0 items-center justify-center rounded-2xl grad-sky text-white">
                    <Icon name={cat.icon} className="h-6.5 w-6.5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-navy-900">{cat.title}</h2>
                    <p className="text-sm text-ink-muted">{cat.desc}</p>
                  </div>
                </Reveal>
              )}
              <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {cat.items.map((item) => (
                  <StaggerItem key={item.title}>
                    <div className="group flex gap-4 rounded-2xl border border-grey-200 bg-white p-5.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-900/5">
                      <Icon name={item.icon} className="mt-0.5 h-6 w-6 shrink-0 text-blue-600 transition-transform duration-300 group-hover:scale-110" />
                      <div>
                        <h4 className="mb-1.5 text-[0.98rem] font-semibold text-navy-900">{item.title}</h4>
                        <p className="text-sm text-ink-muted">{item.desc}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          ))}
        </div>
      </section>

      <VideoShowcase
        eyebrow="Software & AI"
        title="Beyond infrastructure — software and AI that move your business forward"
        desc="From custom-built software and mobile apps to AI chatbots, voice assistants and workflow automation — we build the digital tools that keep you ahead."
        ctaLabel="Talk to Our Team"
        ctaHref="/contact"
        video="/video/software-ai.mp4"
        poster="/video/software-ai-poster.jpg"
        align="right"
      />

      {/* PROCESS */}
      <section className="grad-navy px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            dark
            eyebrow="Our Process"
            eyebrowIcon="Route"
            title="End-to-end delivery, every time"
            desc="Scalable solutions tailored for SME customers, delivered through a proven three-step process."
            className="mx-auto mb-16"
          />
          <ProcessSteps />
        </div>
      </section>

      <CtaBanner
        title="Not sure which solution fits your business?"
        desc="Tell us what you need — we'll recommend the right solution for your budget and goals."
        primaryLabel="WhatsApp Us"
        secondaryLabel="Get a Free Quote"
      />
    </>
  );
}
