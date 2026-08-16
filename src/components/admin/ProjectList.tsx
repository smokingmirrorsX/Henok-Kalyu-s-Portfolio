"use client";

import * as React from "react";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pencil,
  Trash2,
  Star,
  Pin,
  ArrowUp,
  ArrowDown,
  Search,
  ImageIcon,
  Film,
} from "lucide-react";
import type { ProjectData } from "./ProjectForm";

interface ProjectListProps {
  projects: ProjectData[];
  loading: boolean;
  categories: string[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (c: string) => void;
  onEdit: (project: ProjectData) => void;
  onDelete: (project: ProjectData) => void;
  onToggleFeatured: (project: ProjectData) => void;
  onTogglePinned: (project: ProjectData) => void;
  onRefresh: () => void;
}

const categoryColors: Record<string, string> = {
  Documentary: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Commercial: "bg-primary/15 text-primary border-primary/25",
  "Fashion Film": "bg-pink-500/15 text-pink-400 border-pink-500/25",
  "Music Video": "bg-violet-500/15 text-violet-400 border-violet-500/25",
  Event: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  "Brand Film": "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
  "Short Film": "bg-rose-500/15 text-rose-400 border-rose-500/25",
};

function getCategoryBadgeClass(category: string): string {
  return categoryColors[category] || "bg-secondary text-secondary-foreground border-secondary";
}

export function ProjectList({
  projects,
  loading,
  categories,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  onEdit,
  onDelete,
  onToggleFeatured,
  onTogglePinned,
  onRefresh,
}: ProjectListProps) {
  const [deleteTarget, setDeleteTarget] = React.useState<ProjectData | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  async function handleDelete() {
    if (!deleteTarget?.id) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${deleteTarget.id}`, { method: "DELETE" });
      if (res.ok) {
        toast({ title: "Project deleted", description: `"${deleteTarget.title}" has been deleted.` });
        onRefresh();
      } else {
        toast({ title: "Failed to delete", variant: "destructive" });
      }
    } catch {
      toast({ title: "Something went wrong", variant: "destructive" });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  async function handleReorder(projectId: string, direction: "up" | "down") {
    const currentIndex = projects.findIndex((p) => p.id === projectId);
    if (currentIndex === -1) return;

    const swapIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (swapIndex < 0 || swapIndex >= projects.length) return;

    const newOrder = [...projects];
    [newOrder[currentIndex], newOrder[swapIndex]] = [newOrder[swapIndex], newOrder[currentIndex]];

    try {
      const res = await fetch("/api/projects/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: newOrder.map((p) => p.id) }),
      });
      if (res.ok) {
        onRefresh();
      } else {
        toast({ title: "Failed to reorder", variant: "destructive" });
      }
    } catch {
      toast({ title: "Failed to reorder", variant: "destructive" });
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card">
            <Skeleton className="size-16 rounded-md shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-3 w-32" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="size-9" />
              <Skeleton className="size-9" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <Film className="size-12 mb-4 opacity-30" />
        <p className="text-lg font-medium">No projects found</p>
        <p className="text-sm mt-1">
          {searchQuery || categoryFilter
            ? "Try adjusting your search or filter."
            : 'Click “Add New Project” to get started.'}
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-md border border-input bg-input/30 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none transition-[color,box-shadow]"
          />
        </div>
        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Project List */}
      <div className="space-y-3">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:bg-accent/30 transition-colors"
          >
            {/* Cover Image / Placeholder */}
            <div className="w-16 h-16 rounded-md overflow-hidden border border-border shrink-0 bg-muted">
              {project.coverImage ? (
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon className="size-5 text-muted-foreground/50" />
                </div>
              )}
            </div>

            {/* Project Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-medium text-foreground truncate">
                  {project.title}
                </h3>
                {project.isFeatured && (
                  <Star className="size-3.5 text-primary fill-primary shrink-0" />
                )}
                {project.isPinned && (
                  <Pin className="size-3.5 text-amber-400 fill-amber-400 shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <Badge
                  variant="outline"
                  className={getCategoryBadgeClass(project.category)}
                >
                  {project.category}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {project.year}
                </span>
                {project.clientName && (
                  <span className="text-xs text-muted-foreground">
                    · {project.clientName}
                  </span>
                )}
                {project.role && (
                  <span className="text-xs text-muted-foreground">
                    · {project.role}
                  </span>
                )}
              </div>
            </div>

            {/* Reorder Buttons */}
            <div className="hidden sm:flex flex-col gap-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                disabled={index === 0}
                onClick={() => handleReorder(project.id!, "up")}
              >
                <ArrowUp className="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                disabled={index === projects.length - 1}
                onClick={() => handleReorder(project.id!, "down")}
              >
                <ArrowDown className="size-3.5" />
              </Button>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground hover:text-primary"
                onClick={() => onToggleFeatured(project)}
                title={project.isFeatured ? "Unfeature" : "Feature"}
              >
                <Star
                  className={`size-4 ${project.isFeatured ? "fill-primary text-primary" : ""}`}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground hover:text-amber-400"
                onClick={() => onTogglePinned(project)}
                title={project.isPinned ? "Unpin" : "Pin"}
              >
                <Pin
                  className={`size-4 ${project.isPinned ? "fill-amber-400 text-amber-400" : ""}`}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground hover:text-foreground"
                onClick={() => onEdit(project)}
                title="Edit"
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="size-9 text-muted-foreground hover:text-destructive"
                onClick={() => setDeleteTarget(project)}
                title="Delete"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation */}
      <AlertDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent className="bg-background border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">
              Delete Project
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to delete &quot;{deleteTarget?.title}&quot;? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {deleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
