import { UsersRound } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 px-4 py-10 text-white sm:py-14">
      <div className="container mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-800 to-teal-900 px-6 py-8 shadow-xl shadow-stone-950/10 sm:px-10 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border-[36px] border-white/[0.06]"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-200">
                Stay in the loop
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Good plans start together.
              </h2>
              <p className="mt-2 text-sm leading-6 text-emerald-50/80 sm:text-base">
                Leave your email and keep an eye out for moments worth sharing.
              </p>
            </div>

            <div className="flex w-full max-w-lg flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur sm:flex-row">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                autoComplete="email"
                className="h-12 min-w-0 flex-1 rounded-xl border border-transparent bg-white px-4 text-sm text-stone-900 outline-none placeholder:text-stone-400 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-200"
                id="footer-email"
                inputMode="email"
                placeholder="Your email address"
                type="text"
              />
              <button
                className="h-12 shrink-0 rounded-xl bg-amber-300 px-6 text-sm font-semibold text-emerald-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                type="button"
              >
                I&apos;m in
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-xl bg-white/10 text-emerald-200">
              <UsersRound aria-hidden="true" className="size-4" />
            </span>
            <span className="font-semibold tracking-tight">TogetherWe</span>
          </div>
          <p className="text-center text-sm text-stone-400">
            Bring people together, one moment at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}
