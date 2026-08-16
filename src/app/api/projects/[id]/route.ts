import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

function parseJsonField(field: string) {
  try {
    return JSON.parse(field);
  } catch {
    return field === "[]" ? [] : field === "{}" ? {} : field;
  }
}

function serializeJsonField(value: unknown): string {
  if (typeof value === "string") return value;
  return JSON.stringify(value ?? []);
}

function transformProject(project: Record<string, unknown>) {
  return {
    ...project,
    btsGallery: parseJsonField(project.btsGallery as string),
    credits: parseJsonField(project.credits as string),
    tags: parseJsonField(project.tags as string),
  };
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await db.project.findUnique({ where: { id } });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(transformProject(project as unknown as Record<string, unknown>));
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (body.title !== undefined && (typeof body.title !== "string" || body.title.trim() === "")) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    // Check if project exists
    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const data: Record<string, unknown> = {};

    // Only include fields that are provided in the body
    if (body.title !== undefined) data.title = body.title;
    if (body.slug !== undefined) data.slug = body.slug;
    if (body.coverImage !== undefined) data.coverImage = body.coverImage;
    if (body.heroVideo !== undefined) data.heroVideo = body.heroVideo;
    if (body.videoEmbed !== undefined) data.videoEmbed = body.videoEmbed;
    if (body.videoPlatform !== undefined) data.videoPlatform = body.videoPlatform;
    if (body.category !== undefined) data.category = body.category;
    if (body.year !== undefined) data.year = body.year;
    if (body.clientName !== undefined) data.clientName = body.clientName;
    if (body.productionCompany !== undefined) data.productionCompany = body.productionCompany;
    if (body.role !== undefined) data.role = body.role;
    if (body.description !== undefined) data.description = body.description;
    if (body.btsGallery !== undefined) data.btsGallery = serializeJsonField(body.btsGallery);
    if (body.credits !== undefined) data.credits = serializeJsonField(body.credits);
    if (body.tags !== undefined) data.tags = serializeJsonField(body.tags);
    if (body.isFeatured !== undefined) data.isFeatured = body.isFeatured;
    if (body.isPinned !== undefined) data.isPinned = body.isPinned;
    if (body.order !== undefined) data.order = body.order;

    const project = await db.project.update({
      where: { id },
      data,
    });

    return NextResponse.json(transformProject(project as unknown as Record<string, unknown>));
  } catch (error: unknown) {
    console.error("Error updating project:", error);
    const message = error instanceof Error ? error.message : "Failed to update project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await db.project.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    await db.project.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
