"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Instagram,
  Linkedin,
  ArrowUpRight,
  Phone,
  Mail,
  Send,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const contactLinks = [
  {
    icon: Phone,
    label: "+251 922 351 983",
    href: "tel:+251922351983",
  },
  {
    icon: Phone,
    label: "+251 944 100 331",
    href: "tel:+251944100331",
  },
  {
    icon: Mail,
    label: "henokkalayu2@gmail.com",
    href: "mailto:henokkalayu2@gmail.com",
  },
  {
    icon: Instagram,
    label: "@henok2217",
    href: "https://instagram.com/henok2217",
  },
  {
    icon: Send,
    label: "henok_2217",
    href: "https://t.me/henok_2217",
  },
  {
    icon: Linkedin,
    label: "Henok Kalayu",
    href: "https://linkedin.com/in/henok-kalayu",
  },
];

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitting(false);
    toast({
      title: "Message sent successfully",
      description: "I'll get back to you soon.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 md:py-32" ref={ref}>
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
            ( 03 )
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
            Contact
          </span>
          <div
            className="flex-1"
            style={{ height: "1px", background: "#222" }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <h2
              className="mb-8"
              style={{
                fontFamily: "var(--font-fraunces)",
                fontSize: "36px",
                fontWeight: 300,
                color: "#F5F5F5",
              }}
            >
              Let&rsquo;s work
              <br />
              together.
            </h2>

            <div className="space-y-5">
              {contactLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="flex items-center gap-4 transition-colors duration-300 group"
                  style={{ color: "#B8B8B8" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#B8B8B8";
                  }}
                >
                  <item.icon
                    className="w-4 h-4 shrink-0"
                    style={{ color: "#C9A84C", opacity: 0.7 }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-outfit)",
                      fontSize: "15px",
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              ))}
            </div>

            <p
              className="mt-10"
              style={{
                fontFamily: "var(--font-outfit)",
                fontSize: "14px",
                color: "#666",
                lineHeight: 1.6,
              }}
            >
              Available for freelance &amp; collaboration worldwide.
            </p>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <input
                  name="name"
                  placeholder="Name"
                  required
                  className="input-underline"
                />
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  className="input-underline"
                />
              </div>
              <div>
                <input
                  name="project"
                  placeholder="Project type"
                  className="input-underline"
                />
              </div>
              <div>
                <textarea
                  name="brief"
                  placeholder="Brief"
                  rows={3}
                  required
                  className="input-underline resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-3 transition-all duration-300"
                style={{
                  fontFamily: "var(--font-outfit)",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "2px",
                  textTransform: "uppercase" as const,
                  color: "#C9A84C",
                  background: "transparent",
                  border: "1px solid #C9A84C",
                  padding: "14px 32px",
                  cursor: submitting ? "wait" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (!submitting) {
                    e.currentTarget.style.background = "#C9A84C";
                    e.currentTarget.style.color = "#0A0A0A";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#C9A84C";
                }}
              >
                {submitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: "linear",
                    }}
                    className="w-4 h-4 border-2 border-[#C9A84C]/30 border-t-[#C9A84C] rounded-full"
                  />
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}