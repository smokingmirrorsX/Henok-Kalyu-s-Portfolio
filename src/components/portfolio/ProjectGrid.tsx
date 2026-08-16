"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "./types";
import { CATEGORY_GRADIENTS } from "./types";

const PAGE_SIZE = 9;

interface Props {
  projects: Project[];
  categories: string[];
  onSelect: (project: Project) => void;
}

export function ProjectGrid({ projects, categories, onSelect }: Props) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-primary text-sm tracking-[0.3em] uppercase mb-2">
          Full Archive
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10">
          All Projects
        </h2>
      </motion.div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        <Badge
          variant={activeCategory === "All" ? "default" : "outline"}
          className="cursor-pointer text-xs px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors"
          onClick={() => {
            setActiveCategory("All");
            setVisibleCount(PAGE_SIZE);
          }}
        >
          All
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="cursor-pointer text-xs px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={() => {
              setActiveCategory(cat);
              setVisibleCount(PAGE_SIZE);
            }}
          >
            {cat}
          </Badge>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            layout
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
                <span className="text-xs text-muted-foreground">
                  {project.year}
                </span>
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

      {hasMore && (
        <div className="text-center mt-10">
          <Button
            variant="outline"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load More
            <ChevronDown className="size-4 ml-1" />
          </Button>
        </div>
      )}

      {filtered.length === 0 && (
        <p className="text-center text-muted-foreground py-16">
          No projects found in this category.
        </p>
      )}
    </section>
  );
}
