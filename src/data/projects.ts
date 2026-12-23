import { media } from "@/config/media";

export type ProjectStat = { value: string; label: string };

export type FlowStep = { title: string; note: string };

export type ProjectType = "ai" | "fullstack" | "freelance";

export const projectTypes: { value: ProjectType; label: string }[] = [
  { value: "ai", label: "AI & ML" },
  { value: "fullstack", label: "Full-stack" },
  { value: "freelance", label: "Freelance" },
];

export type Project = {
  slug: string;
  title: string;
  types: ProjectType[];
  category: string;
  role: string;
  year?: string;
  featured?: boolean;
  technologies: string[];
  description: string;
  overview: string;
  problem: string;
  implementation: string[];
  features: string[];
  architecture: string;
  flow: FlowStep[];
  outcome: string;
  status?: string;
  stats?: ProjectStat[];
  links?: { label: string; href: string }[];
  media: { kind: "video" | "image" | "gradient" | "art"; src?: string; tone?: string };
};

export const projects: Project[] = [
  {
    slug: "campuspe",
    title: "CampusPe",
    types: ["ai", "fullstack"],
    category: "AI-Powered Placement Platform",
    role: "Full-Stack Developer Intern",
    year: "2025",
    featured: true,
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS",
      "Azure",
      "Playwright",
      "Ollama",
      "OpenAI API",
      "Claude API",
    ],
    description:
      "AI-driven placement management platform connecting students, colleges, and recruiters.",
    overview:
      "CampusPe is the placement platform at Edufu Technologies. It brings students, colleges, and recruiters into one workspace, with AI assisting the parts of the process that are usually manual and slow — resumes, applications, and role-aware workflows.",
    problem:
      "Placement work is scattered across spreadsheets, inboxes, and messaging apps. Students rewrite resumes for every opening while colleges and recruiters lack a shared view of the pipeline.",
    implementation: [
      "Engineered AI-driven job-application automation with Playwright, Node.js, and LLM-based processing.",
      "Built Auto-Apply workflows with Playwright and Ollama for dynamic pages, forms, and navigation.",
      "Contributed across frontend, backend, and database on a platform serving 800+ VTU-enrolled students.",
      "Shipped AI resume generation with OpenAI and Claude APIs inside role-based product flows.",
      "Managed production deployments on AWS and Microsoft Azure with GitHub Actions CI/CD.",
      "Reviewed UI/UX, suggested usability improvements, and implemented with designers and developers.",
    ],
    features: [
      "AI Auto-Apply",
      "AI Resume generation",
      "Role-based workflows",
      "Browser automation",
      "Cloud deployment",
      "CI/CD pipelines",
    ],
    architecture:
      "React.js frontend against an Express.js/Node.js API with MongoDB persistence. Auto-Apply runs Playwright with Ollama for local LLM context. Resume generation calls OpenAI and Claude server-side. Hosting and CI run across AWS and Azure with GitHub Actions.",
    flow: [
      { title: "Student profile", note: "Skills, history and preferences in one place" },
      { title: "AI resume", note: "OpenAI and Claude draft it for the role" },
      { title: "Auto-Apply", note: "Playwright works through live job pages" },
      { title: "Local LLM", note: "Ollama reads each form and answers in context" },
      { title: "Shared pipeline", note: "Colleges and recruiters see the same status" },
    ],
    outcome:
      "Ongoing internship: automation, AI resume flow, and cloud delivery on a live platform used by 800+ VTU students.",
    stats: [
      { value: "800+", label: "VTU students on the platform" },
      { value: "Auto-Apply", label: "Playwright + Ollama workflows" },
      { value: "AI Resume", label: "OpenAI and Claude generation" },
      { value: "Multi-cloud", label: "AWS, Azure, GitHub Actions" },
    ],
    media: { kind: "image", src: media.stills.campuspe, tone: "blue" },
  },
  {
    slug: "explaininspect-ai",
    title: "ExplainInspect AI",
    types: ["ai"],
    category: "Explainable Defect Inspection",
    role: "Semester VII Case Study",
    year: "2026",
    technologies: [
      "Python",
      "YOLOv8",
      "SAM",
      "ResNet-18",
      "Grad-CAM",
      "SHAP",
      "LIME",
      "XGBoost",
      "MLflow",
      "Streamlit",
    ],
    description:
      "Finds manufacturing defects in product photos, then shows an auditor the evidence behind each decision.",
    overview:
      "Auditors need reasons, not scores. ExplainInspect pairs image evidence from YOLO, SAM, and Grad-CAM with process-data explanations from SHAP and LIME, then checks whether the two sides agree.",
    problem:
      "A defect score on its own can't be audited. A model can be right for the wrong reason, such as looking at the background instead of the part, and nobody would know.",
    implementation: [
      "Trained YOLOv8n-seg and a ResNet-18 classifier on five MVTec AD product categories.",
      "Compared YOLO masks with SAM on accuracy and speed.",
      "Measured how much Grad-CAM attention actually falls inside the defect.",
      "Built a consistency engine that marks each decision as agreement, conflict, or inconclusive.",
      "Sorted every error into a failure taxonomy, including background bias and missed defects.",
      "Published an audit dashboard in Streamlit with live image uploads.",
    ],
    features: [
      "Defect segmentation",
      "Visual explanations",
      "Consistency check",
      "Failure taxonomy",
      "Live uploads",
    ],
    architecture:
      "Separate vision, tabular, and explanation stages write their results to disk, and the Streamlit dashboard reads them without retraining. The process log linked to each image is simulated and seeded; the images and masks are real.",
    flow: [
      { title: "Product photo", note: "A real MVTec AD image" },
      { title: "Detect", note: "YOLO outlines the defect, ResNet-18 scores it" },
      { title: "Explain", note: "Grad-CAM shows where the model looked" },
      { title: "Cross-check", note: "SHAP and LIME explain the process data" },
      { title: "Audit", note: "Agreement, conflict or inconclusive" },
    ],
    outcome:
      "The classifier reached F1 0.965 on 117 held-out images. Where both explanations were decisive, they agreed 76.5% of the time.",
    stats: [
      { value: "0.965", label: "Classifier F1 on held-out images" },
      { value: "0.982", label: "Classifier ROC-AUC" },
      { value: "17 ms", label: "YOLO time per image, approx." },
      { value: "76.5%", label: "Agreement on 34 decisive cases" },
    ],
    links: [
      { label: "Live demo", href: "https://featureenginnering.streamlit.app/" },
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/Feature-Enginnering-and-MLOps-Applied-Data-Science-and-Emerging-Technology",
      },
    ],
    media: { kind: "art", tone: "amber" },
  },
  {
    slug: "disaster-tweet-triage",
    title: "Disaster Tweet Triage",
    types: ["ai"],
    category: "Emergency Response NLP",
    role: "Semester VII Case Study",
    year: "2026",
    technologies: [
      "Python",
      "scikit-learn",
      "TF-IDF",
      "Naive Bayes",
      "Logistic Regression",
      "JavaScript",
    ],
    description:
      "Flags posts about real emergencies for a person to verify, and runs entirely in the browser.",
    overview:
      "A recall-first classifier for an emergency response team. It separates posts about real floods, fires, and collapses from metaphor and sarcasm, and shows which words moved the score.",
    problem:
      "People write that a concert was fire and that a building is on fire. Missing the second one costs far more than checking the first, so the usual 0.50 cut-off is the wrong choice.",
    implementation: [
      "Averaged Naive Bayes and Logistic Regression to temper over-confidence on short posts.",
      "Chose the alert threshold from a recall and precision table instead of the default.",
      "Handled negation, so 'not danger' no longer counts as evidence of danger.",
      "Required well-supported words before a post can raise a top-priority alert.",
      "Exported the model to JSON and reproduced the Python scoring in JavaScript.",
      "Wrote a usage policy that rules out profiling and automated action.",
    ],
    features: [
      "Single-post check",
      "Batch triage",
      "Threshold tuning",
      "Word-level reasons",
      "CSV export",
    ],
    architecture:
      "Training runs in scikit-learn. The vocabulary, weights, and coefficients ship as one JSON file that a static page loads, so there is no backend and posts never leave the browser.",
    flow: [
      { title: "Post", note: "Pasted singly or as a CSV" },
      { title: "Clean", note: "Links, emoji and negation handled" },
      { title: "Score", note: "Naive Bayes and Logistic Regression averaged" },
      { title: "Threshold", note: "0.33, set to favour recall" },
      { title: "Human check", note: "A person verifies every alert" },
    ],
    outcome:
      "At the 0.33 threshold the ensemble catches 85.9% of real disasters, up from 69.4% at 0.50, with precision at 67.5%.",
    stats: [
      { value: "85.9%", label: "Recall at the chosen threshold" },
      { value: "67.5%", label: "Precision at the same threshold" },
      { value: "0.872", label: "Ensemble ROC-AUC" },
      { value: "0", label: "Servers needed to run it" },
    ],
    links: [
      { label: "Live demo", href: "https://foundation-of-ai-ml-and-data-scienc.vercel.app" },
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/Foundation-of-AI-ML-and-Data-Science-Machine-Learning-and-Model-Building",
      },
    ],
    media: { kind: "art", tone: "clay" },
  },
  {
    slug: "llm-inference-service",
    title: "LLM Inference Service",
    types: ["ai", "fullstack"],
    category: "LLM Backend & API",
    role: "Semester VII Major Project",
    year: "2026",
    technologies: ["Python", "FastAPI", "Ollama", "Hugging Face", "Qwen2.5", "Docker", "pytest"],
    description:
      "A guarded REST API in front of a language model, with keys, rate limits, timeouts, and metrics.",
    overview:
      "The part of an LLM product that sits between the app and the model. One API serves Ollama, a local Hugging Face model, or an offline stand-in, and applies the same rules to all of them.",
    problem:
      "Calling a model directly leaves nothing to stop oversized prompts, runaway clients, or a provider that hangs.",
    implementation: [
      "Built chat and generate endpoints in FastAPI with strict request and response schemas.",
      "Added API-key auth, input limits, per-client rate limiting, and timeouts.",
      "Put every model behind one provider interface with automatic fallback.",
      "Returned one consistent error format with a request ID on every failure.",
      "Logged structured JSON and exposed p50 and p95 latency.",
      "Added a web console that runs the test cases live.",
    ],
    features: [
      "API-key auth",
      "Rate limiting",
      "Provider fallback",
      "Latency metrics",
      "Web console",
    ],
    architecture:
      "FastAPI validates and meters each request before a provider layer routes it to Ollama, Hugging Face, or a mock model. It ships with a Dockerfile and runs offline without paid APIs.",
    flow: [
      { title: "Request", note: "Chat or generate, with an API key" },
      { title: "Validate", note: "Size, ranges and roles checked" },
      { title: "Rate limit", note: "Counted for each client" },
      { title: "Route", note: "Ollama, Hugging Face or mock" },
      { title: "Respond", note: "Answer, request ID and latency" },
    ],
    outcome:
      "All 12 evaluation cases pass against the mock provider, including auth failures, bad input, an upstream error, and a rate-limit burst.",
    stats: [
      { value: "12/12", label: "Evaluation cases passed" },
      { value: "15", label: "Automated tests" },
      { value: "3", label: "Interchangeable model providers" },
      { value: "0", label: "Paid APIs required" },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/Deep-Learning-and-Neural-Networks-AI-Engineering-LLM-and-Prompt-Engineering",
      },
    ],
    media: { kind: "art", tone: "blue" },
  },
  {
    slug: "startupfund-ai",
    title: "StartupFund AI",
    types: ["ai"],
    category: "Funding Prediction & MLOps",
    role: "Academic Mini Project",
    year: "2026",
    technologies: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "MLflow",
      "DVC",
      "SHAP",
      "FastAPI",
      "Streamlit",
      "Docker",
    ],
    description:
      "An end-to-end ML pipeline for startup funding, from versioned data to a containerised prediction API.",
    overview:
      "StartupFund AI estimates an investor's typical ticket size from their profile and track record. The focus is the engineering around the model: versioned data, tracked experiments, explanations, and drift checks.",
    problem:
      "Funding datasets record minimum and maximum investment next to the ticket size. Train on those columns and the model looks excellent while learning nothing useful.",
    implementation: [
      "Removed leaking columns and fitted every transformer on training data only.",
      "Compared Ridge, Random Forest, and XGBoost with MLflow tracking.",
      "Versioned data and pipeline stages with DVC so runs can be reproduced.",
      "Explained individual predictions with SHAP.",
      "Served predictions with FastAPI and built a Streamlit what-if simulator on top.",
      "Added a Kolmogorov-Smirnov drift check, retraining script, and GitHub Actions CI.",
    ],
    features: [
      "Experiment tracking",
      "Data versioning",
      "SHAP explanations",
      "What-if simulator",
      "Drift detection",
    ],
    architecture:
      "DVC runs the prepare and train stages, MLflow records each experiment, FastAPI loads the chosen model at startup, and Streamlit calls the API. Docker Compose starts the stack.",
    flow: [
      { title: "Prepare", note: "Data validated and versioned in DVC" },
      { title: "Features", note: "Leaking columns removed" },
      { title: "Train", note: "Three models tracked in MLflow" },
      { title: "Serve", note: "FastAPI with SHAP reasons" },
      { title: "Monitor", note: "Drift check decides on retraining" },
    ],
    outcome:
      "A reproducible pipeline that covers data preparation, training, serving, explanation, and monitoring.",
    stats: [
      { value: "5,000", label: "Investor records" },
      { value: "3", label: "Models compared in MLflow" },
      { value: "DVC", label: "Reproducible data and training" },
      { value: "CI", label: "Tests on GitHub Actions" },
    ],
    links: [
      { label: "Source code", href: "https://github.com/PremThakareitm/Mini-Project-Assignment" },
    ],
    media: { kind: "art", tone: "green" },
  },
  {
    slug: "mailmind",
    title: "MailMind",
    types: ["ai"],
    category: "Email Classification & Phishing Detection",
    role: "Machine Learning Project",
    technologies: ["Python", "NLP", "NLTK", "scikit-learn", "TensorFlow", "BiLSTM", "TF-IDF"],
    description: "Sorts email into six classes, flags phishing, and finds similar messages.",
    overview:
      "MailMind compares traditional machine learning with deep learning on the same six-class email problem, and adds retrieval so a message can be read next to similar ones.",
    problem:
      "Phishing emails are written to look like ordinary ones, so keyword rules miss them and a simple spam filter gives no context.",
    implementation: [
      "Designed a six-class email classification pipeline.",
      "Prepared text with NLTK and built TF-IDF features.",
      "Compared scikit-learn models with a BiLSTM in TensorFlow.",
      "Added similar-email retrieval.",
    ],
    features: [
      "Six email classes",
      "Phishing detection",
      "Model comparison",
      "Similar-email search",
    ],
    architecture:
      "Cleaned text feeds two routes: TF-IDF features into traditional models, and token sequences into a BiLSTM.",
    flow: [
      { title: "Email", note: "Raw message text" },
      { title: "Clean", note: "Tokenised with NLTK" },
      { title: "Classify", note: "Traditional models and a BiLSTM" },
      { title: "Label", note: "One of six classes" },
      { title: "Retrieve", note: "Similar emails for context" },
    ],
    outcome:
      "One pipeline that classifies an email and retrieves related messages, with both model families compared side by side.",
    media: { kind: "art", tone: "violet" },
  },
  {
    slug: "ai-resume-generator",
    title: "AI Resume Generator",
    types: ["ai", "fullstack"],
    category: "LLM Web Application",
    role: "Full-Stack Project",
    year: "2025",
    technologies: [
      "React.js",
      "Vite",
      "Java",
      "Spring Boot",
      "Spring AI",
      "Ollama",
      "Mistral",
      "Twilio",
    ],
    description:
      "Turns a plain description of your experience into a structured resume, tailored to a job post.",
    overview:
      "Describe your background in your own words, paste a job description if you have one, and get back a structured resume. The model runs locally through Ollama.",
    problem:
      "Most people can explain what they've done but struggle to put it into resume form, and rewriting it for every opening is tedious.",
    implementation: [
      "Built the React and Vite interface for writing, generating, and reviewing a resume.",
      "Created a Spring Boot API with separate general and job-tailored endpoints.",
      "Connected Mistral through Spring AI and Ollama.",
      "Wrote prompts that return structured data the interface can render.",
      "Added a WhatsApp delivery endpoint with Twilio.",
    ],
    features: ["Plain-language input", "Job tailoring", "Local LLM", "WhatsApp delivery"],
    architecture:
      "A React front end calls a Spring Boot API, which fills a prompt template and sends it to Mistral on Ollama.",
    flow: [
      { title: "Describe", note: "Your experience in plain words" },
      { title: "Tailor", note: "Add the job description" },
      { title: "Generate", note: "Mistral through Ollama" },
      { title: "Review", note: "A structured resume on screen" },
    ],
    outcome: "A working full-stack LLM app that runs on a local model.",
    links: [
      { label: "Source code", href: "https://github.com/PremThakareitm/AI_resume_generator" },
    ],
    media: { kind: "art", tone: "slate" },
  },
  {
    slug: "micekart",
    title: "MICEKart",
    types: ["freelance"],
    category: "Corporate Travel & Event Management",
    role: "Freelance",
    year: "2024",
    technologies: ["React.js", "PHP", "SEO", "Web Hosting"],
    description:
      "Responsive corporate travel and events platform focused on SEO and mobile-first usability.",
    overview:
      "A corporate travel and event management platform built as a freelance engagement, with search visibility and mobile usability as the primary goals.",
    problem:
      "The business needed a presence that could be found through search and used comfortably on phones, where most enquiries originate.",
    implementation: [
      "Engineered and deployed a responsive, mobile-first travel and events platform.",
      "Implemented on-page SEO structure and metadata.",
      "Handled hosting and deployment configuration.",
    ],
    features: ["Responsive layouts", "SEO structure", "Enquiry-oriented pages"],
    architecture: "React.js frontend with PHP-backed pages on shared web hosting.",
    flow: [
      { title: "Search", note: "On-page SEO brings the visitor in" },
      { title: "Mobile page", note: "Layouts designed for phones first" },
      { title: "Enquiry", note: "PHP pages collect the request" },
      { title: "Client team", note: "The business follows up" },
    ],
    outcome: "Shipped a responsive, search-oriented platform for the client.",
    media: { kind: "image", src: media.stills.micekart, tone: "slate" },
  },
  {
    slug: "shivai-masale",
    title: "Shivai Masale",
    types: ["freelance"],
    category: "Business Website",
    role: "Freelance Project",
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    description:
      "Responsive spice-brand website focused on SEO, visual presentation, and mobile usability.",
    overview:
      "A product-forward business website for a spice brand, designed around clean visual presentation and fast mobile browsing.",
    problem:
      "The brand needed a credible online presence that presented its products clearly and was discoverable through search.",
    implementation: [
      "Composed a component-driven React front end with Tailwind CSS.",
      "Structured pages and metadata for on-page SEO.",
      "Tuned layouts for small screens first.",
    ],
    features: ["Product presentation", "Responsive layout", "SEO structure"],
    architecture: "Static React.js application styled with Tailwind CSS.",
    flow: [
      { title: "Search", note: "Metadata built around the products" },
      { title: "Brand page", note: "React components with Tailwind CSS" },
      { title: "Product range", note: "Spices presented clearly on any screen" },
    ],
    outcome: "Delivered a responsive brand website for the client.",
    media: { kind: "image", src: media.stills["shivai-masale"], tone: "warm" },
  },
  {
    slug: "nakoda-overseas",
    title: "Nakoda Overseas",
    types: ["freelance"],
    category: "SEO-Optimized Company Website",
    role: "Freelance Project",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "PHP"],
    description:
      "Responsive agricultural export website focused on search visibility and user engagement.",
    overview:
      "A company website for an agricultural export business, built around search visibility and clear communication of product categories.",
    problem: "Export enquiries depend on being discoverable for specific product and region terms.",
    implementation: [
      "Built responsive pages for product and company sections.",
      "Implemented SEO-oriented page structure and metadata.",
      "Integrated PHP handling for form submissions.",
    ],
    features: ["Product categories", "Enquiry form", "SEO structure"],
    architecture: "React.js frontend with PHP form handling.",
    flow: [
      { title: "Search", note: "Pages structured for product and region terms" },
      { title: "Product pages", note: "Export categories explained" },
      { title: "Enquiry form", note: "Submission handled in PHP" },
    ],
    outcome: "Website was delivered; it is currently not live.",
    status: "Currently not live.",
    links: [
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/NakodaOverseas_Import-Export",
      },
    ],
    media: { kind: "image", src: media.stills["nakoda-overseas"], tone: "green" },
  },
  {
    slug: "livspace-clone",
    title: "Livspace Clone",
    types: ["fullstack"],
    category: "Interior Design Platform",
    role: "Semester Capstone",
    technologies: ["React.js", "Node.js", "MongoDB", "Postman"],
    description:
      "Full-stack interior design application with product catalogs and quote-request workflows.",
    overview:
      "A semester capstone rebuilding the core flows of an interior design marketplace: browsing catalogs and requesting quotes.",
    problem:
      "The exercise required designing a full-stack application where catalog data and quote requests move cleanly between client and server.",
    implementation: [
      "Built catalog browsing and detail views in React.js.",
      "Implemented Node.js API routes for catalog and quote endpoints.",
      "Modelled catalog and request data in MongoDB.",
      "Verified API behaviour with Postman.",
      "Wrote 18 automated test cases across Selenium, Cypress, and JMeter, with Selenium runs in Jenkins.",
    ],
    features: ["Product catalog", "Quote requests", "REST API"],
    architecture: "React.js client, Node.js REST API, MongoDB data layer.",
    flow: [
      { title: "Catalog", note: "React.js browsing and detail views" },
      { title: "Quote request", note: "The customer describes the project" },
      { title: "REST API", note: "Node.js routes, checked in Postman" },
      { title: "MongoDB", note: "Catalog and request records" },
      { title: "Test suite", note: "Selenium, Cypress and JMeter, with Jenkins" },
    ],
    outcome: "Completed as a graded capstone covering the full stack.",
    links: [
      { label: "Live demo", href: "https://interior-design-website-livspace.vercel.app" },
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/InteriorDesign_Website_Livspace",
      },
      {
        label: "Test suite",
        href: "https://github.com/PremThakareitm/STQA-Testing-Automation-Suite",
      },
    ],
    media: { kind: "image", src: media.stills["livspace-clone"], tone: "clay" },
  },
  {
    slug: "restaurant-digital-menu",
    title: "Bites & Brilliance",
    types: ["fullstack"],
    category: "Restaurant Digital Menu App",
    role: "Flutter Project",
    year: "2026",
    technologies: ["Flutter", "Dart", "Node.js", "Express.js", "JWT"],
    description:
      "A cross-platform restaurant menu where diners browse, save favourites, and order from their seat.",
    overview:
      "A digital menu for a restaurant, built once in Flutter for Android, iOS, and web, with a Node.js API behind it.",
    problem:
      "Printed menus are expensive to change, wear out quickly, and can't show ingredients, photos, or what's popular.",
    implementation: [
      "Built the splash, menu, dish detail, favourites, order, and restaurant screens in Flutter.",
      "Added search and filters for vegetarian, spicy, and bestselling dishes.",
      "Supported table numbers, takeaway, and special instructions on orders.",
      "Switched between bottom navigation and a sidebar by screen size.",
      "Created an Express API for menu, orders, and accounts, with JWT sign-in.",
    ],
    features: ["Search and filters", "Favourites", "Table or takeaway", "Responsive layout"],
    architecture:
      "A Flutter client talks to an Express REST API that serves menu, order, and user data.",
    flow: [
      { title: "Browse", note: "Categories, search and filters" },
      { title: "Dish", note: "Photos, ingredients and price" },
      { title: "Order", note: "Table or takeaway, with notes" },
      { title: "API", note: "Express stores and returns orders" },
    ],
    outcome: "A complete ordering flow from one Flutter codebase.",
    links: [
      { label: "Source code", href: "https://github.com/PremThakareitm/Restaurant-Digital-Menu" },
    ],
    media: { kind: "art", tone: "warm" },
  },
  {
    slug: "grabon",
    title: "GrabOn",
    types: ["fullstack"],
    category: "Food Delivery Web Application",
    role: "Team Project",
    technologies: ["React.js", "Firebase", "Figma", "JavaScript", "Node.js", "MongoDB"],
    description: "Food delivery web application with real-time product and cart management.",
    overview:
      "A team-built food delivery application covering menu browsing, cart state, and real-time data updates, following a Swiggy-inspired experience.",
    problem:
      "Ordering flows need cart and menu state that stays consistent while multiple users interact with it.",
    implementation: [
      "Designed the interface in Figma before implementation.",
      "Built the React.js client with real-time cart and product state.",
      "Used Firebase for realtime data and MongoDB/Node.js for service endpoints.",
    ],
    features: ["Menu browsing", "Real-time cart", "Design-to-build workflow"],
    architecture:
      "React.js client with Firebase realtime data alongside Node.js and MongoDB services.",
    flow: [
      { title: "Figma", note: "Interface designed before any code" },
      { title: "Menu", note: "React.js browsing" },
      { title: "Live cart", note: "Firebase keeps cart and menu in step" },
      { title: "Services", note: "Node.js endpoints with MongoDB" },
    ],
    outcome: "Delivered as a collaborative team project.",
    links: [
      {
        label: "Source code",
        href: "https://github.com/PremThakareitm/GrabOn-Food-Delivery-Web-Application",
      },
    ],
    media: { kind: "image", src: media.stills.grabon, tone: "amber" },
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
