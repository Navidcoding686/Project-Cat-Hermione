import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-800 to-teal-900 px-6 py-10 text-white shadow-xl sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border-[36px] border-white/[0.06]"
        />

        <div className="relative grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-200">
              <Mail aria-hidden="true" className="size-4" />
              Newsletter
            </p>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Never miss a chance to help
            </h2>
            <p className="mt-2 text-sm leading-6 text-emerald-50/80 sm:text-base">
              Get news about upcoming community events in your inbox.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              className="h-12 min-w-0 rounded-xl bg-white px-4 text-sm text-stone-900 outline-none focus:ring-2 focus:ring-amber-300 sm:flex-1"
            />
            <button
              type="button"
              className="h-12 shrink-0 rounded-xl bg-amber-300 px-6 text-sm font-semibold text-emerald-950 hover:bg-amber-200"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}