const particles = [
  { top: 4, left: 12, dx: 28, dy: -34, duration: 24, delay: -1, opacity: 0.32 },
  { top: 10, left: 78, dx: -36, dy: 18, duration: 28, delay: -9, opacity: 0.28 },
  { top: 22, left: 4, dx: 40, dy: 14, duration: 22, delay: -5, opacity: 0.3 },
  { top: 34, left: 92, dx: -22, dy: -28, duration: 26, delay: -14, opacity: 0.34 },
  { top: 48, left: 16, dx: 18, dy: 32, duration: 30, delay: -7, opacity: 0.26 },
  { top: 56, left: 72, dx: -38, dy: -14, duration: 23, delay: -18, opacity: 0.31 },
  { top: 68, left: 38, dx: 30, dy: -24, duration: 27, delay: -11, opacity: 0.29 },
  { top: 14, left: 44, dx: -16, dy: 38, duration: 25, delay: -3, opacity: 0.33 },
  { top: 42, left: 62, dx: 22, dy: -40, duration: 21, delay: -16, opacity: 0.27 },
  { top: 62, left: 8, dx: -28, dy: 26, duration: 29, delay: -20, opacity: 0.3 },
  { top: 6, left: 54, dx: 14, dy: 28, duration: 32, delay: -6, opacity: 0.25 },
  { top: 78, left: 82, dx: -32, dy: -18, duration: 24, delay: -13, opacity: 0.32 },
  { top: 28, left: 28, dx: -20, dy: -30, duration: 26, delay: -22, opacity: 0.26 },
  { top: 46, left: 86, dx: 34, dy: 12, duration: 22, delay: -4, opacity: 0.29 },
  { top: 86, left: 22, dx: 24, dy: -20, duration: 27, delay: -12, opacity: 0.28 },
  { top: 18, left: 92, dx: -14, dy: 22, duration: 31, delay: -17, opacity: 0.31 },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-6">
      <div className="flex flex-col items-center gap-12">
        {/* Orb */}
        <div
          className="relative flex size-80 items-center justify-center"
          aria-hidden
        >
          <div className="absolute inset-0 z-0 animate-[pulse_4s_ease-in-out_infinite] rounded-full bg-sky-400/20 blur-3xl" />
          <div className="absolute z-0 size-28 animate-[pulse_4s_ease-in-out_infinite] rounded-full bg-sky-300/30 blur-2xl" />
          <div className="absolute z-0 size-20 rounded-full bg-gradient-to-br from-sky-100 via-white to-sky-300 shadow-[0_0_60px_20px_rgba(186,230,253,0.45),0_0_120px_40px_rgba(56,189,248,0.2)]" />
          <div className="relative z-0 size-10 rounded-full bg-gradient-to-br from-white to-sky-100 shadow-[0_0_20px_8px_rgba(255,255,255,0.6)]" />

          <div className="pointer-events-none absolute -inset-24 z-10">
            {particles.map((p, i) => (
              <span
                key={i}
                className="absolute size-1 animate-particle-drift rounded-full bg-sky-100/60 shadow-[0_0_6px_2px_rgba(186,230,253,0.35)]"
                style={{
                  top: `${p.top}%`,
                  left: `${p.left}%`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  ["--p-x" as string]: `${p.dx}px`,
                  ["--p-y" as string]: `${p.dy}px`,
                  ["--p-opacity" as string]: String(p.opacity),
                }}
              />
            ))}
          </div>
        </div>

        {/* Status */}
        <p className="font-mono text-xs tracking-[0.4em] text-zinc-500 uppercase">
          THE BALL IS OBSERVING
        </p>

        {/* Consult form */}
        <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Present your artifact..."
            className="min-w-0 flex-1 rounded-sm border border-zinc-800 bg-zinc-950/80 px-4 py-3 font-mono text-sm text-zinc-200 placeholder:text-zinc-600 outline-none transition-colors focus:border-sky-800 focus:ring-1 focus:ring-sky-700/50"
          />
          <button
            type="submit"
            className="rounded-sm border border-zinc-700 bg-transparent px-6 py-3 font-mono text-xs tracking-[0.25em] text-zinc-300 uppercase transition-colors hover:border-sky-700 hover:text-sky-200 focus:outline-none focus:ring-1 focus:ring-sky-700/50"
          >
            CONSULT
          </button>
        </form>
      </div>
    </div>
  );
}
