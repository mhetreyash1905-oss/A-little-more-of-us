"use client";

import { motion } from "framer-motion";
import { WhiteRoseSprig } from "@/components/WhiteRoseArt";

const HOPES = [
  {
    title: "Talking before things explode",
    detail:
      "Checking in calmly when something feels off, instead of letting small hurts pile up until they hurt both of us.",
  },
  {
    title: "Staying present in hard moments",
    detail:
      "Breathing through tension side by side, listening first, and saving heavy explanations for when both of us are calm.",
  },
  {
    title: "More ordinary warm memories",
    detail:
      "More bike rides without rushing, quiet campus evenings, spontaneous walks, and laughing until it gets ridiculous.",
  },
  {
    title: "Backing each other's goals",
    detail:
      "Showing up for each other's rehearsals, studies, and dreams — celebrating wins without keeping score.",
  },
  {
    title: "Protecting your soft side",
    detail:
      "Remembering how sensitive you really are, even when you act tough or get annoyed fast, and speaking with gentleness.",
  },
  {
    title: "Growing without losing ourselves",
    detail:
      "Becoming better individually and stronger together — one honest, patient day at a time.",
  },
];

export default function Year2027Page() {
  return (
    <section className="relative mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
      {/* Sculpted editorial 2027 visual centerpiece */}
      <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <span
            aria-hidden="true"
            className="block select-none font-display text-[5.5rem] font-medium leading-none tracking-tight text-[var(--petal-soft)] sm:text-[7.5rem] lg:text-[8.5rem]"
          >
            2027
          </span>
          <WhiteRoseSprig className="pointer-events-none absolute -top-6 right-2 h-28 w-28 opacity-80 sm:right-8 sm:h-36 sm:w-36" />
          <p className="-mt-4 font-hand text-3xl text-[var(--petal-deep)] sm:-mt-6">
            a softer chapter, together
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-[var(--rose-ink)] sm:text-5xl">
            What if next year feels different?
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--rose-muted)]">
            This year has been tough. I don&apos;t want to carry the same
            mistakes into 2027. I don&apos;t expect perfection — I just want to
            make the next year better, calmer, and warmer for both of us.
          </p>
        </motion.div>
      </div>

      {/* Featured big point #1: Anger & healing */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 rounded-[22px] border border-[var(--petal-soft)] bg-[var(--white-rose)]/95 p-7 shadow-[0_20px_48px_-26px_rgba(74,35,45,0.2)] sm:p-10"
      >
        <p className="font-hand text-2xl text-[var(--petal-deep)]">
          01 &middot; The biggest thing we fix together
        </p>
        <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[var(--rose-ink)] sm:text-4xl">
          Controlling anger &amp; fixing everything around it.
        </h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--rose-muted)] sm:text-[1.05rem]">
          No more letting anger speak louder than love. Pausing before words
          get harsh, never walking away in silence when things feel tense, and
          working through every anger-driven misunderstanding calmly — so a bad
          moment never hurts what we actually have.
        </p>
      </motion.div>

      {/* Asymmetrical staggered commitments (not a rigid SaaS card grid) */}
      <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {HOPES.map((hope, idx) => (
          <motion.div
            key={hope.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.46,
              delay: 0.08 + idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`border-t border-[var(--petal-soft)] pt-5 ${
              idx % 3 === 1 ? "lg:mt-8" : idx % 3 === 2 ? "lg:mt-16" : ""
            }`}
          >
            <h2 className="font-display text-2xl font-medium leading-snug text-[var(--rose-ink)]">
              {hope.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--rose-muted)]">
              {hope.detail}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Bottom gentle visual cue */}
      <div className="mt-16 text-center">
        <p className="font-display text-xl italic text-[var(--rose-ink)] sm:text-2xl">
          Not magic. Not overnight. Just two people trying again with softer
          hearts.
        </p>
      </div>
    </section>
  );
}
