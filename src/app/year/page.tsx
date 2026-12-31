"use client";

import { motion } from "framer-motion";
import { WhiteRoseDivider, WhiteRoseSprig } from "@/components/WhiteRoseArt";

const TIMELINE = [
  {
    moment: "Where we started",
    tone: "warm",
    text: "First year of college. A drama performance clip on Instagram, asking you for a story mention, and talking about where we were from. I didn't expect one simple tag to become someone I couldn't stop thinking about.",
  },
  {
    moment: "The hug that made it click",
    tone: "warm",
    text: "I'll be honest — at first I was confused about my own feelings. Everything became clear the day you hugged me. It wasn't dramatic or loud; it just felt unexpectedly comfortable, like my mind finally exhaled.",
  },
  {
    moment: "When the hard days came",
    tone: "honest",
    text: "This year wasn't gentle on us. Arguments got sharper. Words came out fast in anger, and things hurt more than either of us probably meant them to. Misunderstandings piled up before we ever slowed down to clear them.",
  },
  {
    moment: "The loop I wish we had broken",
    tone: "honest",
    text: "When things got heated, I shut down and stepped away from arguments just to stay calm. I thought I was avoiding a bigger fight — I didn't realize that walking away can leave a sensitive person feeling abandoned and completely alone right when they needed someone to stay.",
  },
  {
    moment: "Where we stand today",
    tone: "hopeful",
    text: "I know the pain wasn't only mine. You felt hurt, unheard, and exhausted too. Before we step into 2027, I don't want to carry that same silence forward or pretend this year didn't happen. I just want to face it honestly.",
  },
];

export default function YearPage() {
  return (
    <section className="relative mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
      <WhiteRoseSprig className="pointer-events-none absolute -right-10 top-6 hidden h-40 w-40 opacity-35 lg:block" />

      <div className="max-w-2xl">
        <p className="font-hand text-2xl text-[var(--petal-deep)]">
          Looking back honestly
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium leading-[1.08] tracking-tight text-[var(--rose-ink)] sm:text-5xl">
          A year that wasn&apos;t easy for either of us.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--rose-muted)]">
          I don&apos;t want to rewrite this year or only talk about how I felt.
          We both lived through the good parts and the heavy parts — and you
          deserve to have your side acknowledged too.
        </p>
      </div>

      {/* Editorial asymmetrical timeline */}
      <div className="relative mt-14">
        {/* Vertical rose-stem line */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 top-3 w-px bg-gradient-to-b from-[var(--petal-soft)] via-[var(--petal)]/65 to-[var(--sage-soft)] sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="space-y-10 sm:space-y-14">
          {TIMELINE.map((entry, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.article
                key={entry.moment}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.48,
                  delay: Math.min(idx * 0.07, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative grid grid-cols-[24px_1fr] items-start gap-4 sm:grid-cols-2 sm:gap-12`}
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className={`relative z-10 mt-2 h-3.5 w-3.5 justify-self-center rounded-full border-2 border-[var(--white-rose)] shadow-sm sm:absolute sm:left-1/2 sm:-translate-x-1/2 ${
                    entry.tone === "warm"
                      ? "bg-[var(--petal)]"
                      : entry.tone === "honest"
                      ? "bg-[var(--rose-ink)]/70"
                      : "bg-[var(--sage)]"
                  }`}
                />

                {/* Content placed alternating on desktop */}
                <div
                  className={`${
                    isLeft
                      ? "sm:col-start-1 sm:pr-6 sm:text-right"
                      : "sm:col-start-2 sm:pl-6 sm:text-left"
                  }`}
                >
                  <h2 className="font-display text-2xl font-medium text-[var(--rose-ink)] sm:text-[1.7rem]">
                    {entry.moment}
                  </h2>
                  <p className="mt-2.5 text-[0.96rem] leading-relaxed text-[var(--rose-muted)]">
                    {entry.text}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Quiet pull quote */}
      <div className="mx-auto mt-16 max-w-xl text-center">
        <WhiteRoseDivider className="mb-6" />
        <blockquote className="font-display text-2xl italic leading-snug text-[var(--rose-ink)] sm:text-3xl">
          &ldquo;I hurt too, yes — but I know I wasn&apos;t the only one
          carrying a heavy heart this year.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
