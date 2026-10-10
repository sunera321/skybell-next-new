import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Reveal from "@/components/Reveal";
import { SectionHeading, Button } from "@/components/ui";
import { CircleCheck, ShieldHalf } from "lucide-react";
import { projects, allBrands } from "@/lib/data";
import VideoBackground from "@/components/VideoBackground";

// Dynamically import below-fold components for faster initial load
const WhyChooseGrid = dynamic(() => import("@/components/WhyChooseGrid"), {
  loading: () => <div className="h-96 bg-grey-50" />,
  ssr: true,
});

const ServiceTeaserGrid = dynamic(() => import("@/components/ServiceTeaserGrid"), {
  loading: () => <div className="h-96 bg-white" />,
  ssr: true,
});

const VideoShowcase = dynamic(() => import("@/components/VideoShowcase"), {
  loading: () => <div className="h-96 bg-navy-900" />,
  ssr: true,
});

const ProjectCard = dynamic(() => import("@/components/ProjectCard"), {
  loading: () => <div className="h-80 bg-white rounded-2xl animate-pulse" />,
  ssr: true,
});

const Marquee = dynamic(() => import("@/components/Marquee"), {
  loading: () => <div className="h-16 bg-white" />,
  ssr: true,
});

const CtaBanner = dynamic(() => import("@/components/CtaBanner"), {
  loading: () => <div className="h-64 bg-navy-900" />,
  ssr: true,
});

const aboutPoints = [
  "Reliable and trusted for consistent, high-quality service",
  "Proudly Sri Lankan-owned with local, personalised support",
  "Customised solutions tailored to your goals and budget",
  "Standards-based delivery from design to after-sales support",
];

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />

      {/* ABOUT TEASER */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="About SkyBell"
              eyebrowIcon="Building2"
              title="A trusted infrastructure partner, built for growing businesses"
              desc="SkyBell (Pvt) Ltd is a leading IT, Networking & ELV service provider in Sri Lanka. We specialise in delivering innovative, seamless solutions that enhance connectivity, security and efficiency — spanning IT infrastructure, networking and Extra-Low Voltage (ELV) systems."
            />
            <ul className="mt-6 space-y-3.5">
              {aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 font-medium text-navy-800">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  {point}
                </li>
              ))}
            </ul>
            <Button href="/about" variant="outline-dark" icon="ArrowRight" className="mt-8">
              Learn More About Us
            </Button>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/20">
              <VideoBackground src="/video/hero-smart-building.mp4" poster="/video/hero-smart-building-poster.jpg" />
              <div className="absolute bottom-5 left-5 flex max-w-64 items-center gap-3 rounded-2xl bg-navy-950/80 px-5 py-3.5 text-sm text-white backdrop-blur-sm">
                <ShieldHalf className="h-6 w-6 shrink-0 text-orange-500" />
                Secure, monitored &amp; future-ready infrastructure design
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
            title="Excellence, delivered consistently"
            desc="We combine technical depth with a genuine commitment to service — every project is built to last and backed by real support."
            className="mx-auto mb-14"
          />
          <WhyChooseGrid />
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Our Services"
            eyebrowIcon="LayoutGrid"
            title="Comprehensive solutions, engineered for reliability"
            desc="From core network infrastructure to smart digital solutions — discover our full range of expert services."
            className="mx-auto mb-14"
          />
          <ServiceTeaserGrid />
          <Reveal className="mt-12 text-center">
            <Button href="/services" icon="ArrowRight">View All Services</Button>
          </Reveal>
        </div>
      </section>

      <VideoShowcase
        eyebrow="Smart Infrastructure"
        title="Technology in motion — built for real businesses"
        desc="From connected offices to secure hospitality networks, we design infrastructure that keeps your business running, protected and future-ready."
        ctaLabel="Explore Our Services"
        ctaHref="/services"
      />

      {/* PROJECTS TEASER */}
      <section className="bg-grey-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Selected Projects"
            eyebrowIcon="Briefcase"
            title="Trusted across hospitality, logistics & commercial sectors"
            desc="A snapshot of real deployments delivered by our team."
            className="mx-auto mb-14"
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.slice(0, 4).map((p) => (
              <Reveal key={p.client}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Button href="/projects" variant="outline-dark" icon="ArrowRight">View All Projects</Button>
          </Reveal>
        </div>
      </section>

      {/* BRANDS */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            center
            eyebrow="Technology Partners"
            eyebrowIcon="Star"
            title="Trusted global brands we work with"
            className="mx-auto mb-12"
          />
          <Marquee items={allBrands} />
        </div>
      </section>

      <CtaBanner
        title="Ready to upgrade your infrastructure?"
        desc="Talk to our solution engineers today — get a free, no-obligation consultation."
      />
    </>
  );
}
