import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { projects, type Project } from "@/data";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

function ProjectCard({ p }: { p: Project }) {
  return (
    <Card className="flex h-full flex-col border-primary/20 bg-card transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_28px_-6px] hover:shadow-primary/40">
      <CardContent className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-primary">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/75">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Badge key={t} className="bg-secondary text-primary">{t}</Badge>
          ))}
        </div>
        <ul className="mt-5 space-y-2 text-sm text-foreground/70">
          {p.skills.map((s) => (
            <li key={s} className="border-l-2 border-primary/50 pl-3">{s}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-5 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="h-full">
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}