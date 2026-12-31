"use client";

export function WhiteRoseSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stem & delicate sage leaves */}
      <path
        d="M90 168C90 140 87 116 90 88"
        stroke="#677d6d"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M89 138C72 132 58 122 50 108C66 109 80 118 89 132"
        fill="#d9e2da"
        stroke="#677d6d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M91 124C108 118 123 108 131 94C114 96 100 105 91 119"
        fill="#d9e2da"
        stroke="#677d6d"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Outer white rose petals */}
      <path
        d="M90 22C108 22 126 35 129 54C132 72 119 91 90 95C61 91 48 72 51 54C54 35 72 22 90 22Z"
        fill="#fffcfb"
        stroke="#cfaab3"
        strokeWidth="1.25"
      />
      <path
        d="M54 57C44 63 42 78 52 87C61 96 78 96 89 91"
        fill="#fdf7f6"
        stroke="#cfaab3"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M126 57C136 63 138 78 128 87C119 96 102 96 91 91"
        fill="#fdf7f6"
        stroke="#cfaab3"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Inner layered petals */}
      <path
        d="M66 56C66 41 78 33 90 33C102 33 114 41 114 56C114 70 103 80 90 80C77 80 66 70 66 56Z"
        fill="#fffdfb"
        stroke="#c99ca8"
        strokeWidth="1.15"
      />
      <path
        d="M75 56C75 47 82 41 90 41C98 41 105 47 105 56C105 64 98 70 90 70C82 70 75 64 75 56Z"
        fill="#faeef0"
        stroke="#c99ca8"
        strokeWidth="1.05"
      />
      <path
        d="M84 55C84 50 88 47 92 48C96 49 98 54 96 58C94 62 88 63 85 59"
        stroke="#b98693"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Soft center glow */}
      <circle cx="90" cy="55" r="3" fill="#f3d2d9" />
    </svg>
  );
}

export function FloatingWhitePetals({ count = 10 }: { count?: number }) {
  const petals = Array.from({ length: count }, (_, i) => {
    const left = (i * 11.7 + 5) % 94;
    const duration = 14 + (i % 5) * 3.4;
    const delay = (i * 1.9) % 12;
    const size = 10 + (i % 4) * 5;
    return { id: i, left, duration, delay, size };
  });

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-float absolute top-0 block rounded-tl-full rounded-br-full border border-[#e9c8d0]/70 bg-[#fffcfb]/80 shadow-[0_2px_8px_rgba(212,114,135,0.12)]"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function WhiteRoseDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[var(--petal-soft)]" />
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none">
        <path
          d="M14 4C18 4 22 7.5 22 12C22 16.5 18 20.5 14 21C10 20.5 6 16.5 6 12C6 7.5 10 4 14 4Z"
          fill="#fffcfb"
          stroke="#c99ca8"
          strokeWidth="1.2"
        />
        <path
          d="M10.5 12C10.5 9.5 12 8 14 8C16 8 17.5 9.5 17.5 12C17.5 14 16 15.5 14 15.5C12 15.5 10.5 14 10.5 12Z"
          fill="#faeef0"
          stroke="#c99ca8"
          strokeWidth="1"
        />
        <path d="M14 21V25" stroke="#677d6d" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[var(--petal-soft)]" />
    </div>
  );
}
