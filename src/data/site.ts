export const site = {
  name: "Prem Thakare",
  brand: "Prem Thakare",
  brandCaps: "Prem Thakare",
  roles: ["Full-stack developer", "AI automation", "cloud"],
  resume: "/resume/Prem-Thakare.pdf",
  githubUser: "PremThakareitm",
  hero: {
    eyebrow: "Hi, I'm Prem Thakare",
    heading: ["I build software that", "does the busywork."],
    simple:
      "I make websites and AI tools that take over slow, repetitive jobs, like filling in forms, sorting messages, and checking for faults.",
    technical:
      "Full-stack developer working across AI automation, LLM integration, machine learning, REST APIs, and cloud delivery on AWS and Azure.",
    hint: "This site is written two ways. Pick Simple or Technical at the bottom of the screen, any time.",
    primaryCta: { label: "See how I work" },
    secondaryCta: { label: "Go to projects", to: "/work" as const },
    availability: "Open to internships, freelance, and collaborations",
  },
  work: {
    heading: "Things I've built.",
    simple:
      "Each one began with a problem. Open any card to see what it was, how I solved it, and what happened.",
    technical:
      "Products, machine learning systems, and client sites. Each page covers the problem, architecture, implementation, and results.",
  },
  about: {
    simple:
      "I'm a final-year computer science student, and I already build software that people use.",
    technical:
      "Full-stack developer with hands-on experience in AI automation, browser automation, LLM integration, and cloud-connected products.",
    bodySimple:
      "I'm a developer intern at CampusPe, where I build AI tools that help students apply for jobs. I've also made websites for businesses in travel, spices, and farm exports, and my recent study projects teach computers to spot patterns.",
    bodyTechnical:
      "I work in React.js, Node.js, Express.js, and MongoDB, automate browsers with Playwright and Ollama, and deploy to AWS and Azure through GitHub Actions. I'm finishing a B.Tech in CSE at ITM Skills University with a 9.3 CGPA.",
  },
  lab: {
    heading: "What I'm trying next.",
    simple: "Unfinished ideas I'm still playing with. Some will turn into projects.",
    technical:
      "Ongoing experiments in browser automation, local LLMs, deployment, and interface motion.",
  },
  /** Where each page hands the visitor on, so the site reads as one story. */
  next: [
    {
      from: "/work",
      to: "/about" as const,
      label: "You've seen the work",
      title: "Meet the person",
    },
    {
      from: "/about",
      to: "/lab" as const,
      label: "That's the story so far",
      title: "See what's next",
    },
    {
      from: "/lab",
      to: "/contact" as const,
      label: "Now it's your turn",
      title: "Tell me your idea",
    },
  ],
  contact: {
    heading: "Have something worth building?",
    support: "Tell me what's slow, broken, or missing. You don't need the technical words.",
    email: "premthakare96680@gmail.com",
    phone: "+91 91566 21088",
    linkedin: "https://linkedin.com/in/premthakare/",
    linkedinLabel: "linkedin.com/in/premthakare/",
    github: "https://github.com/PremThakareitm",
    githubLabel: "github.com/PremThakareitm",
    location: "India, working remotely",
  },
  seo: {
    title: "Prem Thakare — Full-Stack Developer | AI Automation",
    description:
      "Prem Thakare builds websites and AI tools that take over repetitive work. See his projects, experience, and resume.",
  },
  url: "https://prem-thakare-portfolio.vercel.app",
  nav: [
    { label: "Home", to: "/" as const },
    { label: "Work", to: "/work" as const },
    { label: "About", to: "/about" as const },
    { label: "Lab", to: "/lab" as const },
    { label: "Contact", to: "/contact" as const },
  ],
};

export type Site = typeof site;
