import type { Research } from "@/types/content";

/**
 * Provisional seed content. These are working notes and drafts, not claims of
 * publication. Update the status only when the publication state is verified.
 */
export const research: Research[] = [
  {
    slug: "threat-modelling-tool-using-agents",
    title: "Threat Modelling for Tool-Using Agents",
    summary:
      "Working notes on the failure modes that appear when an agent can call tools, read data and act on the results.",
    status: "in-preparation",
    date: "2026-02",
    authors: ["Farzana"],
    topics: ["AI security", "Agent systems", "Threat modelling"],
    abstract:
      "Tool access turns a language model into an actor. This note maps the boundaries that matter — identity, permissions, data provenance and human approval — and describes how each can fail in a small agent system.",
    body: [
      "Most agent security advice focuses on the model. In practice, the risky part is the boundary where generated text becomes an action: a tool call, a file write, an API request, a message sent on someone's behalf.",
      "We describe four boundaries — identity, permissions, data provenance and human approval — and record how each one can be bypassed when it is implicit rather than explicit.",
      "The note is deliberately scoped to small systems. It is a working document, intended to make assumptions visible before any code is written.",
    ],
    limitations: [
      "Working notes, not a peer-reviewed paper",
      "No empirical evaluation yet",
    ],
  },
  {
    slug: "human-approval-autonomous-workflows",
    title: "Human Approval in Autonomous Workflows",
    summary:
      "A draft framework for deciding which agent actions should pause for a human, and how that pause should be designed.",
    status: "draft",
    date: "2026-01",
    authors: ["Farzana"],
    topics: ["Human oversight", "Workflow design", "Autonomy"],
    abstract:
      "Approval checkpoints are often added as an afterthought. This draft asks how to choose meaningful checkpoints, what information a reviewer needs, and how to avoid approval fatigue.",
    body: [
      "A checkpoint that nobody reads is not oversight. The design question is not only where to pause, but what the reviewer must see to make a safe decision quickly.",
      "We sketch a simple classification: reversible and low-impact actions may proceed; irreversible, high-impact or externally visible actions should pause; and ambiguous actions should default to review.",
      "The draft ends with open questions about approval fatigue, batching and the audit trail that a checkpoint should leave behind.",
    ],
    limitations: [
      "Early draft with no formal study",
      "Classification is illustrative, not validated",
    ],
  },
];
