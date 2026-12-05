"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { projects } from "../lib/projects";
import ProjectCard from "./project-card";

const categories = ["All", ...new Set(projects.map((project) => project.category))];

export default function WorkGallery() {
  const [category, setCategory] = useState("All");
  const shown = projects.filter((p) => category === "All" || p.category === category);

  return (
    <MotionConfig reducedMotion="user">
      <div className="filters" role="group" aria-label="Filter projects by type">
        {categories.map((name) => (
          <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown.length} projects shown
      </p>
      <div className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
