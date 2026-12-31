"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import type { MemoryPlaceholder } from "@/lib/story";

const aspectClasses = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function MemoryPhoto({ memory }: { memory: MemoryPlaceholder }) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(memory.hasPhoto) && !hasError;

  return (
    <figure
      className="polaroid-frame relative mx-auto w-full max-w-sm rounded-[3px] p-3 pb-5 transition-transform duration-300 ease-out hover:z-20 hover:rotate-0 hover:scale-[1.02]"
      style={{ transform: `rotate(${memory.rotation}deg)` }}
    >
      {/* Masking tape decoration */}
      <span
        aria-hidden="true"
        className={`tape-strip pointer-events-none absolute z-10 h-5 w-16 rounded-[1px] ${
          memory.tapePosition === "top"
            ? "-top-2.5 left-1/2 -translate-x-1/2 -rotate-1"
            : memory.tapePosition === "left"
            ? "-top-2 left-5 -rotate-12"
            : "-top-2 right-5 rotate-12"
        }`}
      />

      {/* Optional handwritten sticker */}
      {memory.sticker && (
        <span className="absolute -bottom-2.5 right-4 z-10 -rotate-3 rounded-full border border-[var(--petal-soft)] bg-[var(--petal-wash)] px-3 py-0.5 font-hand text-base text-[var(--rose-ink)] shadow-sm">
          {memory.sticker}
        </span>
      )}

      {/* Photo or graceful replaceable placeholder */}
      <div
        className={`relative w-full overflow-hidden rounded-[2px] bg-[var(--paper-warm)] ${aspectClasses[memory.aspect]}`}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/images/memories/${memory.filename}`}
            alt={memory.caption}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 border border-dashed border-[var(--petal-soft)] bg-gradient-to-br from-[#fdf4f5] via-[#fae9ed] to-[#f6dfe5] p-5 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--white-rose)] text-[var(--petal)] shadow-sm">
              <ImagePlus className="h-5 w-5" />
            </div>
            <p className="font-display text-lg italic text-[var(--rose-ink)]">
              Photo waiting to be added
            </p>
            <code className="rounded-full bg-[var(--white-rose)]/85 px-2.5 py-1 text-[11px] font-medium text-[var(--rose-muted)] ring-1 ring-[var(--petal-soft)]/70">
              public/images/memories/{memory.filename}
            </code>
          </div>
        )}
      </div>

      {/* Handwritten caption */}
      <figcaption className="mt-3.5 px-1 text-center">
        <p className="font-hand text-2xl leading-tight text-[var(--rose-ink)]">
          {memory.caption}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--rose-muted)]">
          {memory.sublabel}
        </p>
      </figcaption>
    </figure>
  );
}
