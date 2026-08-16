"use client";

import * as React from "react";
import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Upload,
  X,
  Plus,
  Loader2,
  ImageIcon,
} from "lucide-react";

export interface ProjectData {
  id?: string;
  title: string;
  slug: string;
  coverImage: string;
  heroVideo: string;
  videoEmbed: string;
  videoPlatform: string;
  category: string;
  year: number;
  clientName: string;
  productionCompany: string;
  role: string;
  description: string;
  btsGallery: string[];
  credits: Record<string, string>;
  tags: string[];
  isFeatured: boolean;
  isPinned: boolean;
  order: number;
}

interface CreditEntry {
  key: string;
  value: string;
}

interface ProjectFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project?: ProjectData | null;
  onSuccess: () => void;
}

const ROLES = [
  "Director",
  "Cinematographer",
  "Videographer",
  "Editor",
  "Colorist",
];

const VIDEO_PLATFORMS = ["youtube", "vimeo", "instagram"];

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parseCredits(obj: Record<string, string> | string): CreditEntry[] {
  if (typeof obj === "string") {
    try {
      const parsed = JSON.parse(obj);
      if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
        return Object.entries(parsed).map(([key, value]) => ({
          key,
          value: value as string,
        }));
      }
    } catch {
      // ignore
    }
    return [];
  }
  if (obj && typeof obj === "object") {
    return Object.entries(obj).map(([key, value]) => ({
      key,
      value: (value as string) ?? "",
    }));
  }
  return [];
}

