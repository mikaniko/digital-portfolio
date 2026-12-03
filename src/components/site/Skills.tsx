"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { skills } from "@/data";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Skills() {
  const technicalSkills = skills.filter((s) => s.group === "Technical");
  const softSkills = skills.filter((s) => s.group === "Soft");

  return (
    <Section id="skills" title="Skills">
      <div className="space-y-10">
        {/* Technical Skills */}
        <div>
          <h3 className="font-display mb-4 text-xl font-semibold text-primary">
            Technical Skills
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            {technicalSkills.map((group) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title}>
                  <Card className="h-full border-primary/20 bg-card transition hover:border-primary/60">
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                          <Icon className="size-5" />
                        </span>
                        <h4 className="font-display text-lg font-semibold text-foreground">
                          {group.title}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <Badge
                            key={item}
                            variant="secondary"
                            className="border border-primary/20 bg-background/60 px-2.5 py-1 text-xs font-normal text-foreground/90"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="font-display mb-4 text-xl font-semibold text-primary">
            Soft Skills
          </h3>
          <div className="grid gap-5 md:grid-cols-1">
            {softSkills.map((group) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.title}>
                  <Card className="border-primary/20 bg-card transition hover:border-primary/60">
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                          <Icon className="size-5" />
                        </span>
                        <h4 className="font-display text-lg font-semibold text-foreground">
                          {group.title}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <Badge
                            key={item}
                            variant="secondary"
                            className="border border-primary/20 bg-background/60 px-2.5 py-1 text-xs font-normal text-foreground/90"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}