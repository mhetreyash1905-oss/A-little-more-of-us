"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import {
  FloatingWhitePetals,
  WhiteRoseSprig,
  WhiteRoseDivider,
} from "@/components/WhiteRoseArt";

export default function OpeningPage() {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-12 sm:px-8 sm:py-16">
      <FloatingWhitePetals count={11} />

      {/* Decorative white-rose sprigs tucked in corners */}
      <WhiteRoseSprig className="pointer-events-none fixed -bottom-10 -left-10 z-0 h-44 w-44 rotate-12 opacity-65 sm:h-56 sm:w-56" />
      <WhiteRoseSprig className="pointer-events-none fixed -right-12 top-16 z-0 h-40 w-40 -rotate-12 -scale-x-100 opacity-55 sm:h-52 sm:w-52" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Editorial headline & opening note */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <p className="font-hand text-2xl text-[var(--petal-deep)] sm:text-3xl">
            For Deepika, before 2027 begins
          </p>

          <h1 className="mt-4 font-display text-5xl font-medium leading-[1.05] tracking-tight text-[var(--rose-ink)] sm:text-6xl lg:text-[4.25rem]">
            Before this year ends, there is something I want you to read.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--rose-muted)] sm:text-lg lg:mx-0">
            No pressure, no expectations, and no tricks. Just a quiet little
            space I made for you — with the memories I still hold close, the
            mistakes I want to own properly, and a few honest words I didn&apos;t
            want to leave unsaid.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              href="/year"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--petal)] px-7 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(184,84,107,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--petal-deep)]"
            >
              <MailOpen className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
              <span>Open this little letter</span>
            </Link>
            <span className="text-xs text-[var(--rose-muted)]">
              7 short pages &middot; take your time
            </span>
          </div>

          <WhiteRoseDivider className="mt-10 justify-center lg:justify-start" />
          <p className="mt-3 font-hand text-xl text-[var(--rose-muted)]">
            — Yash
          </p>
        </motion.div>

        {/* Soft arch cameo holding the cute animated GIF + white rose wax seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[330px]"
        >
          <div className="relative rounded-t-[170px] rounded-b-[28px] border border-[var(--petal-soft)] bg-[var(--white-rose)] p-3.5 shadow-[0_28px_60px_-24px_rgba(74,35,45,0.22)]">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-t-[156px] rounded-b-[18px] bg-[#fffcfb]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/gifs/bubu-dudu.gif"
                alt="Cute animated bears together"
                className="h-full w-full object-contain p-2"
              />
            </div>

            <div className="mt-3 pb-1 text-center">
              <p className="font-hand text-2xl text-[var(--rose-ink)]">
                for my bhondu
              </p>
              <p className="mt-0.5 text-xs text-[var(--rose-muted)]">
                wrapped with white roses &amp; honesty
              </p>
            </div>
          </div>

          {/* Floating crisp white-rose seal badge */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--petal-soft)] bg-[var(--white-rose)] shadow-[0_10px_25px_-10px_rgba(74,35,45,0.22)] sm:-right-6 sm:h-20 sm:w-20"
          >
            <WhiteRoseSprig className="h-12 w-12 sm:h-14 sm:w-14" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
