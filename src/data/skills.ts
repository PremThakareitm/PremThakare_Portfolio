export type SkillCluster = { label: string; plain: string; items: string[] };

export const skills: SkillCluster[] = [
  {
    label: "Programming",
    plain: "The languages I write in.",
    items: ["Python", "C++", "JavaScript"],
  },
  {
    label: "Frontend",
    plain: "What you see and click.",
    items: ["HTML", "CSS", "React.js", "Tailwind CSS", "Flutter"],
  },
  {
    label: "Backend & APIs",
    plain: "What happens behind the screen.",
    items: ["Node.js", "Express.js", "PHP", "RESTful APIs", "Webhooks"],
  },
  {
    label: "AI & Automation",
    plain: "Software that reads, writes, and clicks for you.",
    items: ["OpenAI API", "Claude API", "Ollama", "LLMs", "Playwright", "Browser Automation"],
  },
  {
    label: "Machine Learning",
    plain: "Computers that learn from examples.",
    items: [
      "scikit-learn",
      "TensorFlow",
      "XGBoost",
      "YOLOv8",
      "SHAP",
      "MLflow",
      "DVC",
      "FastAPI",
      "Docker",
      "Streamlit",
    ],
  },
  {
    label: "Cloud & DevOps",
    plain: "Keeping things online and up to date.",
    items: ["AWS", "Microsoft Azure", "GitHub", "GitHub Actions", "Bunny.net", "Web Hosting"],
  },
  {
    label: "Databases",
    plain: "Where information is kept.",
    items: ["MongoDB", "SQL", "Firebase"],
  },
  {
    label: "Testing & QA",
    plain: "Catching mistakes before you do.",
    items: ["Selenium", "Cypress", "Jenkins", "JMeter", "STQA"],
  },
  {
    label: "Tools & Product",
    plain: "Designing it and helping people find it.",
    items: ["Figma", "SEO"],
  },
];
