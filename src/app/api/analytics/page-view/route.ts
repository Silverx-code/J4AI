import { NextResponse } from "next/server";
import { db, schema } from "@/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const visitorId = typeof body.visitorId === "string" ? body.visitorId : "";
    const path = typeof body.path === "string" ? body.path : "";
    if (!/^[0-9a-f-]{36}$/i.test(visitorId) || !path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api") || path.length > 300) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    await db.insert(schema.pageViews).values({ visitorId, path });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
