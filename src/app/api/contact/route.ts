import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // Save message to database
    await db.contactMessage.create({
      data: { name, email, message },
    });

    return NextResponse.json(
      { success: true, message: "Message saved successfully!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to save message." },
      { status: 500 }
    );
  }
}
