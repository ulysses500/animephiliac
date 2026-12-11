export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://animephiliac.com";

export const siteName = "ANIMEPHILIAC";

export const siteDescription =
  "ANIMEPHILIAC is an emerging engineering collective exploring and building intelligent AI agents and secure autonomous systems for real-world industrial challenges.";

export const siteTagline = "Intelligence engineered. Security built in.";

export const mainNav = [
  { label: "Capabilities", href: "/capabilities" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Team", href: "/team" },
  { label: "About", href: "/about" },
] as const;

export const footerNav = {
  explore: [
    { label: "Capabilities", href: "/capabilities" },
    { label: "Projects", href: "/projects" },
    { label: "Research", href: "/research" },
  ],
  collective: [
    { label: "Team", href: "/team" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [{ label: "Privacy", href: "/privacy" }],
} as const;
