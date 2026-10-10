import Image from "next/image";
import Icon from "./Icon";
import { MapPin } from "lucide-react";
import { sectorImages, type Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-grey-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-navy-900/10">
      <div className="relative h-36 overflow-hidden">
        <Image
          src={sectorImages[project.sector]}
          alt={project.sector}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(6,15,34,.15) 0%, rgba(6,15,34,.55) 100%)" }}
        />
        <div className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-sm">
          <Icon name={project.icon} className="h-5 w-5" />
        </div>
      </div>
      <div className="p-6">
        <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-blue-600">
          {project.tag}
        </span>
        <h3 className="mb-1 text-base font-semibold text-navy-900">{project.client}</h3>
        <p className="mb-2.5 flex items-center gap-1.5 text-sm text-ink-muted">
          <MapPin className="h-3.5 w-3.5" /> {project.location}
        </p>
        <p className="text-sm text-ink-muted">{project.scope}</p>
      </div>
    </div>
  );
}
