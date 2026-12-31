"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Film, Play } from "lucide-react";
import { MEMORIES, MUSIC_VIDEO } from "@/lib/story";
import { MemoryPhoto } from "@/components/MemoryPhoto";
import { WhiteRoseDivider } from "@/components/WhiteRoseArt";

export default function MemoriesPage() {
  const [showEmbed, setShowEmbed] = useState(false);

  return (
    <section className="relative mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
      {/* Header + playful GIF sticker */}
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-hand text-2xl text-[var(--petal-deep)]">
            Scrapbook pages
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium leading-[1.08] tracking-tight text-[var(--rose-ink)] sm:text-5xl">
            The little things I still remember.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--rose-muted)]">
            When I look past the arguments, these are the real moments that
            still stay with me — every smile, every hug, and every little memory
            I&apos;m lucky I still have.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 self-start rounded-full border border-[var(--petal-soft)] bg-[var(--white-rose)] py-2 pl-2 pr-4 shadow-sm md:self-auto">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--petal-wash)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gifs/kawaii-love.gif"
              alt="Cute kawaii love animation"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="whitespace-nowrap font-hand text-xl text-[var(--rose-ink)]">
            still my favourite chapters
          </span>
        </div>
      </div>

      {/* Featured Music Video Skit — where they were both the main leads! */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 overflow-hidden rounded-[20px] border border-[var(--petal-soft)] bg-[var(--white-rose)] shadow-[0_24px_55px_-28px_rgba(74,35,45,0.22)]"
      >
        <div className="grid items-center gap-0 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative aspect-video w-full bg-[var(--paper-warm)]">
            {showEmbed ? (
              <iframe
                src={MUSIC_VIDEO.embedUrl}
                title={MUSIC_VIDEO.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setShowEmbed(true)}
                className="group relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-[#f8e6ea] via-[#fdf2f4] to-[#f1d5dc] p-6 text-center transition-opacity"
                aria-label="Play our romantic music video skit"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--white-rose)] text-[var(--petal-deep)] shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-6 w-6 fill-current" />
                </div>
                <p className="font-display text-2xl font-medium text-[var(--rose-ink)]">
                  Tap to watch our skit
                </p>
                <p className="text-xs text-[var(--rose-muted)]">
                  Loads directly from YouTube when you tap play
                </p>
              </button>
            )}
          </div>

          <div className="p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--petal-deep)]">
              <Film className="h-4 w-4" />
              <span>Main leads: Deepika &amp; Yash</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[var(--rose-ink)]">
              {MUSIC_VIDEO.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--rose-muted)]">
              {MUSIC_VIDEO.note}
            </p>
            <a
              href={MUSIC_VIDEO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--petal-deep)] underline decoration-[var(--petal-soft)] underline-offset-4 transition-colors hover:text-[var(--rose-ink)] hover:decoration-[var(--petal)]"
            >
              <span>Open on YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>

      <WhiteRoseDivider className="my-12" />

      {/* Scattered Polaroid scrapbook grid */}
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
        {MEMORIES.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.48,
              delay: 0.06 + (index % 3) * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={
              index === MEMORIES.length - 1
                ? "sm:col-span-2 lg:col-span-3 lg:mt-4"
                : index % 2 === 1
                ? "sm:mt-6"
                : ""
            }
          >
            <MemoryPhoto memory={memory} />
          </motion.div>
        ))}
      </div>

      {/* Tiny affectionate note + cute hug GIF */}
      <div className="mx-auto mt-16 flex max-w-lg flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--petal-soft)] bg-[var(--white-rose)] shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gifs/cute-hug.gif"
            alt="Cute hugging characters"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-hand text-2xl leading-snug text-[var(--rose-ink)]">
          Even the quietest evenings with you felt like something worth keeping
          forever.
        </p>
      </div>
    </section>
  );
}
