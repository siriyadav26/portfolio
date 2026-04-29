import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import nodemailer from "nodemailer";

// Create Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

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

    // Send email notification to your Gmail
    try {
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
        to: process.env.GMAIL_USER, // Sends to your own Gmail
        replyTo: email, // Reply goes to the visitor
        subject: `Portfolio Contact: Message from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #1a1a2e; border: 2px solid #F64A71; color: #e0e0e0;">
            <h2 style="color: #F64A71; margin-bottom: 20px;">New Portfolio Message</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; color: #a0a0b0; font-weight: bold; width: 80px;">Name:</td>
                <td style="padding: 8px; color: #e0e0e0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px; color: #a0a0b0; font-weight: bold;">Email:</td>
                <td style="padding: 8px;"><a href="mailto:${email}" style="color: #F64A71;">${email}</a></td>
              </tr>
            </table>
            <div style="margin-top: 16px; padding: 12px; background: #0f0f23; border-left: 3px solid #E97451;">
              <p style="color: #a0a0b0; font-size: 12px; margin-bottom: 6px;">Message:</p>
              <p style="color: #e0e0e0; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="margin-top: 20px; font-size: 12px; color: #4a4a5a;">Reply directly to this email to respond to ${name}.</p>
          </div>
        `,
      });
    } catch (emailError) {
      // Email failed but message is saved in DB — log and continue
      console.error("Email send failed:", emailError);
    }

    return NextResponse.json(
      { success: true, message: "Message sent successfully!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process message." },
      { status: 500 }
    );
  }
}
