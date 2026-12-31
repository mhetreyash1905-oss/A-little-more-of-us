"use client";

import { motion } from "framer-motion";
import { WhiteRoseSprig } from "@/components/WhiteRoseArt";

export default function UnsaidPage() {
  return (
    <section className="relative mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-12 sm:px-8 sm:py-16">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="letter-sheet relative w-full overflow-hidden rounded-[6px] px-7 py-10 sm:px-14 sm:py-14"
      >
        {/* Pressed white rose in corner */}
        <WhiteRoseSprig className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 opacity-50 sm:h-44 sm:w-44" />

        <div className="relative z-10">
          <p className="font-hand text-3xl text-[var(--petal-deep)]">
            Dear Deepika,
          </p>

          <div className="mt-7 space-y-6 font-display text-[1.28rem] leading-[1.78] text-[var(--rose-ink)] sm:text-[1.4rem]">
            <p>
              I know how difficult our past few months have been, but I want to
              give us a chance and try to fix everything.
            </p>

            <p>
              You know how much I love and adore you — please forgive me.
            </p>

            <p>
              I miss how bubbly and endlessly positive you are, even when things
              are messy. I miss that funny, cute laugh that somehow flips my
              whole mood without you even trying. I miss calling you{" "}
              <span className="italic text-[var(--petal-deep)]">bhondu</span>{" "}
              and pulling your cheeks just to watch you pretend to be annoyed.
            </p>

            <p>
              I miss our time spent together. I miss everything. I don&apos;t
              want to keep missing things like this — I want to fix it and
              relive all of it together with you. Please understand.
            </p>

            <p>
              I know you&apos;re deeply sensitive underneath that loud energy —
              and I know I didn&apos;t always slow down enough to protect that
              part of you. When I stepped away during fights to keep myself calm,
              I left you sitting with your feelings alone. I wish I had been
              steadier for you.
            </p>

            <p>
              I mean it when I say I want you to be happy even if your life takes
              you somewhere without me. That&apos;s never going to change. I just
              also know I want to try harder — to actually show up better — so
              maybe, if you want to, you could be even happier with me.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--petal-soft)]/60 pt-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs text-[var(--rose-muted)]">Always yours,</p>
              <p className="font-hand text-4xl text-[var(--rose-ink)]">YASH</p>
            </div>
            <p className="font-display text-sm italic text-[var(--rose-muted)]">
              written slowly, without a single script
            </p>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
