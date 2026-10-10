import { whyChooseUs } from "@/lib/data";
import Icon from "./Icon";
import { StaggerGroup, StaggerItem } from "./Stagger";

export default function WhyChooseGrid() {
  return (
    <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {whyChooseUs.map((item) => (
        <StaggerItem key={item.title}>
          <div className="group h-full rounded-2xl border border-grey-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-xl hover:shadow-navy-900/10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl grad-brand text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Icon name={item.icon} className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-navy-900">{item.title}</h3>
            <p className="text-sm text-ink-muted">{item.desc}</p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
