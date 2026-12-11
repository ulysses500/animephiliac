import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function allowRequest(key: string) {
  const now = Date.now();
  const existing = rateLimitStore.get(key);

  if (!existing || now > existing.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  existing.count += 1;
  return existing.count <= MAX_REQUESTS;
}

function fieldErrorsFrom(issues: ReadonlyArray<{ path: PropertyKey[]; message: string }>) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  // Honeypot: bots that fill every field are silently accepted and dropped.
  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    String((body as Record<string, unknown>).website ?? "").trim() !== ""
  ) {
    return NextResponse.json({ message: "Thank you — your message has been received." });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: fieldErrorsFrom(parsed.error.issues),
      },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (!allowRequest(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  const { name, email, organization, enquiryType, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!apiKey) {
    // No provider configured. Do not silently claim the message was emailed,
    // and do not log personal data.
    return NextResponse.json(
      {
        message:
          "Thank you — your message was received, but email delivery is not configured on this deployment yet. Please write to hello@animephiliac.com in the meantime.",
      },
      { status: 200 },
    );
  }

  if (!to || !from) {
    return NextResponse.json(
      { error: "Contact delivery is not fully configured." },
      { status: 503 },
    );
  }

  const text = [
    "New enquiry from the ANIMEPHILIAC website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Organization: ${organization || "Not provided"}`,
    `Enquiry type: ${enquiryType}`,
    "",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: email,
        subject: `New ${enquiryType} enquiry — ${name}`,
        text,
      }),
    });

    if (!response.ok) {
      throw new Error("Email provider rejected the request");
    }
  } catch {
    return NextResponse.json(
      {
        error:
          "We could not send the message right now. Please email hello@animephiliac.com directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    message: "Thank you — your message has been received.",
  });
}
