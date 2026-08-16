"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/portfolio/Navigation";
import { Hero } from "@/components/portfolio/Hero";
import { SelectedWorks } from "@/components/portfolio/SelectedWorks";

import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import type { Project } from "@/components/portfolio/types";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0A0A0A" }}>
      <div className="film-grain" />
      <Navigation />
      <main className="flex-1">
        <Hero />
        <SelectedWorks projects={projects} />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
