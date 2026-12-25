import { CalendarDays, HeartHandshake, Sparkles, UsersRound } from "lucide-react";

export default function Banner() {
  return (
    <section
      aria-labelledby="banner-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-amber-50/70 px-4 py-12 sm:py-16 lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 size-72 rounded-full bg-emerald-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 size-96 rounded-full bg-amber-200/30 blur-3xl"
      />

      <div className="container relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-emerald-900 shadow-sm">
            <Sparkles aria-hidden="true" className="size-4 text-emerald-600" />
            Better moments, together
          </div>
          <h1
            id="banner-heading"
            className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-stone-950 sm:text-5xl lg:text-6xl"
          >
            Make time for the moments that{" "}
            <span className="text-emerald-700">bring us closer.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-stone-600 sm:text-lg sm:leading-8 lg:mx-0">
            Good company makes every day better. Find new ways to connect,
            share an experience, and make memories with your people.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-[1.15] w-full max-w-xl items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 shadow-2xl shadow-emerald-950/15 sm:aspect-[1.3]"
        >
          <div className="absolute -right-12 -top-16 size-64 rounded-full border-[28px] border-white/[0.08]" />
          <div className="absolute -bottom-28 -left-16 size-72 rounded-full border-[36px] border-white/[0.08]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.12),transparent_55%)]" />

          <div className="relative flex size-52 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] shadow-inner shadow-white/10 sm:size-60">
            <div className="flex size-32 -rotate-6 items-center justify-center rounded-[2rem] bg-white text-emerald-800 shadow-xl shadow-emerald-950/20 sm:size-36">
              <UsersRound className="size-16 sm:size-[4.5rem]" strokeWidth={1.6} />
            </div>
          </div>

          <div className="absolute left-[8%] top-[15%] flex size-14 rotate-6 items-center justify-center rounded-2xl border border-white/30 bg-white/95 text-emerald-800 shadow-lg sm:size-16">
            <CalendarDays className="size-7 sm:size-8" />
          </div>
          <div className="absolute bottom-[14%] right-[8%] flex size-14 -rotate-6 items-center justify-center rounded-2xl border border-white/30 bg-amber-100 text-emerald-800 shadow-lg sm:size-16">
            <HeartHandshake className="size-7 sm:size-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
