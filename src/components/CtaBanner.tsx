import Reveal from "./Reveal";
import { Button } from "./ui";
import { site } from "@/lib/data";
//ss
export default function CtaBanner({
  title,
  desc,
  primaryLabel = "WhatsApp Us",
  secondaryLabel = "Contact Us",
  secondaryHref = "/contact",
}: {
  title: string;
  desc: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-6 py-20">
      <Reveal>
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 overflow-hidden rounded-3xl grad-brand px-10 py-14 text-center text-white sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
            <p className="mt-2 text-white/90">{desc}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href={site.whatsapp} external variant="white" icon="MessageCircle" iconPosition="left">
              {primaryLabel}
            </Button>
            <Button href={secondaryHref} variant="outline-light">
              {secondaryLabel}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
