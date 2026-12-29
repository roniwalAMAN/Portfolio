import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/button";
import { projects } from "@/data/profile";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="Systems that blend performant frontends with reliable, observable backends."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <Card
            key={project.title}
            className="flex h-full flex-col p-6 hover:ring-1 hover:ring-accent/30"
          >
            <div>
              <h3 className="text-xl font-semibold leading-snug">
                {project.title}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {project.type && (
                  <span className="inline-flex rounded-full border border-border/60 bg-surface/80 px-2.5 py-0.5 text-xs text-muted">
                    {project.type}
                  </span>
                )}
                {project.period && (
                  <span className="inline-flex rounded-full border border-border/40 bg-background/40 px-2.5 py-0.5 text-xs text-muted">
                    {project.period}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </div>

            {project.highlights && Array.isArray(project.highlights) ? (
              <ul className="mt-4 space-y-2">
                {project.highlights.map((highlight: string) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/60 bg-surface/80 px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.links?.live || project.links?.github) && (
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                {project.links?.live ? (
                  <LinkButton
                    href={project.links.live}
                    variant="primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </LinkButton>
                ) : null}
                {project.links?.github ? (
                  <LinkButton
                    href={project.links.github}
                    variant="secondary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </LinkButton>
                ) : null}
              </div>
            )}
          </Card>
        ))}
      </div>
    </Section>
  );
}

