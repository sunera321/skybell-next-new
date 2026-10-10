import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CtaBanner from "@/components/CtaBanner";
import ProjectsGrid from "@/components/ProjectsGrid";
import { SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/Stagger";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Real infrastructure projects delivered by SkyBell across hospitality, logistics, commercial and residential sectors in Sri Lanka.",
};

const sectorChips = [
  { icon: "Hotel", label: "Hotels & Hospitality" },
  { icon: "Building", label: "Offices & SME Businesses" },
  { icon: "Home", label: "Apartments & Residential" },
  { icon: "Truck", label: "Logistics & Commercial" },
];

const highlights = [
  { icon: "Factory", title: "Multi-Sector Experience", desc: "Hospitality, logistics and commercial sector deployments completed successfully." },
  { icon: "Layers", title: "Full Solution Range", desc: "WiFi, fiber, CCTV, PABX and complete infrastructure solutions delivered end-to-end." },
  { icon: "CheckCheck", title: "Real Implementation Capability", desc: "Proven, structured project execution from design through to support." },
  { icon: "RotateCw", title: "Reliable Delivery", desc: "Consistent, standards-based installation and long-term reliability." },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        title="Proven, real-world implementation capability"
        desc="Experience across hospitality, logistics and commercial sectors — delivering WiFi, fiber, CCTV, PABX and complete infrastructure solutions."
      />

      <section className="px-6 pb-4 pt-20">
        <Reveal className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4">
          {sectorChips.map((s) => (
            <div key={s.label} className="flex items-center gap-2.5 rounded-full border border-grey-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900">
              <Icon name={s.icon} className="h-4.5 w-4.5 text-orange-600" />
              {s.label}
            </div>
          ))}
        </Reveal>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <ProjectsGrid />
        </div>
      </section>

      <section className="grad-navy px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            dark
            eyebrow="Project Highlights"
            eyebrowIcon="TrendingUp"
            title="Delivered with consistency, across every sector"
            className="mx-auto mb-14"
          />
          <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <StaggerItem key={h.title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7">
                  <Icon name={h.icon} className="mb-3.5 h-6 w-6 text-orange-500" />
                  <h4 className="mb-2 text-[0.98rem] font-semibold text-white">{h.title}</h4>
                  <p className="text-sm text-invert-muted">{h.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBanner
        title="Have a project in mind?"
        desc="Let's discuss your requirements and design a solution that fits."
        secondaryLabel="Start a Conversation"
      />
    </>
  );
}
