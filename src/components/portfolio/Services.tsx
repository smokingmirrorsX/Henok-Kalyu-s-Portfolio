"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Camera,
  Clapperboard,
  Palette,
  Plane,
  Mic,
  MonitorPlay,
} from "lucide-react";

const services = [
  {
    icon: Camera,
    title: "Cinematography",
    description:
      "Expert camera operation with ARRI, RED, and Sony cinema cameras. From Steadicam to gimbal, I bring technical mastery and creative vision to every shot.",
    features: ["ARRI Alexa Mini LF", "RED V-Raptor", "Sony Venice 2"],
  },
  {
    icon: Clapperboard,
    title: "Directing",
    description:
      "From concept to final cut, I direct projects with a clear creative vision. I work closely with talent, crew, and clients to bring stories to life authentically.",
    features: ["Commercials", "Narrative Films", "Documentaries"],
  },
  {
    icon: Palette,
    title: "Color Grading",
    description:
      "Professional color grading in DaVinci Resolve to establish the perfect mood and visual tone. Every project receives a tailored color pipeline for a cinematic finish.",
    features: ["DaVinci Resolve", "HDR Grading", "Film Emulation"],
  },
  {
    icon: Plane,
    title: "Aerial Cinematography",
    description:
      "Licensed FAA Part 107 drone pilot specializing in cinematic aerial footage. From sweeping landscapes to dynamic tracking shots, I capture perspectives that elevate your story.",
    features: ["DJI Inspire 3", "FPV Racing Drones", "Thermal Imaging"],
  },
  {
    icon: Mic,
    title: "Sound Design",
    description:
      "Immersive audio production including location sound, foley, and final mix. I partner with top sound studios to ensure your film sounds as good as it looks.",
    features: ["Location Sound", "Foley & SFX", "5.1 Surround Mix"],
  },
  {
    icon: MonitorPlay,
    title: "Post-Production",
    description:
      "Complete post-production workflow including editing, VFX compositing, motion graphics, and final delivery in any format required for broadcast, web, or theatrical.",
    features: ["Adobe Premiere", "After Effects", "Final Delivery"],
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
            What I Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 tracking-tight">
            SERVICES
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto leading-relaxed">
            End-to-end video production services tailored to your vision. From
            pre-production planning to final delivery, I ensure every detail is
            crafted to perfection.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-card/80 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {service.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-2.5 py-1 rounded-md bg-secondary text-xs text-muted-foreground"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
