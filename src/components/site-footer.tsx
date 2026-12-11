import Link from "next/link";
import { Emblem } from "@/components/logo";
import { footerNav, siteTagline } from "@/lib/metadata";

export function SiteFooter() {
  // Static to keep prerendering deterministic; update when the year changes.
  const year = 2026;

  return (
    <footer className="border-t border-steel/60 bg-deepslate/40">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Emblem className="h-7 w-7 text-platinum" />
            <span className="font-heading text-sm font-semibold uppercase tracking-[0.22em]">
              ANIMEPHILIAC
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {siteTagline} An emerging engineering collective working on
            intelligent AI agents and secure autonomous systems.
          </p>
        </div>

        <FooterColumn title="Explore" links={footerNav.explore} />
        <FooterColumn title="Collective" links={footerNav.collective} />
        <FooterColumn title="Legal" links={footerNav.legal} />
      </div>

      <div className="border-t border-steel/60">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} ANIMEPHILIAC. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Founded in Pondicherry · Built carefully
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h2 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-emerald">
        {title}
      </h2>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-platinum"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
