import Link from "next/link";
import { cn } from "@/lib/utils";

export function Emblem({
  className,
  mono = false,
}: {
  className?: string;
  mono?: boolean;
}) {
  const core = mono ? "currentColor" : "#20C997";
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4 L55 17 L55 39 L44 45 L32 60 L20 45 L9 39 L9 17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 17 L24 26" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M55 17 L40 26" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <path d="M32 4 L32 22" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path
        d="M32 22 L41 32 L32 42 L23 32 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="29.5" y="29.5" width="5" height="5" fill={core} />
      <circle cx="32" cy="4" r="2" fill={core} />
      <circle cx="9" cy="39" r="1.6" fill={core} />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="ANIMEPHILIAC — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Emblem className="h-8 w-8 text-platinum transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-platinum">
        ANIMEPHILIAC
      </span>
    </Link>
  );
}
