"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { projects, type Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";
import clsx from "clsx";

const sectors: (Project["sector"] | "All")[] = ["All", "Hospitality", "Logistics", "Commercial", "Residential"];

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<(typeof sectors)[number]>("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.sector === filter);

  return (
    <div>
      <LayoutGroup>
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {sectors.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={clsx(
                "relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                filter === s ? "text-white" : "text-navy-800 hover:bg-grey-100"
              )}
            >
              {filter === s && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full grad-brand"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{s}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.client}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
