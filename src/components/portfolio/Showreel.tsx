"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Volume2 } from "lucide-react";

export function Showreel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="showreel" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
            Featured
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 tracking-tight">
            SHOWREEL 2025
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group cursor-pointer rounded-2xl overflow-hidden aspect-video bg-card border border-border"
        >
          {/* Cinematic gradient background simulating a video frame */}
          <div className="absolute inset-0 bg-gradient-to-br from-card via-secondary to-card">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.1)_0%,_transparent_70%)]" />
          </div>

          {/* Fake film frame elements */}
          <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
            <div className="w-3 h-3 rounded-full bg-destructive/80" />
            <span className="text-xs text-muted-foreground font-mono">REC 00:00:00</span>
          </div>
          <div className="absolute top-4 right-4 z-10">
            <div className="px-2 py-1 rounded bg-background/80 text-xs text-muted-foreground font-mono">
              4K 24fps
            </div>
          </div>

          {/* Center play button */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-20 h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-colors duration-300"
            >
              <Play className="w-8 h-8 text-primary-foreground ml-1" />
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/80 to-transparent z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-muted-foreground" />
                <div className="w-32 h-1 rounded-full bg-secondary overflow-hidden">
                  <div className="w-0 h-full bg-primary rounded-full" />
                </div>
              </div>
              <span className="text-xs text-muted-foreground font-mono">2:47</span>
            </div>
          </div>

          {/* Cinematic letterbox bars */}
          <div className="absolute top-0 left-0 right-0 h-[8%] bg-black/60 z-20" />
          <div className="absolute bottom-0 left-0 right-0 h-[8%] bg-black/60 z-20" />
        </motion.div>
      </div>
    </section>
  );
}
