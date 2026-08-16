"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Camera } from "lucide-react";

const categories = [
  "All",
  "Commercial",
  "Documentary",
  "Narrative",
  "Music Video",
  "Brand",
];

const projects = [
  {
    id: 1,
    title: "Golden Hour",
    category: "Commercial",
    client: "Nike",
    year: "2025",
    description: "A cinematic brand film capturing athletes at the magic hour, shot on ARRI Alexa Mini LF.",
    gradient: "from-amber-900/40 via-stone-900/60 to-yellow-950/40",
    accent: "bg-amber-500/20",
  },
  {
    id: 2,
    title: "Beneath the Surface",
    category: "Documentary",
    client: "Netflix",
    year: "2024",
    description: "An intimate documentary exploring ocean conservation along the Pacific coast.",
    gradient: "from-teal-900/40 via-cyan-950/60 to-blue-950/40",
    accent: "bg-teal-500/20",
  },
  {
    id: 3,
    title: "Neon Dreams",
    category: "Music Video",
    client: "Universal Music",
    year: "2025",
    description: "A visual journey through Tokyo nightlife, blending practical effects with LED art.",
    gradient: "from-fuchsia-900/40 via-purple-950/60 to-pink-950/40",
    accent: "bg-fuchsia-500/20",
  },
  {
    id: 4,
    title: "The Last Frontier",
    category: "Narrative",
    client: "A24",
    year: "2024",
    description: "A short narrative film about solitude and self-discovery in the Alaskan wilderness.",
    gradient: "from-emerald-900/40 via-green-950/60 to-lime-950/40",
    accent: "bg-emerald-500/20",
  },
  {
    id: 5,
    title: "Velocity",
    category: "Commercial",
    client: "Porsche",
    year: "2025",
    description: "High-speed automotive cinematography showcasing the new Porsche 911 GT3 RS.",
    gradient: "from-red-900/40 via-rose-950/60 to-orange-950/40",
    accent: "bg-red-500/20",
  },
  {
    id: 6,
    title: "Woven",
    category: "Brand",
    client: "Ikea",
    year: "2024",
    description: "A brand story exploring the intersection of Scandinavian design and modern living.",
    gradient: "from-sky-900/40 via-indigo-950/60 to-violet-950/40",
    accent: "bg-sky-500/20",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-colors duration-500">
        {/* Thumbnail area */}
        <div
          className={`relative aspect-[4/3] bg-gradient-to-br ${project.gradient} overflow-hidden`}
        >
          <div className={`absolute inset-0 ${project.accent}`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_30%,_rgba(0,0,0,0.4)_100%)]" />

          {/* Camera icon in center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Camera className="w-10 h-10 text-white/20 group-hover:text-white/40 transition-colors duration-500" />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ArrowUpRight className="w-5 h-5 text-primary-foreground" />
            </motion.div>
          </div>

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full bg-background/70 backdrop-blur-sm text-[10px] tracking-wider uppercase text-foreground/80 font-medium">
              {project.category}
            </span>
          </div>

          {/* Year badge */}
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 rounded-full bg-background/70 backdrop-blur-sm text-[10px] tracking-wider text-muted-foreground font-mono">
              {project.year}
            </span>
          </div>
        </div>

        {/* Info area */}
        <div className="p-5 bg-card">
          <h3 className="text-lg font-semibold tracking-tight group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 font-medium">
            {project.client}
          </p>
          <p className="text-sm text-muted-foreground/70 mt-2 leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
            Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 tracking-tight">
            SELECTED WORK
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
            A curated collection of my favorite projects spanning commercial
            work, documentaries, narrative films, and creative collaborations.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
