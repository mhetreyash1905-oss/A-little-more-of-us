"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, RotateCcw, X } from "lucide-react";
import {
  FloatingWhitePetals,
  WhiteRoseSprig,
  WhiteRoseDivider,
} from "@/components/WhiteRoseArt";

function firePartyPoppers() {
  const colors = ["#d47287", "#f0cad2", "#fffcfb", "#e8a0b0", "#f7d6e0", "#677d6d"];

  // Immediate dual side party poppers
  confetti({
    particleCount: 90,
    angle: 60,
    spread: 68,
    origin: { x: 0.05, y: 0.72 },
    colors,
  });
  confetti({
    particleCount: 90,
    angle: 120,
    spread: 68,
    origin: { x: 0.95, y: 0.72 },
    colors,
  });

  // Follow-up joyful burst from center
  setTimeout(() => {
    confetti({
      particleCount: 110,
      spread: 100,
      origin: { x: 0.5, y: 0.45 },
      colors,
    });
  }, 320);

  setTimeout(() => {
    confetti({
      particleCount: 70,
      angle: 65,
      spread: 55,
      origin: { x: 0.15, y: 0.8 },
      colors,
    });
    confetti({
      particleCount: 70,
      angle: 115,
      spread: 55,
      origin: { x: 0.85, y: 0.8 },
      colors,
    });
  }, 680);
}

function notifyChoice(choice: "yes" | "no") {
  try {
    fetch("/api/response", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice }),
      cache: "no-store",
      keepalive: true,
    }).catch((err) => {
      console.error("Response notification failed:", err);
    });
  } catch {
    // Keep the UI experience smooth even if offline.
  }
}

