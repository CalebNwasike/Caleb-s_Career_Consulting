import { NextResponse } from "next/server";

// Messages are forwarded through FormSubmit (formsubmit.co) — no account or
// API key required. The first submission triggers a one-time activation email
// to CONTACT_EMAIL; click the confirm link in it and every message after that
// is delivered normally.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "nwasike05@gmail.com";

export async function POST(request: Request) {
  let body: { name?: string; email?: string; role?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, role, message } = body;
  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          role: role || "not specified",
          message,
          _subject: `New inquiry from ${name} — Caleb's Career Consulting`,
          _template: "table",
        }),
      }
    );
    if (!res.ok) {
      throw new Error(`FormSubmit responded ${res.status}`);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not send right now. Please try again in a minute." },
      { status: 502 }
    );
  }
}
