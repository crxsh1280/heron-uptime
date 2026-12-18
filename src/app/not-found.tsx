import Link from "next/link";
import { HeronMark } from "@/components/heron/heron-mark";
import { NotFoundCard } from "@/components/heron/not-found-card";

export default function NotFound() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-mist text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-mist"
      >
        Skip to content
      </a>

      <header className="mx-auto flex w-full max-w-6xl items-center px-6 py-5">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 rounded-lg text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          <HeronMark className="size-7" />
          <span className="font-display text-[1.65rem] leading-none font-semibold tracking-[-0.03em]">
            Heron
          </span>
        </Link>
      </header>

      <main
        id="main"
        className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-8 pb-16 sm:pt-12"
      >
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-medium text-muted-foreground">
            <span
              className="size-1.5 rounded-full bg-clementine"
              aria-hidden="true"
            />
            Error 404
          </p>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.25rem,9vw,4.5rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">
            Nothing to watch here.
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink/75">
            The address you opened is not part of Heron. It may have moved, or
            the link has a typo. Everything else is still being watched.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/" className="btn btn-primary">
              Back to home
            </Link>
            <Link href="/#status" className="btn btn-secondary">
              Try the live demo
            </Link>
          </div>
        </div>

        <NotFoundCard />
      </main>

      <footer className="border-t border-ink/8">
        <div className="mx-auto flex w-full max-w-6xl justify-end px-6 py-6 text-xs text-muted-foreground">
          <p>Made by crxsh</p>
        </div>
      </footer>
    </div>
  );
}
