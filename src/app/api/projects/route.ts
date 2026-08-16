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

// Helper to transform a project for the API response
function transformProject(project: Record<string, unknown>) {
  return {
    ...project,
    btsGallery: parseJsonField(project.btsGallery as string),
    credits: parseJsonField(project.credits as string),
    tags: parseJsonField(project.tags as string),
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const latest = searchParams.get("latest");
    const search = searchParams.get("search");

    const where: Record<string, unknown> = {};

    if (category) {
      where.category = category;
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { clientName: { contains: search } },
        { tags: { contains: search } },
      ];
    }

    const projects = await db.project.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      orderBy: [
        { isPinned: "desc" },
        { order: "asc" },
        { createdAt: "desc" },
      ],
    });

    let results = projects.map((p) => transformProject(p as unknown as Record<string, unknown>));

    // ?latest=true — return only the most recent project
    if (latest === "true" && results.length > 0) {
      results = [results[0]];
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || typeof body.title !== "string" || body.title.trim() === "") {
      return NextResponse.json(
        { error: "Title is required" },
        { status: 400 }
      );
    }

    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const project = await db.project.create({
      data: {
        title: body.title,
        slug,
        coverImage: body.coverImage || "/uploads/default-cover.jpg",
        heroVideo: body.heroVideo || "",
        videoEmbed: body.videoEmbed || "",
        videoPlatform: body.videoPlatform || "youtube",
        category: body.category || "Commercial",
        year: body.year ?? 2025,
        clientName: body.clientName || "",
        productionCompany: body.productionCompany || "",
        role: body.role || "Videographer",
        description: body.description || "",
        btsGallery: serializeJsonField(body.btsGallery),
        credits: serializeJsonField(body.credits),
        tags: serializeJsonField(body.tags),
        isFeatured: body.isFeatured ?? false,
        isPinned: body.isPinned ?? false,
        order: body.order ?? 0,
      },
    });

    return NextResponse.json(transformProject(project as unknown as Record<string, unknown>), { status: 201 });
  } catch (error: unknown) {
    console.error("Error creating project:", error);
    const message = error instanceof Error ? error.message : "Failed to create project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
