import type { Metadata } from "next";
import { Target, Eye, ShieldCheck, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import WhyChooseGrid from "@/components/WhyChooseGrid";
import CtaBanner from "@/components/CtaBanner";
import VideoBackground from "@/components/VideoBackground";
import Icon from "@/components/Icon";
import { SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/Stagger";
import { capabilities, provinces, brandGroups } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SkyBell (Pvt) Ltd — Sri Lanka's infrastructure solutions partner for IT, networking, ELV and smart digital solutions, with a skilled technical team and island-wide coverage.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        title="Bridging technology and excellence"
        desc="SkyBell (Pvt) Ltd is a leading IT, Networking & ELV service provider in Sri Lanka, committed to delivering reliable, scalable and high-quality infrastructure solutions."
      />

      {/* STORY */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Our Story"
              eyebrowIcon="BookOpen"
              title="An infrastructure solutions partner built for micro & growing businesses"
              desc="We specialise in delivering innovative and seamless solutions that enhance connectivity, security and efficiency for businesses of every size. Our expertise spans IT infrastructure, networking and Extra-Low Voltage (ELV) systems — backed by an end-to-end delivery model that takes every project from design, through implementation, to ongoing support."
            />
            <p className="mt-4 text-ink-muted">
              We proudly serve SME clients, commercial environments, hospitality operators and residential
              infrastructure projects across Sri Lanka, combining hands-on field expertise with the latest
              technology from globally trusted brands.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <h3 className="mb-1.5 flex items-center gap-2 text-base font-semibold text-navy-900">
                  <Target className="h-4.5 w-4.5 text-blue-600" /> Our Mission
                </h3>
                <p className="text-sm text-ink-muted">
                  To deliver reliable, scalable and high-quality infrastructure solutions as a trusted long-term
                  partner for our clients.
                </p>
              </div>
              <div>
                <h3 className="mb-1.5 flex items-center gap-2 text-base font-semibold text-navy-900">
                  <Eye className="h-4.5 w-4.5 text-blue-600" /> Our Vision
                </h3>
                <p className="text-sm text-ink-muted">
                  To be Sri Lanka&apos;s most trusted name in connected, secure and intelligent business
                  infrastructure.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/20">
              <VideoBackground src="/video/Support.mp4" poster="/video/Support-poster.jpg" />
              <div className="absolute bottom-5 left-5 flex max-w-72 items-center gap-3 rounded-2xl bg-navy-950/80 px-5 py-3.5 text-sm text-white backdrop-blur-sm">
                <ShieldCheck className="h-6 w-6 shrink-0 text-orange-500" />
            
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-grey-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Why Choose Us"
            eyebrowIcon="Star"
            title="Choose a partner that delivers results"
            desc="We're chosen for our commitment to excellence, personalised solutions, and a track record of exceeding expectations."
            className="mx-auto mb-14"
          />
          <WhyChooseGrid />
        </div>
      </section>

      {/* TECHNICAL CAPABILITY */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Field Operations"
            eyebrowIcon="Wrench"
            title="Technical capability you can rely on"
            desc="A skilled team, structured deployment process, and dependable ongoing support."
            className="mx-auto mb-14"
          />
          <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {capabilities.map((c) => (
              <StaggerItem key={c.title}>
                <div className="h-full rounded-2xl border border-grey-200 bg-white p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-navy-900">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{c.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* COVERAGE */}
      <section className="bg-grey-50 px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Regional Coverage"
              eyebrowIcon="MapPinned"
              title="Island-wide operational reach"
              desc="Our field teams actively serve clients across five provinces, with support for SMEs, commercial environments, hospitality operators and residential infrastructure projects."
            />
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {provinces.map((p) => (
                <div key={p} className="flex items-center gap-3 rounded-xl border border-grey-200 bg-white px-4.5 py-4">
                  <MapPin className="h-4.5 w-4.5 shrink-0 text-blue-600" />
                  <span className="text-sm font-semibold text-navy-900">{p}</span>
                </div>
              ))}
            </div>
          </Reveal>
           <Reveal delay={0.1}>
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/20">
              <VideoBackground src="/video/Sl_map.mp4" poster="/video/Sl_map-poster.jpg" />
              <div className="absolute bottom-5 left-5 flex max-w-72 items-center gap-3 rounded-2xl bg-navy-950/80 px-5 py-3.5 text-sm text-white backdrop-blur-sm">
                <ShieldCheck className="h-6 w-6 shrink-0 text-orange-500" />
               
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BRANDS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Technologies We Work With"
            eyebrowIcon="Cpu"
            title="Backed by globally trusted brands"
            className="mx-auto mb-14"
          />
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {brandGroups.map((group) => (
              <Reveal key={group.label}>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-ink-muted">{group.label}</h4>
                <div className="flex flex-wrap gap-2.5">
                  {group.brands.map((b) => (
                    <span key={b} className="rounded-full border border-grey-200 bg-white px-4 py-2 text-sm font-semibold text-navy-800">
                      {b}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's build something reliable together"
        desc="Focused on long-term collaboration and service quality — talk to us today."
      />
    </>
  );
}
