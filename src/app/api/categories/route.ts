import { NextResponse } from "next/server";

const CATEGORIES = [
  "Documentary",
  "Commercial",
  "Fashion Film",
  "Music Video",
  "Event",
  "Brand Film",
  "Short Film",
];

export async function GET() {
  return NextResponse.json(CATEGORIES);
}