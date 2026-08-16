"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Creative Director, Nike",
    text: "Alex transformed our campaign vision into something far beyond what we imagined. His ability to find the soul of a story and capture it on camera is truly rare. The final deliverable exceeded every expectation.",
    rating: 5,
  },
  {
    id: 2,
    name: "Marcus Webb",
    role: "Executive Producer, Netflix",
    text: "Working with Alex on our documentary series was an absolute pleasure. His cinematic eye and sensitivity to subject matter brought a level of artistry that elevated the entire project. Highly recommend.",
    rating: 5,
  },
  {
    id: 3,
    name: "Yuki Tanaka",
    role: "Artist, Universal Music",
    text: "The music video Alex directed for me was a masterpiece. He understood my artistic vision from the first conversation and pushed creative boundaries I did not think were possible. The result was stunning.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Park",
    role: "CMO, Porsche",
    text: "Alex has an extraordinary ability to make machines look like art. His automotive cinematography is in a class of its own. The Porsche campaign he shot became our most-watched content of the year.",
    rating: 5,
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || !isInView) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isInView, isPaused]);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 border-t border-border"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-primary font-medium">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3 tracking-tight">
            CLIENT WORDS
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative p-8 md:p-12 rounded-2xl bg-card border border-border">
            <Quote className="w-8 h-8 text-primary/30 mb-6" />

            <motion.p
              key={testimonial.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="text-lg md:text-xl leading-relaxed text-foreground/90"
            >
              &ldquo;{testimonial.text}&rdquo;
            </motion.p>

            <div className="mt-8 flex items-center justify-between">
              <div>
                <div className="font-semibold text-foreground">
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.role}
                </div>
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() =>
                setCurrent(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-8 bg-primary"
                      : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setCurrent((prev) => (prev + 1) % testimonials.length)
              }
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
