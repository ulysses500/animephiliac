import type { Person } from "@/types/content";

/**
 * Only list people who have agreed to a public profile. Add contributors as
 * their roles and contributions are confirmed.
 */
export const team: Person[] = [
  {
    slug: "farzana",
    name: "Farzana",
    role: "Founder & Lead Engineer",
    location: "Pondicherry, India",
    focus: ["AI agents", "Applied security", "Industrial systems"],
    bio: "Farzana founded ANIMEPHILIAC as an emerging engineering collective focused on intelligent agents and secure autonomous systems. The current work is early-stage and research-led, with an emphasis on honest scope, security boundaries and clear evidence.",
    contributions: [
      "Sets the collective's direction across AI agents, security and industrial applications",
      "Leads current research into agent permissions and injection-resistant retrieval",
      "Maintains the engineering baseline used across the collective's projects",
    ],
    links: [],
  },
];
