import { NextResponse } from "next/server";
import { portfolio } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Vercel-ready serverless contact endpoint.
 *
 * Integration options:
 * 1. Resend: Set RESEND_API_KEY (and optional CONTACT_TO_EMAIL) in .env.local / Vercel env vars.
 * 2. Formspree: Set NEXT_PUBLIC_FORMSPREE_ENDPOINT to post directly from the client.
 * 3. Supabase Edge Function: Replace the handler below with your Edge Function URL.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please complete your name, email, and message." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_TO_EMAIL || portfolio.email;

    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          error:
            "Email delivery service is not configured yet. Please use the Email Me button or configure RESEND_API_KEY / Formspree.",
        },
        { status: 501 }
      );
    }

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to deliver message right now. Please use Email Me directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully. Thank you for reaching out!",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
