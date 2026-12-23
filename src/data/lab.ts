export type LabEntry = {
  title: string;
  category: string;
  state: "Experiment" | "In progress" | "Prototype";
  note: string;
  plain: string;
  /** Slug of the finished project this grew into or out of. */
  project?: string;
};

export const lab: LabEntry[] = [
  {
    title: "Auto-Apply agents",
    category: "Browser automation",
    state: "In progress",
    note: "Playwright plus Ollama for contextual form filling, navigation, and recovery on dynamic career pages.",
    plain:
      "A helper that fills in job application forms and recovers when a website does something unexpected.",
    project: "campuspe",
  },
  {
    title: "Resume intelligence",
    category: "AI",
    state: "Experiment",
    note: "Prompt structures for turning unstructured career notes into structured, reviewable resume sections.",
    plain: "Turning rough notes about your career into a tidy resume you can check and edit.",
    project: "ai-resume-generator",
  },
  {
    title: "Local LLM routing",
    category: "AI infrastructure",
    state: "Experiment",
    note: "When a task should stay on Ollama versus call OpenAI or Claude, judged on latency, cost, and quality.",
    plain:
      "Deciding when a small AI on your own computer is enough, and when to call a bigger one.",
    project: "llm-inference-service",
  },
  {
    title: "Ambient interface studies",
    category: "Creative coding",
    state: "Prototype",
    note: "Motion, depth, and glass studies that became the groundwork for this site.",
    plain: "Playing with light, depth, and movement. This website came out of it.",
  },
  {
    title: "Deployment ergonomics",
    category: "Cloud & DevOps",
    state: "In progress",
    note: "GitHub Actions pipelines tuned for small teams shipping to AWS and Azure.",
    plain: "Making it painless for small teams to put new versions of their software online.",
  },
  {
    title: "Layout system sketches",
    category: "Frontend",
    state: "Prototype",
    note: "Asymmetric grid systems that keep hierarchy intact from 320px to ultrawide.",
    plain:
      "Page layouts that stay easy to read on any screen, from a small phone to a huge monitor.",
  },
];
