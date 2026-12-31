"use client";

import { motion } from "framer-motion";
import { WhiteRoseDivider } from "@/components/WhiteRoseArt";

const REFLECTIONS = [
  {
    before: "When things got heated, I shut down and walked away to stay calm.",
    after:
      "I stay present in the room, breathe, and listen calmly instead of leaving you feeling alone.",
  },
  {
    before: "I tried to explain or defend myself right when emotions were loudest.",
    after:
      "I won't force an immediate debate. I'll hear you first, own my mistakes in the moment, and let things breathe.",
  },
  {
    before: "I let misunderstandings linger without going back to clear them properly.",
    after:
      "Once both of us are calm and ready to really listen, I'll sit down and explain everything clearly and gently.",
  },
];

export default function AccountabilityPage() {
  return (
    <section className="relative mx-auto w-full max-w-4xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl">
        <p className="font-hand text-2xl text-[var(--petal-deep)]">
          No excuses, no pretending
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium leading-[1.08] tracking-tight text-[var(--rose-ink)] sm:text-5xl">
          I&apos;m not perfect, but I want to do better.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--rose-muted)]">
          I&apos;m not going to promise that we&apos;ll never disagree or that
          everything magically becomes easy. What I can promise is how I&apos;m
          choosing to handle my own side from here.
        </p>
      </div>

      {/* Column headings */}
      <div className="mt-14 hidden grid-cols-2 gap-10 border-b border-[var(--petal-soft)] pb-3 text-sm font-medium sm:grid">
        <span className="text-[var(--rose-muted)]">What I didn&apos;t handle well</span>
        <span className="text-[var(--sage)]">What I&apos;m doing differently</span>
      </div>

      {/* Calm, minimal editorial rows */}
      <div className="mt-8 divide-y divide-[var(--petal-soft)]/60 sm:mt-0">
        {REFLECTIONS.map((item, idx) => (
          <motion.div
            key={item.before}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.46,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid gap-5 py-8 sm:grid-cols-2 sm:gap-10"
          >
            <div>
              <p className="mb-1 text-xs font-medium text-[var(--rose-muted)] sm:hidden">
                What I didn&apos;t handle well
              </p>
              <p className="font-display text-xl leading-snug text-[var(--rose-ink)]/75 line-through decoration-[var(--petal-soft)] sm:text-[1.35rem]">
                {item.before}
              </p>
            </div>
            <div>
              <p className="mb-1 text-xs font-medium text-[var(--sage)] sm:hidden">
                What I&apos;m doing differently
              </p>
              <p className="text-base leading-relaxed text-[var(--rose-ink)]">
                {item.after}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quiet bottom realization */}
      <div className="mt-14 rounded-2xl border border-[var(--sage-soft)] bg-[var(--white-rose)]/85 p-7 sm:p-9">
        <p className="font-display text-2xl leading-relaxed text-[var(--rose-ink)] sm:text-[1.65rem]">
          I realized that walking away to &ldquo;keep peace&rdquo; isn&apos;t
          actually peace if it leaves the person I love feeling abandoned.
          Learning to stay steady when things get tense is on me — and I&apos;m
          ready to actually practice it, not just talk about it.
        </p>
      </div>

      <WhiteRoseDivider className="mt-12" />
    </section>
  );
}
