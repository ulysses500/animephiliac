import { media } from "@/content/media";
import type { Project } from "@/types/content";

/**
 * Provisional seed content.
 *
 * Every entry is deliberately written at the maturity level it claims and
 * includes limitations. Replace or extend these records only with verified
 * project evidence, agreed contributor credit and publication permission.
 */
export const projects: Project[] = [
  {
    slug: "agent-permission-boundary",
    title: "Agent Permission Boundary",
    summary:
      "A research model for limiting what tool-using AI agents can reach, with explicit human approval points.",
    category: "ai-agents",
    status: "research",
    featured: true,
    date: "2026-02",
    image: media.aegisCore,
    contributors: [
      {
        name: "Farzana",
        role: "Research lead",
        contribution:
          "Defined the role-to-tool permission model, the approval checkpoints and the evaluation approach.",
        profileSlug: "farzana",
      },
    ],
    technologies: ["TypeScript", "Node.js", "LLM tool APIs"],
    problem:
      "Tool-using agents can act beyond their intended scope when permissions are broad, implicit, or inherited from a shared context.",
    approach:
      "We map each agent role to a least-privilege tool policy, insert human approval checkpoints before irreversible actions, and test failure paths in isolated environments.",
    built: [
      "A role-to-tool permission matrix",
      "A human-approval checkpoint pattern",
      "A synthetic evaluation harness for prompt-injection and tool-abuse cases",
    ],
    notBuilt: [
      "No production deployment or customer integration",
      "No live-system or real-data testing",
    ],
    results:
      "Early-stage design exploration. No published benchmark results yet; findings are provisional.",
    limitations: [
      "Conceptual and prototype-stage work only",
      "Evaluated with synthetic data only",
      "The threat model is still being expanded",
    ],
    security: [
      "Agents run in isolated environments",
      "No live attack surfaces, customer systems or private data",
      "Simulations are explicitly labelled as such",
    ],
  },
  {
    slug: "injection-resilient-retrieval",
    title: "Injection-Resilient Retrieval",
    summary:
      "Research into keeping retrieval-augmented generation useful when documents try to instruct the model.",
    category: "cybersecurity",
    status: "research",
    featured: true,
    date: "2026-01",
    image: media.dataCentre,
    contributors: [
      {
        name: "Farzana",
        role: "Research lead",
        contribution:
          "Designed the retrieval threat model and the separation between content and instructions.",
        profileSlug: "farzana",
      },
    ],
    technologies: ["TypeScript", "Vector search", "Prompt-injection testing"],
    problem:
      "Retrieved documents are untrusted input. If a document reads like an instruction, a naive pipeline can let it redirect the agent's behaviour.",
    approach:
      "We treat retrieved text as data, isolate it from system instructions, and test how far injected directives propagate through a small synthetic pipeline.",
    built: [
      "A synthetic corpus containing benign and adversarial documents",
      "A pipeline that keeps retrieved content separate from instructions",
      "A set of injection test cases and expected outcomes",
    ],
    notBuilt: [
      "No claim of complete injection resistance",
      "No evaluation against a production knowledge base",
    ],
    results:
      "Exploratory testing only. The work describes failure modes and mitigations; it does not claim a guarantee.",
    limitations: [
      "Small, synthetic test corpus",
      "Attack patterns are not exhaustive",
      "Results are not yet reproducible outside the lab setup",
    ],
    security: [
      "All adversarial documents are synthetic",
      "No real personal or confidential data is used",
    ],
  },
  {
    slug: "industrial-telemetry-anomalies",
    title: "Industrial Telemetry Anomalies",
    summary:
      "A planned research direction for anomaly detection in industrial sensor telemetry, with human review built in.",
    category: "industrial-ai",
    status: "planned",
    featured: true,
    date: "2026-03",
    image: media.industrialRobot,
    contributors: [
      {
        name: "Farzana",
        role: "Initiative lead",
        contribution:
          "Scoped the problem, the intended users and the constraints for a future prototype.",
        profileSlug: "farzana",
      },
    ],
    technologies: ["Python", "Sensor simulation", "Anomaly detection"],
    problem:
      "Industrial operators need early signals from noisy telemetry, but false alarms erode trust and can hide real events.",
    approach:
      "Start with simulated sensor streams, establish a baseline, and evaluate detection approaches against known injected anomalies before considering real equipment.",
    built: [
      "A problem definition and intended-user brief",
      "Constraints for a simulation-first prototype",
      "An outline of a human-review workflow",
    ],
    notBuilt: [
      "No model has been trained yet",
      "No access to real industrial equipment or data",
    ],
    results: "Planned. This is a stated direction, not a completed capability.",
    limitations: [
      "Not started",
      "No measured results",
      "Depends on suitable simulated or permitted data",
    ],
    security: [
      "Any prototype will use synthetic or clearly permitted data",
      "No live industrial systems will be touched",
    ],
  },
  {
    slug: "secure-deployment-baseline",
    title: "Secure Deployment Baseline",
    summary:
      "An internal engineering baseline for shipping small Next.js projects with sensible security defaults.",
    category: "engineering",
    status: "in-progress",
    featured: false,
    date: "2026-02",
    image: media.engineeringTeam,
    contributors: [
      {
        name: "Farzana",
        role: "Maintainer",
        contribution:
          "Maintains the baseline, reviews dependencies and documents the deployment checklist.",
        profileSlug: "farzana",
      },
    ],
    technologies: ["Next.js", "TypeScript", "GitHub Actions"],
    problem:
      "Small projects often ship without basic hardening because the defaults are scattered across many tools.",
    approach:
      "Collect a small, repeatable baseline: pinned versions, secure headers, validated form endpoints, minimal analytics and a documented release checklist.",
    built: [
      "A release checklist for small web projects",
      "Secure response-header defaults",
      "A dependency review step in the workflow",
    ],
    notBuilt: [
      "Not a certified security standard",
      "Not a substitute for a professional security review",
    ],
    results: "Internal baseline in active use across the collective's own projects.",
    limitations: [
      "Covers small static and marketing sites only",
      "Requires review as framework defaults change",
    ],
    security: [
      "Secrets are kept in deployment environment variables",
      "Least privilege is applied to hosting and repository access",
    ],
  },
];
