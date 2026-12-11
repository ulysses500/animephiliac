import { media, type MediaImage } from "@/content/media";

export type Capability = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  image: MediaImage;
  items: string[];
  detail: string[];
  boundaries: string[];
};

export const capabilities: Capability[] = [
  {
    slug: "ai-agents",
    name: "AI Agents",
    kicker: "Build",
    summary:
      "Tool-using systems, multi-agent workflows and retrieval pipelines — built to be inspected, not just demonstrated.",
    image: media.aegisCore,
    items: [
      "AI agents and tool-using systems",
      "Multi-agent workflows",
      "Retrieval-augmented generation",
      "Workflow automation",
      "Industrial software prototypes",
    ],
    detail: [
      "An agent is a small system with a role, a set of tools and a boundary. We start by writing those down before any model is connected.",
      "Current work is research-led: we build prototypes in isolated environments, describe what they can and cannot do, and avoid presenting a demo as a product.",
    ],
    boundaries: [
      "Prototypes are labelled as prototypes.",
      "No production or customer systems are used without explicit permission.",
      "Agent roles, tools and approval points are documented.",
    ],
  },
  {
    slug: "ai-security",
    name: "AI Security",
    kicker: "Secure",
    summary:
      "Threat modelling and defensive testing for systems where generated text can become a real action.",
    image: media.dataCentre,
    items: [
      "AI application and agent threat modelling",
      "Secure tool and API permissions",
      "Prompt-injection resilience testing",
      "Data protection and secrets handling",
      "Logging, monitoring and human approval",
      "Defensive cybersecurity experiments",
    ],
    detail: [
      "The interesting risk is rarely the model in isolation. It is the point where model output is trusted enough to call a tool, read a file or send a message.",
      "We test that boundary with synthetic data, record failure modes, and prefer explicit permissions and human checkpoints over hidden assumptions.",
    ],
    boundaries: [
      "No real customer systems or live attack surfaces.",
      "No published exploit instructions that enable harm.",
      "Simulations are clearly labelled.",
    ],
  },
  {
    slug: "industrial-ai",
    name: "Industrial AI",
    kicker: "Apply",
    summary:
      "Early research into monitoring, anomaly detection and decision support for real-world industrial problems.",
    image: media.roboticLine,
    items: [
      "Industrial monitoring and decision support",
      "Anomaly detection prototypes",
      "Predictive maintenance research",
      "Security operations assistance",
      "Simulation and digital experimentation",
    ],
    detail: [
      "Industrial problems are constrained by noisy data, operational risk and the cost of false alarms. We begin with simulation and clearly scoped questions.",
      "This is a stated direction rather than a completed offer. Any prototype will use synthetic or explicitly permitted data and keep a human in the loop.",
    ],
    boundaries: [
      "No live industrial equipment is touched.",
      "Data is synthetic or used with documented permission.",
      "Results include test conditions and known limits.",
    ],
  },
];

export function getCapability(slug: string) {
  return capabilities.find((capability) => capability.slug === slug);
}
