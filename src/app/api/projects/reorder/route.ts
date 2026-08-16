import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { ids } = body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { error: "ids array is required" },
        { status: 400 }
      );
    }

    // Update each project's order field based on its position in the array
    await Promise.all(
      ids.map((id: string, index: number) =>
        db.project.update({
          where: { id },
          data: { order: index },
        })
      )
    );

    return NextResponse.json({ success: true, count: ids.length });
  } catch (error) {
    console.error("Error reordering projects:", error);
    return NextResponse.json(
      { error: "Failed to reorder projects" },
      { status: 500 }
    );
  }
}
