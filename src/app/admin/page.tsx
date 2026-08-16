"use client";

import * as React from "react";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Plus, ExternalLink, Film, Star, Pin, LayoutGrid } from "lucide-react";
import { ProjectForm, type ProjectData } from "@/components/admin/ProjectForm";
import { ProjectList } from "@/components/admin/ProjectList";

export default function AdminDashboard() {
  const [projects, setProjects] = React.useState<ProjectData[]>([]);
  const [categories, setCategories] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState("all");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingProject, setEditingProject] = React.useState<ProjectData | null>(null);

  async function fetchProjects() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.set("search", searchQuery);
      if (categoryFilter && categoryFilter !== "all")
        params.set("category", categoryFilter);
      const query = params.toString() ? `?${params.toString()}` : "";
      const res = await fetch(`/api/projects${query}`);
      if (res.ok) {
        const data = await res.json();
        setProjects(Array.isArray(data) ? data : []);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  async function fetchCategories() {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      }
    } catch {
      // silent
    }
  }

  React.useEffect(() => {
    fetchCategories();
  }, []);

  React.useEffect(() => {
    fetchProjects();
  }, [searchQuery, categoryFilter]);

  // Debounced search
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  React.useEffect(() => {
    const timer = setTimeout(() => setSearchQuery(debouncedSearch), 300);
    return () => clearTimeout(timer);
  }, [debouncedSearch]);

  function handleEdit(project: ProjectData) {
    setEditingProject(project);
    setFormOpen(true);
  }

  function handleAdd() {
    setEditingProject(null);
    setFormOpen(true);
  }

  function handleFormSuccess() {
    setEditingProject(null);
    fetchProjects();
  }

  async function handleToggleFeatured(project: ProjectData) {
    if (!project.id) return;
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFeatured: !project.isFeatured }),
      });
      if (res.ok) {
        toast({
          title: project.isFeatured ? "Removed from featured" : "Marked as featured",
          description: `"${project.title}"`,
        });
        fetchProjects();
      }
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  }

  async function handleTogglePinned(project: ProjectData) {
    if (!project.id) return;
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPinned: !project.isPinned }),
      });
      if (res.ok) {
        toast({
          title: project.isPinned ? "Unpinned" : "Pinned",
          description: `"${project.title}"`,
        });
        fetchProjects();
      }
    } catch {
      toast({ title: "Failed to update", variant: "destructive" });
    }
  }

  // Stats
  const totalCount = projects.length;
  const featuredCount = projects.filter((p) => p.isFeatured).length;
  const pinnedCount = projects.filter((p) => p.isPinned).length;

  // Category breakdown (from all loaded projects)
  const categoryBreakdown = React.useMemo(() => {
    const map: Record<string, number> = {};
    projects.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const statCards = [
    {
      label: "Total Projects",
      value: totalCount,
      icon: Film,
      color: "text-primary",
    },
    {
      label: "Featured",
      value: featuredCount,
      icon: Star,
      color: "text-primary",
    },
    {
      label: "Pinned",
      value: pinnedCount,
      icon: Pin,
      color: "text-amber-400",
    },
    {
      label: "Categories",
      value: categoryBreakdown.length,
      icon: LayoutGrid,
      color: "text-cyan-400",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Film className="size-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground leading-tight">
                  Admin Dashboard
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Portfolio CMS
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href="/" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="size-3.5" />
                  <span className="hidden sm:inline">View Portfolio</span>
                </a>
              </Button>
              <Button size="sm" onClick={handleAdd}>
                <Plus className="size-3.5" />
                <span className="hidden sm:inline">Add New Project</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {statCards.map((stat) => (
            <Card
              key={stat.label}
              className="py-4 border-border bg-card"
            >
              <CardContent className="px-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`${stat.color} bg-muted rounded-lg p-2`}
                  >
                    <stat.icon className="size-4" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Category Breakdown & Project List Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Category Breakdown */}
          <aside className="lg:col-span-1 order-2 lg:order-1">
            <Card className="border-border bg-card">
              <CardContent className="px-4 sm:px-6 py-4">
                <h2 className="text-sm font-semibold text-foreground mb-3">
                  Categories
                </h2>
                <div className="space-y-2">
                  {categoryBreakdown.map(([cat, count]) => {
                    const pct =
                      totalCount > 0
                        ? Math.round((count / totalCount) * 100)
                        : 0;
                    return (
                      <button
                        key={cat}
                        onClick={() =>
                          setCategoryFilter(
                            categoryFilter === cat ? "all" : cat
                          )
                        }
                        className={`w-full text-left flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent/50 ${
                          categoryFilter === cat
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        <span className="truncate mr-2">{cat}</span>
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-xs w-6 text-right">
                            {count}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                  {categoryBreakdown.length === 0 && !loading && (
                    <p className="text-sm text-muted-foreground py-2">
                      No projects yet.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Separator className="my-4" />

            {/* Quick Add (mobile) */}
            <Button
              className="w-full lg:hidden"
              onClick={handleAdd}
            >
              <Plus className="size-4" />
              Add New Project
            </Button>
          </aside>

          {/* Project List */}
          <section className="lg:col-span-3 order-1 lg:order-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                Projects
              </h2>
              <p className="text-sm text-muted-foreground">
                {loading
                  ? "Loading..."
                  : `${projects.length} project${projects.length !== 1 ? "s" : ""}`}
              </p>
            </div>

            <ProjectList
              projects={projects}
              loading={loading}
              categories={categories}
              searchQuery={debouncedSearch}
              onSearchChange={setDebouncedSearch}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              onEdit={handleEdit}
              onDelete={(project) => {
                // Delete is handled inside ProjectList
              }}
              onToggleFeatured={handleToggleFeatured}
              onTogglePinned={handleTogglePinned}
              onRefresh={fetchProjects}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-muted-foreground text-center">
            Portfolio Admin Dashboard
          </p>
        </div>
      </footer>

      {/* Project Form Dialog */}
      <ProjectForm
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditingProject(null);
        }}
        project={editingProject}
        onSuccess={handleFormSuccess}
      />
    </div>
  );
}
