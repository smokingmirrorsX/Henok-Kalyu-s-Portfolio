"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "./types";
import { CATEGORY_GRADIENTS } from "./types";

interface Props {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export function FeaturedWork({ projects, onSelect }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (projects.length === 0) return null;

  return (
    <section id="featured" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">
          Selected Work
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          Featured Projects
        </h2>
        <p className="text-muted-foreground max-w-lg mb-10">
          A curated selection of my finest cinematic work across various genres
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.slice(0, 6).map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onClick={() => onSelect(project)}
            className="group relative cursor-pointer rounded-lg overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300"
          >
            {/* Gradient thumbnail */}
            <div className={cn(
              "relative aspect-video bg-gradient-to-br",
              CATEGORY_GRADIENTS[project.category] || "from-stone-900/60 via-zinc-900/80 to-neutral-950/60"
            )}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              {/* Play icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-14 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/30 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <Play className="size-6 text-primary fill-primary ml-0.5" />
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-[10px]">
                  {project.category}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {project.year}
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 truncate">
                {project.clientName && `${project.clientName}`}
                {project.clientName && project.role && " · "}
                {project.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