export function ProjectForm({
  open,
  onOpenChange,
  project,
  onSuccess,
}: ProjectFormProps) {
  const [loading, setLoading] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [categories, setCategories] = React.useState<string[]>([]);

  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [coverImage, setCoverImage] = React.useState("");
  const [videoEmbed, setVideoEmbed] = React.useState("");
  const [videoPlatform, setVideoPlatform] = React.useState("youtube");
  const [category, setCategory] = React.useState("Commercial");
  const [year, setYear] = React.useState(2025);
  const [clientName, setClientName] = React.useState("");
  const [productionCompany, setProductionCompany] = React.useState("");
  const [role, setRole] = React.useState("Videographer");
  const [description, setDescription] = React.useState("");
  const [tagsInput, setTagsInput] = React.useState("");
  const [credits, setCredits] = React.useState<CreditEntry[]>([]);
  const [isFeatured, setIsFeatured] = React.useState(false);
  const [isPinned, setIsPinned] = React.useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const isEditing = !!project?.id;

  // Fetch categories on mount
  React.useEffect(() => {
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
    fetchCategories();
  }, []);

  // Populate form when editing
  React.useEffect(() => {
    if (project && open) {
      setTitle(project.title || "");
      setSlug(project.slug || "");
      setCoverImage(project.coverImage || "");
      setVideoEmbed(project.videoEmbed || "");
      setVideoPlatform(project.videoPlatform || "youtube");
      setCategory(project.category || "Commercial");
      setYear(project.year || 2025);
      setClientName(project.clientName || "");
      setProductionCompany(project.productionCompany || "");
      setRole(project.role || "Videographer");
      setDescription(project.description || "");
      setTagsInput(
        Array.isArray(project.tags) ? project.tags.join(", ") : ""
      );
      setCredits(parseCredits(project.credits || {}));
      setIsFeatured(!!project.isFeatured);
      setIsPinned(!!project.isPinned);
    } else if (!project && open) {
      // Reset for new project
      setTitle("");
      setSlug("");
      setCoverImage("");
      setVideoEmbed("");
      setVideoPlatform("youtube");
      setCategory(categories[0] || "Commercial");
      setYear(2025);
      setClientName("");
      setProductionCompany("");
      setRole("Videographer");
      setDescription("");
      setTagsInput("");
      setCredits([]);
      setIsFeatured(false);
      setIsPinned(false);
    }
  }, [project, open, categories]);

  // Auto-generate slug from title
  React.useEffect(() => {
    if (project && open) return; // Don't auto-generate when editing
    setSlug(generateSlug(title));
  }, [title, project, open]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        setCoverImage(data.url);
        toast({ title: "Image uploaded successfully" });
      } else {
        toast({ title: "Upload failed", variant: "destructive" });
      }
    } catch {
      toast({ title: "Upload failed", variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function addCredit() {
    setCredits([...credits, { key: "", value: "" }]);
  }

  function removeCredit(index: number) {
    setCredits(credits.filter((_, i) => i !== index));
  }

  function updateCredit(
    index: number,
    field: "key" | "value",
    val: string
  ) {
    setCredits(
      credits.map((c, i) => (i === index ? { ...c, [field]: val } : c))
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const creditsObj: Record<string, string> = {};
      credits
        .filter((c) => c.key.trim())
        .forEach((c) => {
          creditsObj[c.key.trim()] = c.value.trim();
        });

      const body = {
        title: title.trim(),
        slug: slug.trim() || generateSlug(title),
        coverImage,
        videoEmbed,
        videoPlatform,
        category,
        year: Number(year) || 2025,
        clientName,
        productionCompany,
        role,
        description,
        tags,
        credits: creditsObj,
        isFeatured,
        isPinned,
      };

      let res: Response;
      if (isEditing && project?.id) {
        res = await fetch(`/api/projects/${project.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      } else {
        res = await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
      }

      if (res.ok) {
        toast({
          title: isEditing ? "Project updated" : "Project created",
          description: `"${title.trim()}" has been ${isEditing ? "updated" : "created"} successfully.`,
        });
        onOpenChange(false);
        onSuccess();
      } else {
        const data = await res.json().catch(() => ({ error: "Unknown error" }));
        toast({ title: data.error || "Operation failed", variant: "destructive" });
      }
    } catch {
      toast({ title: "Something went wrong", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-background border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {isEditing ? "Edit Project" : "Add New Project"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {isEditing
              ? "Update the project details below."
              : "Fill in the details to create a new portfolio project."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Cover Image Upload */}
          <div className="space-y-2">
            <Label>Cover Image</Label>
            <div className="flex items-start gap-4">
              <div
                className="relative w-32 h-20 rounded-md border border-border overflow-hidden bg-muted flex-shrink-0 cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon className="size-6 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  {uploading ? (
                    <Loader2 className="size-5 animate-spin text-primary" />
                  ) : (
                    <Upload className="size-5 text-primary" />
                  )}
                </div>
              </div>
              <div className="flex-1 space-y-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleUpload}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {uploading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Upload className="size-4" />
                  )}
                  {uploading ? "Uploading..." : "Upload Image"}
                </Button>
                {coverImage && (
                  <p className="text-xs text-muted-foreground truncate max-w-[280px]">
                    {coverImage}
                  </p>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Title & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-2">
              <Label htmlFor="title">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Project title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                placeholder="auto-generated"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          {/* Category, Year, Role */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                min={2000}
                max={2099}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Client & Production Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client">Client Name</Label>
              <Input
                id="client"
                placeholder="Client or brand name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="production">Production Company</Label>
              <Input
                id="production"
                placeholder="Production company"
                value={productionCompany}
                onChange={(e) => setProductionCompany(e.target.value)}
              />
            </div>
          </div>

          {/* Video Embed & Platform */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-2">
              <Label htmlFor="videoEmbed">Video URL</Label>
              <Input
                id="videoEmbed"
                placeholder="https://youtube.com/watch?v=..."
                value={videoEmbed}
                onChange={(e) => setVideoEmbed(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Platform</Label>
              <Select value={videoPlatform} onValueChange={setVideoPlatform}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {VIDEO_PLATFORMS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Project description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="min-h-20"
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <Input
              id="tags"
              placeholder="Comma-separated tags (e.g., cinematic, commercial, brand)"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Separate tags with commas
            </p>
          </div>

          <Separator />

          {/* Credits (Dynamic Key-Value) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Credits</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addCredit}
              >
                <Plus className="size-3.5" />
                Add Credit
              </Button>
            </div>
            {credits.length > 0 && (
              <div className="space-y-2">
                {credits.map((credit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input
                      placeholder="Role (e.g., Producer)"
                      value={credit.key}
                      onChange={(e) =>
                        updateCredit(index, "key", e.target.value)
                      }
                      className="flex-1"
                    />
                    <Input
                      placeholder="Name"
                      value={credit.value}
                      onChange={(e) =>
                        updateCredit(index, "value", e.target.value)
                      }
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCredit(index)}
                      className="shrink-0 text-muted-foreground hover:text-destructive"
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
            {credits.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No credits added. Click &quot;Add Credit&quot; to add crew members.
              </p>
            )}
          </div>

          <Separator />

          {/* Toggles */}
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-3">
              <Switch
                checked={isFeatured}
                onCheckedChange={setIsFeatured}
                id="featured"
              />
              <Label htmlFor="featured" className="cursor-pointer">
                Featured
              </Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={isPinned}
                onCheckedChange={setIsPinned}
                id="pinned"
              />
              <Label htmlFor="pinned" className="cursor-pointer">
                Pinned
              </Label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="size-4 animate-spin" />}
              {isEditing ? "Update Project" : "Create Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
