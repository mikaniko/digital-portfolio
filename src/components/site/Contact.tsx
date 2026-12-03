"use client";

import { Globe, Mail, MessageSquare, Phone } from "lucide-react";
import { profile } from "@/data";
import { Section } from "./Section";

export function Contact() {
  const rawPhone =
    typeof profile.phone === "string" && profile.phone.trim().length > 0
      ? profile.phone.trim()
      : profile.phone != null
        ? String(profile.phone)
        : "+63 950 355 4087";
  const normalizedPhone = rawPhone.replace(/[^\d+]/g, "");
  const telHref = `tel:${normalizedPhone}`;
  const smsHref = `sms:${normalizedPhone}`;

  const cleanEmail = profile.email.trim();
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    cleanEmail
  )}`;

  return (
    <Section id="contact" title="Get in Touch">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Email Container -> Opens Gmail compose directly in browser */}
        <a
          href={gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-xl border border-primary/20 bg-card p-5 transition hover:border-primary/60"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
            <Mail className="size-5 text-primary" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-foreground/60">Email</p>
            <span className="break-all text-sm font-medium text-foreground/90 sm:text-base">
              {cleanEmail}
            </span>
          </div>
        </a>

        {/* Contact Number Container -> Opens Phone Dialer & SMS app */}
        <div className="flex flex-col justify-between rounded-xl border border-primary/20 bg-card p-5 transition hover:border-primary/60">
          <a href={telHref} className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
              <Phone className="size-5 text-primary" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-foreground/60">Phone</p>
              <span className="break-all text-sm font-medium text-foreground/90 sm:text-base">
                {rawPhone}
              </span>
            </div>
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-primary/15 pt-3">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-secondary/80"
            >
              <Phone className="size-3.5" />
              Call
            </a>
            <a
              href={smsHref}
              className="inline-flex items-center gap-1.5 rounded-md border-primary/25 bg-secondary px-3 py-1.5 text-xs font-medium text-foreground/85 transition hover:border-primary/50 hover:text-foreground"
            >
              <MessageSquare className="size-3.5 text-primary" />
              SMS
            </a>
          </div>
        </div>

        {/* LinkedIn Container */}
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 rounded-xl border border-primary/20 bg-card p-5 transition hover:border-primary/60"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary">
            <Globe className="size-5 text-primary" />
          </span>
          <div className="min-w-0">
            <span className="break-all text-sm font-medium text-foreground/90 sm:text-base">
              LinkedIn profile
            </span>
          </div>
        </a>
      </div>
    </Section>
  );
}