"use client";

import { about } from "@/data";

export function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            About Me
          </h2>
          <div className="mt-2 h-px w-48 bg-gradient-to-r from-primary/70 to-transparent" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {about.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-primary/20 bg-card/70 p-6 backdrop-blur-sm transition-colors hover:border-primary/45"
              >
                <div className="mb-3.5 inline-flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/75">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}