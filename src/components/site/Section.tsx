import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display mb-2 text-4xl font-semibold text-primary sm:text-5xl">{title}</h2>
          <div className="mb-10 h-px w-24 bg-gradient-to-r from-primary to-transparent" />
        </Reveal>
        {children}
      </div>
    </section>
  );
}