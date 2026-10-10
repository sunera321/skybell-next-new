import { homeServices } from "@/lib/data";
import Icon from "./Icon";
import { StaggerGroup, StaggerItem } from "./Stagger";
import clsx from "clsx";

const toneClasses: Record<string, string> = {
  blue: "bg-blue-100 text-blue-600",
  red: "bg-red-500/10 text-red-500",
  green: "bg-green-500/10 text-green-500",
  orange: "bg-orange-500/10 text-orange-600",
  purple: "bg-purple-500/10 text-purple-600",
  teal: "bg-teal-500/10 text-teal-600",
};

export default function ServiceTeaserGrid() {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {homeServices.map((s) => (
        <StaggerItem key={s.title}>
          <div className="group relative h-full overflow-hidden rounded-2xl border border-grey-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10">
            <div className={clsx("mb-5 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110", toneClasses[s.tone])}>
              <Icon name={s.icon} className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-navy-900">{s.title}</h3>
            <p className="text-sm text-ink-muted">{s.desc}</p>
            <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-blue-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Learn more <Icon name="ArrowRight" className="h-3.5 w-3.5" />
            </div>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
