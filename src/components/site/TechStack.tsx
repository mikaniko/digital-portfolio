"use client";

import type { ReactNode } from "react";
import { Code2 } from "lucide-react";
import { techStack } from "@/data";

const logoFileMap: Record<string, string> = {
  HTML5: "/html5-light.svg",
  CSS3: "/css3-light.svg",
  "JavaScript (ES6)": "/js-light.svg",
  "React.js": "/react-light.svg",
  "Tailwind CSS": "/tailwindcss-light.svg",
  "Node.js": "/nodejs2-light.svg",
  MySQL: "/mysql-light.svg",
  "C#": `/${encodeURIComponent("c#-light.svg")}`,
  Java: "/java-light.svg",
};

function TechLogo({ name }: { name: string }): ReactNode {
  const src = logoFileMap[name];

  if (!src) {
    return <Code2 className="size-5 text-primary" />;
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      className="size-5 object-contain"
    />
  );
}

export function TechStack() {
  return (
    <section id="tech-stack" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Tech Stack
          </h2>
          <div className="mt-2 h-px w-48 bg-gradient-to-r from-primary/70 to-transparent" />
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-3 rounded-xl border border-primary/20 bg-card/70 px-4 py-3 backdrop-blur-sm transition-colors hover:border-primary/45 hover:bg-card/90"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background/70 ring-1 ring-white/10">
                <TechLogo name={tech.name} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {tech.name}
                </p>
                <p className="truncate text-xs text-foreground/65">
                  {tech.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}