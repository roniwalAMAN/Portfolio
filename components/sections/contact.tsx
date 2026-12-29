"use client";

import { useState } from "react";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button, LinkButton } from "@/components/ui/button";
import { bio } from "@/data/profile";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().max(120, "Subject is too long.").optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(3000, "Message is too long (max 3000 characters)."),
});

type FormState = {
  status: "idle" | "loading" | "success" | "error";
  message?: string;
  showDirectFallback?: boolean;
};

function buildDirectMailLinks(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const subjectText = data.subject.trim()
    ? data.subject.trim()
    : data.name.trim()
      ? `Portfolio inquiry from ${data.name.trim()}`
      : "Hello Aman";

  const bodyLines = [
    data.message.trim() || "Hi Aman,",
    data.name.trim() || data.email.trim()
      ? `\n---\n${data.name.trim()}${data.email.trim() ? ` (${data.email.trim()})` : ""}`
      : "",
  ].filter(Boolean);

  const bodyText = bodyLines.join("\n");

  const mailtoUrl = `mailto:${bio.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(bio.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  return { mailtoUrl, gmailUrl };
}

export function Contact() {
  const [formState, setFormState] = useState<FormState>({ status: "idle" });
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(bio.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState({ status: "idle", message: undefined });

    const parsed = schema.safeParse(formData);
    if (!parsed.success) {
      setFormState({
        status: "error",
        message: parsed.error.issues[0]?.message ?? "Invalid input.",
      });
      return;
    }

    setFormState({ status: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const payload = await res.json().catch(() => null);

      if (!res.ok || !payload?.delivered) {
        setFormState({
          status: "error",
          message:
            payload?.error ??
            "Could not send your message via the form. Please email me directly.",
          showDirectFallback: true,
        });
        return;
      }

      setFormState({
        status: "success",
        message: "Message sent! Thanks for reaching out — I’ll reply soon.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch (error) {
      console.error(error);
      setFormState({
        status: "error",
        message:
          "Network error while sending. You can send your message directly via Gmail or your email app.",
        showDirectFallback: true,
      });
    }
  }

  const directLinks = buildDirectMailLinks(formData);

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let’s connect"
      description="Send me a direct message here or email me anytime about internships, projects, or collaborations."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-muted">
                  Direct Email
                </p>
                <a
                  href={`mailto:${bio.email}`}
                  className="font-medium text-foreground transition hover:text-accent"
                >
                  {bio.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/70 bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted transition hover:border-accent hover:text-accent"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted">
            Prefer opening your inbox directly? Compose an email in one click or
            use the message form to reach me straight from the portfolio.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <LinkButton
              href={directLinks.gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <Mail className="h-4 w-4" />
              Email via Gmail
            </LinkButton>
            <LinkButton href={directLinks.mailtoUrl} variant="secondary">
              <ExternalLink className="h-4 w-4" />
              Open Mail App
            </LinkButton>
          </div>

          <div className="mt-6 border-t border-border/60 pt-5">
            <p className="text-xs uppercase tracking-wide text-muted">
              Profiles
            </p>
            <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {bio.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-1.5 text-foreground transition hover:text-accent"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-muted" />
                </a>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            {/* Hidden honeypot field against spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-sm text-muted"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="rounded-xl border border-border/60 bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your name"
                />
              </div>
              <div className="grid gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-sm text-muted"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="rounded-xl border border-border/60 bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <label
                htmlFor="contact-subject"
                className="text-sm text-muted"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="rounded-xl border border-border/60 bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Opportunity, collaboration, or just saying hi"
              />
            </div>

            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="contact-message"
                  className="text-sm text-muted"
                >
                  Message *
                </label>
                <span className="text-xs text-muted">
                  {formData.message.length}/3000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                required
                maxLength={3000}
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="rounded-xl border border-border/60 bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Write your message here..."
              />
            </div>

            {formState.message && (
              <div
                role={formState.status === "error" ? "alert" : "status"}
                className={`rounded-xl border p-3 text-sm ${
                  formState.status === "error"
                    ? "border-red-400/40 bg-red-500/10 text-red-300"
                    : "border-accent/40 bg-accent/10 text-accent"
                }`}
              >
                <div className="flex items-start gap-2">
                  {formState.status === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{formState.message}</span>
                </div>
                {formState.showDirectFallback && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={directLinks.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-surface px-3 py-1 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent"
                    >
                      Send this via Gmail
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={directLinks.mailtoUrl}
                      className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-surface px-3 py-1 text-xs font-medium text-foreground transition hover:border-accent hover:text-accent"
                    >
                      Open Mail App
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </div>
            )}

            <Button
              type="submit"
              disabled={formState.status === "loading"}
              className="w-full justify-center"
            >
              {formState.status === "loading" ? (
                "Sending..."
              ) : (
                <>
                  Send message <Send className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </Section>
  );
}
