import { NextResponse } from "next/server";
import { db, schema } from "@/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ message: "Thanks for subscribing." }, { status: 200 });
    }
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (body.consent !== true) return NextResponse.json({ error: "Please agree to receive email updates to subscribe." }, { status: 400 });
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    }
    const inserted = await db.insert(schema.subscribers).values({ email }).onConflictDoNothing().returning({ id: schema.subscribers.id });
    return NextResponse.json({ message: inserted.length ? "You’re subscribed. Thanks for following J4AI." : "This email is already on the J4AI updates list." }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "We could not complete your signup. Please try again." }, { status: 500 });
  }
}
