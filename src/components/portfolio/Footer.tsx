"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer ref={ref} className="py-12" style={{ borderTop: "1px solid #222" }}>
      <div
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        style={{
          padding: "0 clamp(24px, 5vw, 80px)",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span
            className="text-sm tracking-[3px] uppercase"
            style={{
              fontFamily: "var(--font-outfit)",
              color: "#F5F5F5",
            }}
          >
            HK
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "11px",
              letterSpacing: "1px",
              color: "#666",
            }}
          >
            &copy; {new Date().getFullYear()} Henok Kalayu. All rights reserved.
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "11px",
              letterSpacing: "1px",
              color: "#444",
            }}
          >
            Crafted with intention.
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
