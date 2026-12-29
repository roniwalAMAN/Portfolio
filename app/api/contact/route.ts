import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  subject: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(3000, "Message is too long (max 3000 characters)."),
  website: z.string().optional().default(""),
});

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error: parsed.error.issues[0]?.message ?? "Invalid message payload.",
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Honeypot check: silently acknowledge bot submissions without sending mail.
  if (website.trim().length > 0) {
    return NextResponse.json({ ok: true, delivered: true });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const contactEmail = process.env.CONTACT_TARGET_EMAIL?.trim() ?? "";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const hasValidKey =
    resendApiKey.startsWith("re_") && resendApiKey.length > 10;

  if (!hasValidKey || !contactEmail) {
    console.warn(
      "[contact] Email delivery skipped: missing/placeholder RESEND_API_KEY or CONTACT_TARGET_EMAIL."
    );
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Direct form delivery is not configured yet. Please send your message via Gmail or your email app below.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(resendApiKey);
  const emailSubject = subject
    ? `[Portfolio] ${subject} — ${name}`
    : `New portfolio message from ${name}`;

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    subject ? `Subject: ${subject}` : null,
    "",
    "Message:",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #0f172a;">
      <h2 style="margin: 0 0 12px;">New message from your portfolio</h2>
      <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p style="margin: 0 0 6px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
      ${subject ? `<p style="margin: 0 0 12px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
      <div style="margin-top: 16px; padding: 14px 16px; background: #f1f5f9; border-radius: 10px; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: contactEmail,
      replyTo: email,
      subject: emailSubject,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      console.error("[contact] Resend API error:", error.name, error.message);
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          code: "SEND_FAILED",
          error:
            "Could not deliver your message via the form right now. Please send it via Gmail or your email app below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true, id: data?.id });
  } catch (error) {
    console.error("[contact] Unexpected error while sending email:", error);
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        code: "SEND_FAILED",
        error:
          "Could not send message right now. Please send it via Gmail or your email app below.",
      },
      { status: 500 }
    );
  }
}
