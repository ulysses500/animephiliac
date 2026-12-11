import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Emblem } from "@/components/logo";
import { buttonClass } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="absolute inset-0 grid-field opacity-40" aria-hidden="true" />
      <div className="container-page relative py-20 text-center">
        <Emblem className="mx-auto h-16 w-16 text-platinum" />
        <p className="mt-6 font-mono text-sm uppercase tracking-[0.2em] text-emerald">
          404 · Not found
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl text-balance font-heading text-3xl font-semibold leading-tight sm:text-5xl">
          This route does not exist.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
          The page may have moved, or the link may be out of date. The work is
          still where you left it.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonClass("primary")}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <Link href="/projects" className={buttonClass("secondary")}>
            Explore projects
          </Link>
        </div>
      </div>
    </section>
  );
}
