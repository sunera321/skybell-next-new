import { stats } from "@/lib/data";
import Counter from "./Counter";
import { StaggerGroup, StaggerItem } from "./Stagger";

export default function StatsBar() {
  return (
    <section className="bg-navy-900 py-10">
      <StaggerGroup className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center sm:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label}>
            <div className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-sm text-invert-muted">{s.label}</div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
