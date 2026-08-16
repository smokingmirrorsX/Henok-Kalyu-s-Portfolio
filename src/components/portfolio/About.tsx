"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram, Linkedin } from "lucide-react";

const specs = [
  { label: "Discipline", value: "Cinematography / Directing / Editing" },
  { label: "Format", value: "Digital Cinema / Documentary / Commercial" },
  { label: "Location", value: "Addis Ababa, Ethiopia" },
  { label: "Experience", value: "5+ Years / 300+ Projects" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32" ref={ref}>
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
            About
          </span>
          <div
            className="flex-1"
            style={{ height: "1px", background: "#222" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-10 lg:gap-16 items-start">
          {/* Portrait frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <div
              className="rounded"
              style={{
                border: "1px solid #C9A84C",
                padding: "12px",
              }}
            >
              <div
                className="rounded overflow-hidden"
                style={{
                  aspectRatio: "4/5",
                  position: "relative",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/henok-portrait.webp"
                  alt="Henok Kalayu"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bio and spec table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <h2
              className="mb-6"
              style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "36px",
                fontWeight: 300,
                color: "#F5F5F5",
              }}
            >
              The eye behind the lens.
            </h2>

            <div
              className="space-y-4 mb-10"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "16px",
                fontWeight: 300,
                color: "#B8B8B8",
                lineHeight: 1.7,
                maxWidth: "540px",
              }}
            >
              <p>
                I am Henok Kalayu, a cinematographer and visual
                storyteller based in Addis Ababa, Ethiopia. With over five
                years behind the camera and more than 300 projects
                delivered, I have developed a keen eye for the stories that
                live between the frames.
              </p>
              <p>
                My work spans commercial campaigns, documentaries, music
                videos, fashion films, and brand storytelling. I believe
                every project carries its own rhythm, and my role is to
                listen to it, capture it, and present it in its most
                honest and compelling form.
              </p>
              <p>
                Whether I am shooting a brand film for an international
                client or documenting local culture, the approach remains
                the same: craft images that outlast the frame.
              </p>
            </div>

            {/* Spec table */}
            <div
              className="rounded p-6"
              style={{
                background: "rgba(255,255,255,0.03)",
                maxWidth: "480px",
              }}
            >
              {specs.map((spec, i) => (
                <div
                  key={spec.label}
                  className="flex justify-between items-center py-3"
                  style={{
                    borderBottom:
                      i < specs.length - 1 ? "1px solid #222" : "none",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "11px",
                      letterSpacing: "1px",
                      color: "#666",
                    }}
                  >
                    {spec.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "14px",
                      color: "#CCC",
                      textAlign: "right",
                      maxWidth: "60%",
                    }}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-5 mt-8">
              <a
                href="#"
                className="transition-colors duration-300 hover:text-[#C9A84C]"
                style={{ color: "#666" }}
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-[#C9A84C]"
                style={{ color: "#666" }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
