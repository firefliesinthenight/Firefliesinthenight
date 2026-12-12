import { NextResponse } from "next/server";
import { Resend } from "resend";
import { saveMessage } from "@/lib/db";

// Email-list sign-ups. Kept deliberately simple: each sign-up is saved with
// the contact-form messages (about = "Email list sign-up", so they're easy to
// filter in /admin) and emailed to Ahmad, using the same settings as the
// contact form (RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL).
const ABOUT = "Email list sign-up";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const name = typeof body?.name === "string" && body.name.trim() ? body.name.trim() : "(no name)";
  const source = typeof body?.source === "string" ? body.source.slice(0, 100) : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }

  const message = `Please add me to the Fireflies in the Night email list.${source ? `\nSigned up on: ${source}` : ""}`;

  let saved = false;
  if (process.env.POSTGRES_URL) {
    try {
      await saveMessage({ name, email, message, about: ABOUT });
      saved = true;
    } catch (err) {
      console.error("Sign-up: failed to save to database:", err);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Fireflies in the Night <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (saved) return NextResponse.json({ ok: true });
    console.error("Sign-up is not configured: missing RESEND_API_KEY or CONTACT_TO_EMAIL, and saving failed");
    return NextResponse.json({ error: "Sign-up isn't set up yet. Please try again later." }, { status: 503 });
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: email,
      subject: `Fireflies in the Night — ${ABOUT}`,
      text: `New email-list sign-up\n\nName: ${name}\nEmail: ${email}${source ? `\nPage: ${source}` : ""}`,
    });
    if (error) {
      console.error("Resend error:", error);
      if (saved) return NextResponse.json({ ok: true });
      return NextResponse.json({ error: "Could not sign you up. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Sign-up error:", err);
    if (saved) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Could not sign you up. Please try again." }, { status: 500 });
  }
}
