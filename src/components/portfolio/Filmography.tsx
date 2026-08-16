"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import type { Project } from "./types";
import { ProjectModal } from "./ProjectModal";

export function Filmography({ projects }: { projects: Project[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    null
  );

  // Sort by year descending, then order
  const sorted = [...projects].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return a.order - b.order;
  });

  // Stats
  const totalProjects = projects.length;
  const categories = new Set(projects.map((p) => p.category)).size;
  const years = new Set(projects.map((p) => p.year)).size;

  return (
    <>
      <section id="filmography" className="py-24 md:py-32" ref={ref}>
        <div
          style={{
            padding: "0 clamp(24px, 5vw, 80px)",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="flex items-center gap-4 mb-16"
          >
            <span
              className="uppercase"
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "11px",
                letterSpacing: "4px",
                color: "#C9A84C",
              }}
            >
              ( 02 )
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
              Filmography
            </span>
            <div
              className="flex-1"
              style={{ height: "1px", background: "#222" }}
            />
          </motion.div>

          {/* Timeline layout - responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16">
            {/* Sticky left column - Stats */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="hidden lg:block sticky top-[120px] h-fit pr-0 lg:pr-10"
            >
              <div className="mb-12">
                <div
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    fontSize: "48px",
                    fontWeight: 300,
                    color: "#C9A84C",
                    lineHeight: 1,
                  }}
                >
                  {totalProjects}+
                </div>
                <p
                  className="uppercase mt-2"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "12px",
                    letterSpacing: "2px",
                    color: "#666",
                  }}
                >
                  Projects
                </p>
              </div>

              <div className="mb-12">
                <div
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    fontSize: "48px",
                    fontWeight: 300,
                    color: "#C9A84C",
                    lineHeight: 1,
                  }}
                >
                  {categories}
                </div>
                <p
                  className="uppercase mt-2"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "12px",
                    letterSpacing: "2px",
                    color: "#666",
                  }}
                >
                  Categories
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "var(--font-fraunces)",
                    fontSize: "48px",
                    fontWeight: 300,
                    color: "#C9A84C",
                    lineHeight: 1,
                  }}
                >
                  {years}+
                </div>
                <p
                  className="uppercase mt-2"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "12px",
                    letterSpacing: "2px",
                    color: "#666",
                  }}
                >
                  Years Active
                </p>
              </div>
            </motion.div>

            {/* Right column - Timeline entries */}
            <div
              style={{
                borderLeft: "1px solid #222",
                paddingLeft: "40px",
              }}
            >
              {sorted.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 * Math.min(index, 8),
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="cursor-pointer group mb-12 last:mb-0"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="flex items-start gap-3 -ml-[calc(40px+5px)]">
                    {/* Gold dot */}
                    <div
                      className="w-2 h-2 rounded-full mt-2 shrink-0"
                      style={{
                        background: project.isFeatured
                          ? "#C9A84C"
                          : "#444",
                        transition: "background 0.3s",
                      }}
                    />
                  </div>

                  <div className="pl-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        style={{
                          fontFamily: "var(--font-dm-mono)",
                          fontSize: "12px",
                          color: "#C9A84C",
                          letterSpacing: "1px",
                        }}
                      >
                        {project.year}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded"
                        style={{
                          fontFamily: "var(--font-dm-mono)",
                          fontSize: "10px",
                          letterSpacing: "1px",
                          color: "#888",
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid #222",
                        }}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3
                      className="group-hover:text-white transition-colors"
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "24px",
                        fontWeight: 600,
                        color: "#DDD",
                        marginBottom: "8px",
                        lineHeight: 1.3,
                      }}
                    >
                      {project.title}
                    </h3>

                    <p
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "15px",
                        fontStyle: "italic",
                        color: "#888",
                        marginBottom: "8px",
                      }}
                    >
                      {project.role}
                      {project.clientName ? ` — ${project.clientName}` : ""}
                    </p>

                    <p
                      style={{
                        fontFamily: "var(--font-outfit)",
                        fontSize: "14px",
                        color: "#666",
                        lineHeight: 1.6,
                        maxWidth: "500px",
                      }}
                    >
                      {project.description?.length > 120
                        ? project.description.slice(0, 120) + "..."
                        : project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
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