export default function ChancePage() {
  const [choice, setChoice] = useState<"idle" | "yes" | "no">("idle");
  const [showModal, setShowModal] = useState(false);

  const handleYes = () => {
    setChoice("yes");
    setShowModal(true);
    firePartyPoppers();
    notifyChoice("yes");
  };

  const handleNo = () => {
    setChoice("no");
    notifyChoice("no");
    // Gently attempt to close the tab after a tiny beat so the keepalive request fires cleanly.
    setTimeout(() => {
      try {
        window.close();
      } catch {
        // Fallback handled cleanly by the closing state UI.
      }
    }, 350);
  };

  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-12 sm:px-8 sm:py-16">
      <FloatingWhitePetals count={9} />

      <AnimatePresence mode="wait">
        {choice === "no" ? (
          <motion.div
            key="goodbye"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto max-w-lg rounded-[24px] border border-[var(--petal-soft)] bg-[var(--white-rose)]/95 p-10 text-center shadow-[0_24px_60px_-28px_rgba(74,35,45,0.18)]"
          >
            <WhiteRoseSprig className="mx-auto h-28 w-28 opacity-85" />
            <h1 className="mt-4 font-display text-3xl font-medium text-[var(--rose-ink)] sm:text-4xl">
              Thank you for reading this far, Deepika.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--rose-muted)]">
              I respect your decision completely. You can close this tab whenever
              you&apos;re ready. I truly wish you peace, laughter, and happiness —
              always.
            </p>
            <p className="mt-6 font-hand text-3xl text-[var(--rose-ink)]">
              — Yash
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setChoice("idle")}
                className="text-xs text-[var(--rose-muted)] underline decoration-[var(--petal-soft)] underline-offset-4 transition-colors hover:text-[var(--rose-ink)]"
              >
                Go back to the letter
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="climax"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto w-full max-w-2xl rounded-[28px] border border-[var(--petal-soft)] bg-[var(--white-rose)]/95 px-7 py-10 text-center shadow-[0_28px_70px_-30px_rgba(74,35,45,0.22)] sm:px-12 sm:py-14"
          >
            <WhiteRoseSprig className="mx-auto -mt-4 h-28 w-28 opacity-90 sm:h-32 sm:w-32" />

            <p className="font-hand text-2xl text-[var(--petal-deep)]">
              For you, Deepika
            </p>

            <h1 className="mt-2 font-display text-4xl font-medium leading-[1.08] tracking-tight text-[var(--rose-ink)] sm:text-5xl">
              One more chance?
            </h1>

            <div className="mx-auto mt-6 max-w-lg space-y-4 font-display text-[1.22rem] leading-[1.7] text-[var(--rose-ink)] sm:text-[1.32rem]">
              <p>
                I don&apos;t expect everything to become perfect overnight. I
                don&apos;t expect you to forget what happened. I just hope that
                maybe you might be willing to let me show you that I can do
                better.
              </p>
              <p>
                I want to fix what I can, learn from what went wrong, and make
                2027 a better chapter for both of us. I&apos;m happy even if you
                choose to be happy without me — I just would love the chance to
                put in more effort so you could be even happier with me.
              </p>
              <p>
                I know real change takes time — probably 5–6 months of patient
                effort. So I&apos;m asking you for that time to fix everything
                in me, in us, and around us, so we can stay strong together and
                not separate.
              </p>
              <p className="pt-1 text-[1.36rem] font-medium leading-[1.6] text-[var(--rose-ink)] sm:text-[1.5rem]">
                And even if you still choose not to stay with me, I will respect
                your decision — I just won&apos;t stop trying, because I always
                wish to stay with you.
              </p>
              <p className="pt-1 font-medium">
                If there&apos;s still a little part of you that wants to try
                again, would you consider giving us another chance?
              </p>
            </div>

            <WhiteRoseDivider className="my-7" />

            <p className="font-hand text-3xl text-[var(--rose-ink)]">
              Always yours, Yash
            </p>

            {/* Honest, free, non-manipulative choice */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={handleYes}
                className="group inline-flex w-full min-w-[140px] items-center justify-center gap-2 rounded-full bg-[var(--petal)] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(184,84,107,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--petal-deep)] sm:w-auto"
              >
                <Heart className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-110" />
                <span>Yes</span>
              </button>

              <button
                type="button"
                onClick={handleNo}
                className="inline-flex w-full min-w-[140px] items-center justify-center rounded-full border border-[var(--petal-soft)] bg-[var(--white-rose)] px-8 py-3.5 text-sm font-medium text-[var(--rose-muted)] transition-colors duration-200 hover:border-[var(--rose-muted)]/50 hover:text-[var(--rose-ink)] sm:w-auto"
              >
                No
              </button>
            </div>

            <p className="mt-4 text-xs text-[var(--rose-muted)]">
              Whatever you choose, there are no hard feelings. Your answer is
              completely yours.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Joyful celebration popup when YES is clicked */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--rose-ink)]/35 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="yes-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-[var(--petal-soft)] bg-[var(--white-rose)] p-8 text-center shadow-[0_30px_80px_-20px_rgba(74,35,45,0.35)]"
            >
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close celebration popup"
                className="absolute right-4 top-4 rounded-full p-2 text-[var(--rose-muted)] transition-colors hover:bg-[var(--petal-wash)] hover:text-[var(--rose-ink)]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-5 h-32 w-32 overflow-hidden rounded-full border-4 border-[var(--petal-wash)] bg-[var(--petal-wash)] shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gifs/bear-hug.gif"
                  alt="Cute celebrating bear hug"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--petal-deep)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>best start to 2027</span>
              </div>

              <h2
                id="yes-modal-title"
                className="mt-2 font-display text-4xl font-semibold leading-tight text-[var(--rose-ink)] sm:text-[2.6rem]"
              >
                THANK YOU!!
              </h2>
              <p className="mt-2 font-hand text-3xl text-[var(--petal-deep)] sm:text-4xl">
                I Love you bachaaa!!!!
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--rose-muted)]">
                Text me whenever you&apos;re ready, bhondu. I&apos;ll be right
                here — calmer, softer, and ready to do this right with you.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={firePartyPoppers}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--petal)] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[var(--petal-deep)]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>More confetti!</span>
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--petal-soft)] bg-[var(--white-rose)] px-5 py-2.5 text-sm font-medium text-[var(--rose-ink)] transition-colors hover:bg-[var(--petal-wash)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Read again</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
