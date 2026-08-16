"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "./types";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          style={{ background: "rgba(0,0,0,0.9)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto no-scrollbar rounded-lg"
            style={{ background: "#111" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: "rgba(255,255,255,0.1)",
                color: "#F5F5F5",
              }}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Video embed */}
            <div style={{ aspectRatio: "16/9" }}>
              <iframe
                src={
                  project.videoPlatform === "youtube"
                    ? project.videoEmbed
                    : project.videoEmbed
                }
                className="w-full h-full"
                style={{
                  border: "none",
                  borderTopLeftRadius: "8px",
                  borderTopRightRadius: "8px",
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={project.title}
              />
            </div>

            {/* Details */}
            <div className="p-8">
              {/* Title and meta */}
              <h2
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "28px",
                  fontWeight: 600,
                  color: "#F5F5F5",
                  marginBottom: "8px",
                }}
              >
                {project.title}
              </h2>

              <div
                className="flex flex-wrap items-center gap-4 mb-6"
              >
                <span
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "11px",
                    letterSpacing: "1px",
                    color: "#C9A84C",
                  }}
                >
                  {project.year}
                </span>
                <span style={{ color: "#333" }}>|</span>
                <span
                  style={{
                    fontFamily: "var(--font-dm-mono)",
                    fontSize: "11px",
                    letterSpacing: "1px",
                    color: "#888",
                  }}
                >
                  {project.category}
                </span>
                {project.clientName && (
                  <>
                    <span style={{ color: "#333" }}>|</span>
                    <span
                      style={{
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "11px",
                        letterSpacing: "1px",
                        color: "#888",
                      }}
                    >
                      {project.clientName}
                    </span>
                  </>
                )}
                <span style={{ color: "#333" }}>|</span>
                <span
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "14px",
                    fontStyle: "italic",
                    color: "#888",
                  }}
                >
                  {project.role}
                </span>
              </div>

              {/* Gold divider */}
              <div className="gold-rule mb-6" />

              {/* Description */}
              {project.description && (
                <p
                  className="mb-8"
                  style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "16px",
                    fontWeight: 300,
                    color: "#B8B8B8",
                    lineHeight: 1.7,
                    maxWidth: "640px",
                  }}
                >
                  {project.description}
                </p>
              )}

              {/* Credits */}
              {project.credits &&
                Object.keys(project.credits).length > 0 && (
                  <div className="mb-8">
                    <h4
                      className="uppercase mb-4"
                      style={{
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "11px",
                        letterSpacing: "2px",
                        color: "#888",
                      }}
                    >
                      Credits
                    </h4>
                    <div
                      className="grid gap-0"
                      style={{
                        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                      }}
                    >
                      {Object.entries(project.credits).map(
                        ([role, name]) => (
                          <div
                            key={role}
                            className="flex justify-between py-2"
                            style={{
                              borderBottom: "1px solid #222",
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
                              {role}
                            </span>
                            <span
                              style={{
                                fontFamily: "var(--font-outfit)",
                                fontSize: "14px",
                                color: "#CCC",
                              }}
                            >
                              {name}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded"
                      style={{
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "10px",
                        letterSpacing: "1px",
                        color: "#888",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid #222",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
