import { ArrowRight, Mail, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200/80 bg-stone-50 px-4 py-10 sm:py-14">
      <div className="container mx-auto max-w-7xl">
        <Card className="relative gap-0 overflow-hidden rounded-[2rem] border-0 bg-gradient-to-br from-white via-white to-emerald-50/80 py-0 shadow-xl shadow-stone-900/[0.04] ring-stone-200/80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border-[36px] border-emerald-900/[0.04]"
          />
          <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.9fr)] lg:items-center">
            <CardHeader className="gap-3 p-0">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                <Mail aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-800">
                  Stay in the loop
                </p>
                <CardTitle className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                  Good plans start together.
                </CardTitle>
                <CardDescription className="mt-2 max-w-lg text-sm leading-6 text-stone-600 sm:text-base">
                  Leave your email and keep an eye out for moments worth
                  sharing.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <Card className="flex-row items-center gap-1 rounded-2xl bg-white p-2 py-2 shadow-sm ring-stone-200/80">
                <label className="sr-only" htmlFor="footer-email">
                  Email address
                </label>
                <Input
                  autoComplete="email"
                  className="h-11 border-0 bg-transparent px-3 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-0"
                  id="footer-email"
                  inputMode="email"
                  placeholder="Your email address"
                  type="text"
                />
                <Button
                  className="h-11 shrink-0 gap-2 rounded-xl bg-emerald-800 px-5 text-white shadow-sm transition hover:bg-emerald-700"
                  type="button"
                >
                  I&apos;m in
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
              </Card>
            </CardContent>
          </div>
        </Card>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-stone-200 pt-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <UsersRound aria-hidden="true" className="size-4" />
            </span>
            <span className="font-semibold tracking-tight text-stone-900">
              TogetherWe
            </span>
          </div>
          <p className="text-center text-sm text-stone-500">
            Bring people together, one moment at a time.
          </p>
        </div>
      </div>
    </footer>
  );
}
