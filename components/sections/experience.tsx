import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { achievements, education } from "@/data/profile";
import { Award, Briefcase, ExternalLink, GraduationCap } from "lucide-react";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience & Education"
      title="Personal Project Experience"
      description="Focused on building production-grade full-stack, AI, and real-time systems through personal projects."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 md:col-span-2">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-foreground">
                Personal Project Experience
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Hands-on experience designing, developing, and deploying full-stack web apps, multi-agent AI pipelines, and real-time collaboration platforms through personal projects.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Education</h3>
          </div>
          <div className="mt-4 space-y-4">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-xl border border-border/50 bg-surface/60 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">
                    {edu.institution}
                  </p>
                  <span className="rounded-full border border-border/60 bg-background/50 px-2.5 py-0.5 text-xs text-muted">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm text-foreground/90">{edu.degree}</p>
                <p className="mt-0.5 text-xs text-muted">{edu.location}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              Leadership &amp; Achievements
            </h3>
          </div>
          <ul className="mt-4 space-y-3">
            {achievements.map((item) => (
              <li
                key={item.text}
                className="rounded-xl border border-border/50 bg-surface/60 p-4 text-sm leading-relaxed text-foreground"
              >
                <p>{item.text}</p>
                {item.links.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-3">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        {link.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
