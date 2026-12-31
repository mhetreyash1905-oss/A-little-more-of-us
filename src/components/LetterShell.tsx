"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CHAPTERS } from "@/lib/story";

export function LetterShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const currentIndex = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.path === pathname)
  );
  const current = CHAPTERS[currentIndex];
  const prev = currentIndex > 0 ? CHAPTERS[currentIndex - 1] : null;
  const next =
    currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1] : null;
  const progressPercent = ((currentIndex + 1) / CHAPTERS.length) * 100;

  return (
    <div className="relative z-10 flex min-h-[100svh] flex-col">
      {/* Subtle top progress indicator */}
      <header className="sticky top-0 z-30 border-b border-[var(--petal-soft)]/55 bg-[var(--paper)]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="font-display text-lg font-medium tracking-tight text-[var(--rose-ink)] transition-opacity hover:opacity-75"
          >
            A little more us
          </Link>

          <nav
            aria-label="Letter chapters"
            className="flex items-center gap-1.5 sm:gap-2"
          >
            {CHAPTERS.map((chapter, i) => {
              const isActive = i === currentIndex;
              const isPassed = i < currentIndex;
              return (
                <Link
                  key={chapter.path}
                  href={chapter.path}
                  title={`${chapter.index}. ${chapter.title}`}
                  aria-label={`Go to page ${chapter.index}: ${chapter.title}`}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative flex h-6 w-5 items-center justify-center sm:w-6"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-2.5 w-6 bg-[var(--petal)]"
                        : isPassed
                        ? "h-2 w-2 bg-[var(--petal)]/55 group-hover:bg-[var(--petal)]"
                        : "h-1.5 w-1.5 bg-[var(--petal-soft)] group-hover:bg-[var(--petal)]/60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <span className="shrink-0 text-xs font-medium tabular-nums text-[var(--rose-muted)]">
            {current.index} / {CHAPTERS.length}
          </span>
        </div>

        {/* Continuous delicate rose progress line */}
        <div className="h-[2px] w-full bg-[var(--petal-wash)]">
          <motion.div
            className="h-full bg-gradient-to-r from-[var(--petal-soft)] via-[var(--petal)] to-[var(--petal-deep)]"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </header>

      {/* Main page content with smooth transition */}
      <main className="flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Previous / Next Navigation (hidden on Page 1 opener so its hero CTA shines) */}
      {current.path !== "/" && (
        <footer className="relative z-20 mt-auto border-t border-[var(--petal-soft)]/60 bg-[var(--paper)]/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
            {prev ? (
              <Link
                href={prev.path}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[var(--petal-soft)] bg-[var(--white-rose)] px-4 py-2.5 text-sm font-medium text-[var(--rose-ink)] shadow-sm transition-all duration-200 hover:border-[var(--petal)] hover:bg-[var(--petal-wash)]"
              >
                <ArrowLeft className="h-4 w-4 text-[var(--petal-deep)] transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Previous</span>
                <span className="hidden text-xs text-[var(--rose-muted)] sm:inline">
                  {prev.shortLabel}
                </span>
              </Link>
            ) : (
              <span />
            )}

            <span className="hidden font-hand text-xl text-[var(--rose-muted)] md:inline">
              {current.shortLabel}
            </span>

            {next ? (
              <Link
                href={next.path}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--petal)] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(184,84,107,0.55)] transition-all duration-200 hover:bg-[var(--petal-deep)]"
              >
                <span>{current.nextLabel || "Next"}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            ) : (
              <span className="font-hand text-xl text-[var(--petal-deep)]">
                With love, Yash
              </span>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
