"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data";

export function Hero() {
  const reduce = useReducedMotion();
  const item = {
    hidden: reduce ? {} : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-16 sm:px-8"
    >
      <motion.div
        className="relative mx-auto grid w-full max-w-6xl items-center gap-12 py-16 md:grid-cols-2"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        {/* Text side */}
        <div className="order-2 md:order-1">
          {/* Name Header with padding to avoid script font clipping */}
          <motion.h1
            variants={item}
            className="font-calligraphy py-2 text-6xl font-normal leading-tight text-foreground sm:text-7xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

       {/* Education Subtitle */}
<div className="mt-3 space-y-0.5 uppercase">
  <p className="text-xs font-semibold tracking-wider text-[#E2BA76] sm:text-sm lg:text-base">
    {profile.degree}
  </p>
  <p className="text-xs font-medium tracking-widest text-[#E2BA76]/80 sm:text-sm">
    {profile.school}
  </p>
</div>

          {/* Intro Paragraph */}
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-justify text-base leading-relaxed text-foreground/85 sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            {/* CTA Buttons can go here */}
          </motion.div>
        </div>

        {/* Portrait on the right */}
        <motion.div variants={item} className="order-1 md:order-2">
          <div className="relative mx-auto w-75 sm:w-95 lg:w-[35rem]">
            <div className="relative aspect-[4/5]">
              <Image
                src="/soferganda.png"
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 380px, 300px"
                className="object-contain object-bottom drop-shadow-[0_0_24px_rgba(197,168,128,0.35)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 backdrop-blur-sm [mask-image:linear-gradient(to_top,black,transparent)]"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}