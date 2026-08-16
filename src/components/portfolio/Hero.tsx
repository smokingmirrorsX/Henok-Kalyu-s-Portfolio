"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh" }}
    >
      {/* Background - cinematic gradient simulating a BTS photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0d0d0d 0%, #1a1510 25%, #0f0f0f 50%, #15120d 75%, #0A0A0A 100%)",
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(201, 168, 76, 0.06) 0%, transparent 60%), radial-gradient(ellipse at center, transparent 30%, rgba(10,10,10,0.7) 100%)",
        }}
      />

      {/* Film grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.05,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          mixBlendMode: "overlay",
        }}
      />

      {/* Horizontal subtle lines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.15) 50%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.1) 50%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 w-full"
        style={{
          padding: "0 clamp(24px, 5vw, 80px)",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col items-start justify-center"
          style={{ minHeight: "100vh", paddingTop: "80px" }}
        >
          {/* Gold rule */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 60, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="gold-rule mb-6"
          />

          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-4"
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#C9A84C",
            }}
          >
            CINEMATOGRAPHER &middot; VISUAL STORYTELLER
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="leading-none"
            style={{
              fontFamily: "var(--font-fraunces)",
              fontWeight: 300,
              fontSize: "clamp(64px, 12vw, 150px)",
              color: "#F5F5F5",
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
            }}
          >
            HENOK
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="leading-none"
            style={{
              fontFamily: "var(--font-fraunces)",
              fontWeight: 300,
              fontSize: "clamp(64px, 12vw, 150px)",
              color: "#F5F5F5",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            KALAYU
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-8"
            style={{
              fontFamily: "var(--font-outfit)",
              fontWeight: 300,
              fontSize: "clamp(16px, 2vw, 21px)",
              color: "#B8B8B8",
              lineHeight: 1.6,
              maxWidth: "480px",
            }}
          >
            Crafting images that outlast the frame.
            <br />
            Based in Addis Ababa. Working worldwide.
          </motion.p>

          {/* Section indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex items-center gap-4 mt-16"
          >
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
              SELECTED WORKS
            </span>
            <div
              style={{
                width: "40px",
                height: "1px",
                background: "#444",
              }}
            />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" style={{ color: "#666" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
