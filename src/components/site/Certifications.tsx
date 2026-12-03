"use client";

import { useState } from "react";
import { Award, ExternalLink, Eye, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { certifications, type Certificate } from "@/data";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Certifications() {
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  return (
    <Section id="certifications" title="Academic Achievements">
      <Reveal>
        <Card className="border-primary/20 bg-card bg-gradient-to-b from-secondary/30 to-transparent">
          <CardContent className="p-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => {
                const pdfUrl = encodeURI(cert.file);
                return (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between rounded-xl border border-primary/20 bg-background/40 p-4 transition hover:border-primary/45"
                  >
                    <div className="flex items-start gap-3">
                      <Award className="mt-0.5 size-5 shrink-0 text-primary" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground">{cert.title}</p>
                        <p className="text-xs text-foreground/65">{cert.issuer}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1 rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary transition hover:bg-primary/25"
                      >
                        <Eye className="size-3.5" />
                        Preview
                      </button>

                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-primary/25 px-2.5 py-1 text-xs text-foreground/80 transition hover:border-primary/50 hover:text-foreground"
                      >
                        <ExternalLink className="size-3.5" />
                        PDF
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </Reveal>

      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
        >
          <div className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-primary/30 bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-primary/20 px-5 py-3.5">
              <div>
                <h4 className="text-sm font-semibold text-foreground sm:text-base">
                  {previewCert.title}
                </h4>
                <p className="text-xs text-foreground/65">{previewCert.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="inline-flex size-8 items-center justify-center rounded-lg border border-primary/20 text-foreground/80 hover:bg-background/60 hover:text-foreground"
                aria-label="Close certificate preview"
              >
                <X className="size-4" />
              </button>
            </div>
            <iframe
              src={encodeURI(previewCert.file)}
              title={previewCert.title}
              className="h-full w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </Section>
  );
}