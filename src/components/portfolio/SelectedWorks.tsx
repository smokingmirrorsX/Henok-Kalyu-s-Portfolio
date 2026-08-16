"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "./types";
import { ProjectModal } from "./ProjectModal";

const categoryGradients: Record<string, string> = {
  Documentary: "linear-gradient(135deg, #0a1a1a 0%, #0d2626 50%, #0a1a1a 100%)",
  Commercial: "linear-gradient(135deg, #1a150a 0%, #26200d 50%, #1a150a 100%)",
  "Fashion Film": "linear-gradient(135deg, #1a0a1a 0%, #260d26 50%, #1a0a1a 100%)",
  "Music Video": "linear-gradient(135deg, #1a0a0a 0%, #260d0d 50%, #1a0a0a 100%)",
  Event: "linear-gradient(135deg, #0a1a0a 0%, #0d260d 50%, #0a1a0a 100%)",
  "Brand Film": "linear-gradient(135deg, #0a0a1a 0%, #0d0d26 50%, #0a0a1a 100%)",
  "Short Film": "linear-gradient(135deg, #151515 0%, #1e1e1e 50%, #151515 100%)",
};

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative cursor-pointer overflow-hidden rounded-lg"
      style={{ aspectRatio: "16/9", background: "#111" }}
      onClick={onClick}
    >
      {/* Thumbnail gradient */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background:
            categoryGradients[project.category] ||
            categoryGradients["Short Film"],
          filter: "grayscale(20%) brightness(0.9)",
        }}
      />\n      {/* Hover: remove grayscale, scale */}
      <div
        className="absolute inset-0 transition-all duration-700 group-hover:scale-105"
        style={{
          background:
            categoryGradients[project.category] ||
            categoryGradients["Short Film"],
          }}
      />\n      {/* Play icon on hover */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
          style={{ background: "rgba(201, 168, 76, 0.9)" }}
        >
          <Play className="w-5 h-5 ml-0.5" style={{ color: "#0A0A0A" }} />
        </div>
      </div>

      {/* Bottom overlay */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
        }}
      >
        <h3
          className="mb-1"
          style={{
            fontFamily: "var(--font-outfit)",
            fontSize: "20px",
            fontWeight: 600,
            color: "#FFF",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "11px",
            color: "#999",
            letterSpacing: "1px",
          }}
        >
          {project.year}
        </p>
      </div>
    </motion.div>
  );
}

export function SelectedWorks({ projects }: { projects: Project[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    null
  );

  // Show up to 6 featured/pinned first, then latest
  const displayProjects = projects
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return 0;
    })
    .slice(0, 6);

  return (
    <>
      <section id="works" className="py-24 md:py-32" ref={ref}>
        <div
          className="w-full"
          style={{
            padding: "0 clamp(24px, 5vw, 80px)",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-10">
              <span
                className="uppercase"
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "11px",
                  letterSpacing: "4px",
                  color: "#C9A84C",
                }}
              >
                ( 01 )
              </span>
              <span
                className="uppercase"
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "3px",
                  color: "#888",
                }}
              >
                Selected Works
              </span>
              <div
                className="flex-1"
                style={{
                  height: "1px",
                  background: "#222",
                }}
              />
            </div>
          </motion.div>

          {/* Grid - responsive with Tailwind classes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
