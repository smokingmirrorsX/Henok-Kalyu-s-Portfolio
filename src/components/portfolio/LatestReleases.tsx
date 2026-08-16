"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Play, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "./types";
import { CATEGORY_GRADIENTS } from "./types";
import { Button } from "@/components/ui/button";

interface Props {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export function LatestReleases({ projects, onSelect }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (projects.length === 0) return null;

  return (
    <section id="latest" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-end justify-between mb-10"
      >
        <div>
          <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">
            Fresh Off the Edit
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Latest Releases
          </h2>
        </div>
        <a
          href="#projects"
          className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          View All <ArrowRight className="size-4" />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            onClick={() => onSelect(project)}
            className="group relative cursor-pointer rounded-lg overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300"
          >
            <div
              className={cn(
                "relative aspect-video bg-gradient-to-br",
                CATEGORY_GRADIENTS[project.category] ||
                  "from-stone-900/60 via-zinc-900/80 to-neutral-950/60"
              )}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/30 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <Play className="size-5 text-primary fill-primary ml-0.5" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-[10px]">
                  {project.category}
                </Badge>
                <span className="text-xs text-muted-foreground">{project.year}</span>
              </div>
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 truncate">
                {project.clientName}{project.role && ` · ${project.role}`}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="sm:hidden mt-8 text-center">
        <a href="#projects">
          <Button variant="outline" size="sm">
            View All Projects <ArrowRight className="size-4 ml-1" />
          </Button>
        </a>
      </div>
    </section>
  );
}
