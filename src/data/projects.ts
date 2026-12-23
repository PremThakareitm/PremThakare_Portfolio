import { media } from "@/config/media";

export type ProjectStat = { value: string; label: string };

export type FlowStep = { title: string; note: string; plain?: string };

/** The same project for someone who doesn't write code. */
export type PlainStory = {
  overview: string;
  problem?: string;
  how: string;
  built: string[];
  outcome: string;
  stats?: ProjectStat[];
};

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
  plain: PlainStory;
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
    description: "Helps students find jobs, with AI that writes the resume and fills in the forms.",
    overview:
      "CampusPe is the placement platform at Edufu Technologies. It brings students, colleges, and recruiters into one workspace, with AI assisting the parts of the process that are usually manual and slow: resumes, applications, and role-based workflows.",
    plain: {
      overview:
        "Finding a first job means filling in the same details again and again. CampusPe puts students, colleges, and companies in one place, and lets AI handle the repetitive parts.",
      how: "A student adds their details. AI writes a resume for the job, a robot browser fills in the application form, and everyone sees where things stand.",
      built: [
        "A tool that fills in job application forms by itself.",
        "A resume writer that adapts to each job.",
        "Different views for students, colleges, and companies.",
        "The setup that keeps the site online and up to date.",
      ],
      outcome:
        "It's a real product, used today by more than 800 university students, and I'm still working on it.",
      stats: [
        { value: "800+", label: "Students on the platform" },
        { value: "Forms", label: "Filled in automatically" },
        { value: "AI", label: "Writes a resume for each job" },
        { value: "Live", label: "In use today" },
      ],
    },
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
      {
        title: "AI resume",
        note: "OpenAI and Claude draft it for the role",
        plain: "Written by AI to suit the job",
      },
      {
        title: "Auto-Apply",
        note: "Playwright works through live job pages",
        plain: "A robot browser fills in the form",
      },
      {
        title: "Local LLM",
        note: "Ollama reads each form and answers in context",
        plain: "AI works out what each question means",
      },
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
    plain: {
      overview:
        "Factories use cameras to spot faulty parts. This one also explains itself: it marks the fault and shows what made it decide.",
      how: "You give it a photo of a part. It circles anything that looks wrong, shows where it was looking, and compares that with readings from the machine. If the two disagree, it says so.",
      built: [
        "A checker that finds and outlines faults in photos.",
        "A heat map showing what the AI was looking at.",
        "A second opinion based on machine readings.",
        "A page where an inspector can upload a photo and see the reasoning.",
      ],
      outcome:
        "On 117 photos it had never seen, it judged about 95 in every 100 correctly, and it admits when it isn't sure.",
      stats: [
        { value: "95%", label: "Of unseen photos judged correctly" },
        { value: "117", label: "Photos used for the final test" },
        { value: "5", label: "Kinds of product it can check" },
        { value: "17 ms", label: "To check one photo, roughly" },
      ],
    },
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
      { title: "Product photo", note: "A real MVTec AD image", plain: "A picture of the part" },
      {
        title: "Detect",
        note: "YOLO outlines the defect, ResNet-18 scores it",
        plain: "AI circles anything that looks wrong",
      },
      {
        title: "Explain",
        note: "Grad-CAM shows where the model looked",
        plain: "It shows where it was looking",
      },
      {
        title: "Cross-check",
        note: "SHAP and LIME explain the process data",
        plain: "Machine readings give a second opinion",
      },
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
    plain: {
      overview:
        "When there's a flood or a fire, people often post about it right away. This tool picks out the posts about real emergencies so a person can check them.",
      problem:
        "People write that a concert was fire and that a building is on fire. Missing the second one is far worse than double-checking the first, so the tool is set to be cautious.",
      how: "It reads the words in a post, scores how likely it is to be a real emergency, and passes anything above the line to a human. A person always decides.",
      built: [
        "A checker that tells a real fire from 'that concert was fire'.",
        "Clear reasons: you see which words mattered.",
        "A way to sort hundreds of posts at once.",
        "Rules on what the tool must never be used for.",
      ],
      outcome:
        "It catches about 86 of every 100 real emergencies. About a third of its alerts turn out to be harmless, which is the price of missing fewer.",
      stats: [
        { value: "86%", label: "Of real emergencies caught" },
        { value: "2 in 3", label: "Alerts that turn out to be real" },
        { value: "Always", label: "A person makes the final call" },
        { value: "Private", label: "Posts never leave your browser" },
      ],
    },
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
      { title: "Clean", note: "Links, emoji and negation handled", plain: "Clutter is removed" },
      {
        title: "Score",
        note: "Naive Bayes and Logistic Regression averaged",
        plain: "How likely is it to be real?",
      },
      {
        title: "Threshold",
        note: "0.33, set to favour recall",
        plain: "The line is set low, to miss less",
      },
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
    description: "A safe front door for AI models that checks, limits, and tracks every request.",
    overview:
      "The part of an LLM product that sits between the app and the model. One API serves Ollama, a local Hugging Face model, or an offline stand-in, and applies the same rules to all of them.",
    plain: {
      overview:
        "Think of it as a front desk for an AI model. It checks who's asking, stops anyone from hogging it, and gives a clear answer when something goes wrong.",
      problem:
        "Connect an app straight to an AI model and nothing protects it. One person can flood it with questions, and if the AI freezes, so does the app.",
      how: "Every question passes a few checks before it reaches the AI: is this person allowed, is the question a sensible size, have they asked too many times. Then the answer comes back with a receipt.",
      built: [
        "A front desk that checks every request.",
        "Fair limits, so one person can't use it all up.",
        "A backup plan for when one AI model isn't available.",
        "A web page to try it and watch the checks run.",
      ],
      outcome:
        "It handled all 12 test situations correctly, including wrong passwords, broken questions, and too many requests at once.",
      stats: [
        { value: "12 of 12", label: "Test situations handled" },
        { value: "3", label: "AI models it can switch between" },
        { value: "Free", label: "No paid AI service needed" },
        { value: "Offline", label: "Can run without the internet" },
      ],
    },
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
      {
        title: "Request",
        note: "Chat or generate, with an API key",
        plain: "A question arrives, with a pass",
      },
      {
        title: "Validate",
        note: "Size, ranges and roles checked",
        plain: "Is it a sensible question?",
      },
      {
        title: "Rate limit",
        note: "Counted for each client",
        plain: "Has this person asked too much?",
      },
      {
        title: "Route",
        note: "Ollama, Hugging Face or mock",
        plain: "Sent to an AI that is available",
      },
      {
        title: "Respond",
        note: "Answer, request ID and latency",
        plain: "The answer, with a receipt",
      },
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
    description: "Estimates how much an investor typically puts in, and explains why.",
    overview:
      "StartupFund AI estimates an investor's typical ticket size from their profile and track record. The focus is the engineering around the model: versioned data, tracked experiments, explanations, and drift checks.",
    plain: {
      overview:
        "How much does an investor usually put into a startup? This project estimates it from their history, and shows its reasons.",
      problem:
        "It's easy to build a predictor that looks brilliant because the answer is hidden in the data it was given. I had to find those clues and take them out.",
      how: "It learns from 5,000 investor records, makes an estimate, and explains which facts pushed the number up or down. It also watches for changes in the data and flags when it needs to learn again.",
      built: [
        "A tool that estimates a typical investment.",
        "A plain breakdown of what influenced each estimate.",
        "A 'what if' page for changing the details and seeing the effect.",
        "An automatic check that warns when the data has changed.",
      ],
      outcome:
        "The main result is the system around the estimate: every step can be repeated, checked, and explained.",
      stats: [
        { value: "5,000", label: "Investor records studied" },
        { value: "3", label: "Methods compared" },
        { value: "Why", label: "Shown with every estimate" },
        { value: "What if", label: "Page to test your own case" },
      ],
    },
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
      {
        title: "Prepare",
        note: "Data validated and versioned in DVC",
        plain: "Records are checked and saved",
      },
      {
        title: "Features",
        note: "Leaking columns removed",
        plain: "Clues that give away the answer come out",
      },
      {
        title: "Train",
        note: "Three models tracked in MLflow",
        plain: "Three methods are compared",
      },
      {
        title: "Serve",
        note: "FastAPI with SHAP reasons",
        plain: "It gives an estimate and its reasons",
      },
      {
        title: "Monitor",
        note: "Drift check decides on retraining",
        plain: "It warns when the data has changed",
      },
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
    plain: {
      overview:
        "Some emails are work, some are offers, and some are trying to trick you. MailMind sorts them and points out the dangerous ones.",
      how: "It reads the wording of an email, decides which of six groups it belongs to, and finds similar emails so you can compare.",
      built: [
        "An email sorter with six groups.",
        "A warning for emails that try to steal your details.",
        "A search that finds similar emails.",
      ],
      outcome: "One tool that sorts an email and shows you others like it.",
    },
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
      { title: "Clean", note: "Tokenised with NLTK", plain: "Split into words" },
      {
        title: "Classify",
        note: "Traditional models and a BiLSTM",
        plain: "Two kinds of AI read it",
      },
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
    plain: {
      overview: "Tell it what you've done, the way you'd tell a friend. It writes the resume.",
      how: "You describe your experience and paste in the job you want. The AI arranges it into a proper resume, and you check it on screen.",
      built: [
        "A page where you write in your own words.",
        "An AI writer that shapes the resume to the job.",
        "An option to send the result over WhatsApp.",
      ],
      outcome:
        "It works from start to finish, and the AI runs on your own computer instead of a paid service.",
    },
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
      {
        title: "Generate",
        note: "Mistral through Ollama",
        plain: "AI writes it on your own computer",
      },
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
    role: "Freelance Developer",
    year: "2024",
    technologies: ["React.js", "PHP", "SEO", "Web Hosting"],
    description:
      "A travel and events site that customers can find in search and use easily on a phone.",
    overview:
      "A corporate travel and event management platform built as a freelance engagement, with search visibility and mobile usability as the primary goals.",
    plain: {
      overview:
        "A company that arranges business trips and events needed customers to find it online. I built its website.",
      how: "Someone searches for a travel or events company, finds the site, reads it easily on their phone, and sends an enquiry.",
      built: [
        "A website that works well on phones.",
        "Pages written so search engines can find them.",
        "The setup that put it online.",
      ],
      outcome: "The client got a website built to be found and easy to use on a phone.",
    },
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
      {
        title: "Search",
        note: "On-page SEO brings the visitor in",
        plain: "A customer finds the site",
      },
      { title: "Mobile page", note: "Layouts designed for phones first" },
      { title: "Enquiry", note: "PHP pages collect the request", plain: "They send their request" },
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
    role: "Freelance Developer",
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    description: "A website for a spice brand that puts the products first.",
    overview:
      "A product-forward business website for a spice brand, designed around clean visual presentation and fast mobile browsing.",
    plain: {
      overview:
        "A spice brand wanted to look as good online as it does in the kitchen. I built its website.",
      how: "Visitors arrive from a search, see the spices clearly, and can browse the range on any screen.",
      built: [
        "A website that puts the products first.",
        "Pages that search engines can read.",
        "A design that starts from the phone.",
      ],
      outcome: "The brand has a clear, modern home online.",
    },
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
      {
        title: "Search",
        note: "Metadata built around the products",
        plain: "A shopper finds the brand",
      },
      {
        title: "Brand page",
        note: "React components with Tailwind CSS",
        plain: "A page that shows it at its best",
      },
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
    role: "Freelance Developer",
    year: "2025",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "PHP"],
    description: "A website that helps overseas buyers find a farm-export business.",
    overview:
      "A company website for an agricultural export business, built around search visibility and clear communication of product categories.",
    plain: {
      overview:
        "A farm-export business needed buyers in other countries to find it. I built a website that explains what it sells.",
      how: "A buyer searches for a product, lands on the right page, and sends a question through a form.",
      built: [
        "Pages for the company and each product group.",
        "A form for buyers to get in touch.",
        "Wording and structure that help with search.",
      ],
      outcome: "I delivered the website. It isn't online at the moment.",
    },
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
      {
        title: "Enquiry form",
        note: "Submission handled in PHP",
        plain: "The buyer sends a question",
      },
    ],
    outcome: "Website was delivered; it is currently not live.",
    status: "Not online at the moment",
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
    year: "2024",
    technologies: ["React.js", "Node.js", "MongoDB", "Postman"],
    description: "A home-interiors site where you browse designs and ask for a price.",
    overview:
      "A semester capstone rebuilding the core flows of an interior design marketplace: browsing catalogs and requesting quotes.",
    plain: {
      overview:
        "For a semester project, I rebuilt the main parts of a home-interiors website: looking through designs and asking for a price.",
      problem:
        "What a visitor sees and what the site stores have to match. A request must never get lost between the two.",
      how: "You browse designs, pick one you like, and send your details. The site stores your request so a designer can reply.",
      built: [
        "Pages for browsing home designs.",
        "A form for requesting a price.",
        "The storage behind it.",
        "18 automatic checks that catch mistakes.",
      ],
      outcome:
        "It covers the whole journey, from browsing to sending a request, and you can try it online.",
    },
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
      {
        title: "Catalog",
        note: "React.js browsing and detail views",
        plain: "Look through the designs",
      },
      { title: "Quote request", note: "The customer describes the project" },
      {
        title: "REST API",
        note: "Node.js routes, checked in Postman",
        plain: "The site passes it along",
      },
      {
        title: "MongoDB",
        note: "Catalog and request records",
        plain: "Everything is stored safely",
      },
      {
        title: "Test suite",
        note: "Selenium, Cypress and JMeter, with Jenkins",
        plain: "Automatic checks catch mistakes",
      },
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
    plain: {
      overview:
        "A restaurant menu on your phone. Browse, save what you like, and order from your seat.",
      how: "Pick a dish, choose your table or takeaway, add a note for the kitchen, and send the order.",
      built: [
        "A menu with search and filters, such as vegetarian or spicy.",
        "A favourites list.",
        "Ordering for a table or takeaway.",
        "One app for Android, iPhone, and the web.",
      ],
      outcome: "Everything from opening the menu to placing the order works in one app.",
    },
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
      { title: "API", note: "Express stores and returns orders", plain: "The order is saved" },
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
    year: "2024",
    technologies: ["React.js", "Firebase", "Figma", "JavaScript", "Node.js", "MongoDB"],
    description: "A food delivery app with a menu and cart that update as you go.",
    overview:
      "A team-built food delivery application covering menu browsing, cart state, and real-time data updates, following a Swiggy-inspired experience.",
    plain: {
      overview:
        "A food delivery app my team built as students. Choose your food, watch your cart update, and order.",
      problem:
        "When you add a dish, the cart has to show it straight away, even while other people are ordering.",
      how: "We drew every screen first, then built it. When the menu or your cart changes, the screen updates by itself.",
      built: [
        "Menu pages for browsing food.",
        "A cart that updates instantly.",
        "Screen designs, made before any code.",
      ],
      outcome: "We finished it together as a team.",
    },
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
      { title: "Menu", note: "React.js browsing", plain: "Look through the food" },
      {
        title: "Live cart",
        note: "Firebase keeps cart and menu in step",
        plain: "The cart updates by itself",
      },
      {
        title: "Services",
        note: "Node.js endpoints with MongoDB",
        plain: "Orders and dishes are stored",
      },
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
