// Single source of truth for the portfolio. Every fact here comes from
// Manav's CV (Manav_Pathania_CV.pdf) or his public GitHub repositories.

export const SITE_URL = "https://manavrajput.github.io/";

export const profile = {
  name: "Manav Pathania",
  title: "AI / ML Engineer",
  tagline: "Master's student in AI for Industrial Applications, looking for a working student (Werkstudent) role in AI.",
  summary:
    "AI/ML engineer with over a year of hands-on experience building agentic AI systems, RAG pipelines, NLP applications and cloud-based ML pipelines on AWS. I like turning messy real-world problems into working products, and I now bring that mindset to Germany, where I study AI for Industrial Applications at OTH Amberg-Weiden.",
  location: "Amberg, Bavaria, Germany",
  email: "manavpathania83@gmail.com",
  linkedin: "https://www.linkedin.com/in/manavneural-networks/",
  github: "https://github.com/ManavRajput",
  cv: "/Manav_Pathania_CV.pdf",
  degree: "M.Sc. Artificial Intelligence for Industrial Applications",
  university: "OTH Amberg-Weiden",
  educationDates: "Oct 2026 – present",
};

export const quickFacts: { label: string; value: string }[] = [
  { label: "Looking for", value: "Werkstudent / working student in AI, ML or data" },
  { label: "Availability", value: "Up to 20 h/week in semester, full-time in breaks. Can start now." },
  { label: "Location", value: "Amberg. Open to Nürnberg, Erlangen, Regensburg, hybrid or remote." },
  { label: "Languages", value: "English: fluent (professional). German: A1, learning." },
  { label: "Experience", value: "1+ year in AI engineering across 3 roles" },
  { label: "Certificate", value: "AWS Certified AI Practitioner" },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  dates: string;
  points: string[];
  tags: string[];
};

export const experience: Job[] = [
  {
    role: "AI Engineer",
    company: "Eastri / Khwaaish.ai",
    place: "Mumbai, India",
    dates: "Sep 2025 – Sep 2026",
    points: [
      "Co-developed the MVP of a unified AI assistant that handles tasks across Indian e-commerce and service apps (Swiggy, Flipkart, Amazon, Uber, Zepto, Blinkit and others).",
      "Designed a multi-agent prototype for automation and orchestration. The RAG-based system saves users 15+ hours per week.",
    ],
    tags: ["Multi-agent systems", "RAG", "LLMs", "Automation"],
  },
  {
    role: "AI/ML Engineer Intern",
    company: "Ironbook.ai",
    place: "Singapore (remote)",
    dates: "Jun 2025 – Sep 2025",
    points: [
      "Built RAG pipelines that improved content relevance by 15%.",
      "Orchestrated multi-agent LLM workflows with LangGraph and FastAPI, cutting manual work by 80%.",
      "Optimised AWS SageMaker deployments, reducing model training time by 30%.",
    ],
    tags: ["LangGraph", "FastAPI", "AWS SageMaker", "RAG"],
  },
  {
    role: "Data Science Intern",
    company: "CETPA Infotech Pvt Ltd",
    place: "Noida, India",
    dates: "Jun 2024 – Aug 2024",
    points: ["Created Power BI dashboards and optimised SQL queries for 2x faster reporting."],
    tags: ["Power BI", "SQL", "Data analysis"],
  },
];

export const education = [
  {
    degree: "M.Sc. Artificial Intelligence for Industrial Applications",
    school: "OTH Amberg-Weiden (Ostbayerische Technische Hochschule)",
    place: "Amberg, Germany",
    dates: "Oct 2026 – present",
  },
  {
    degree: "B.Tech. Computer Science & Engineering",
    school: "GNA University",
    place: "Punjab, India",
    dates: "2021 – 2025",
  },
];

export const certificates = [
  { name: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", valid: "Valid until Sep 2028" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming & ML", items: ["Python", "TensorFlow", "Keras", "Hugging Face", "Pandas", "NumPy", "Deep Learning (CNN, LSTM, GPT)", "NLP"] },
  { group: "AI engineering", items: ["LangGraph", "LangChain", "RAG", "Multi-agent systems", "Prompt engineering", "FastAPI", "REST APIs", "Docker", "Git", "Playwright", "MLOps"] },
  { group: "Cloud & data", items: ["AWS (SageMaker, Bedrock, RDS)", "PostgreSQL", "MongoDB", "SQL", "FAISS", "Power BI"] },
  { group: "Soft skills", items: ["Team leadership", "Clear communication", "Collaborative problem solving"] },
];

export type Project = {
  name: string;
  repo: string;
  year: string;
  summary: string;
  highlight?: string;
  tags: string[];
  status?: string;
};

const gh = (repo: string) => `https://github.com/ManavRajput/${repo}`;

// Featured: the projects an AI hiring manager should look at first.
export const featuredProjects: Project[] = [
  {
    name: "AI Inventory Manager for Kirana Shops",
    repo: gh("Inventory-Management"),
    year: "2025",
    summary:
      "Agentic AI inventory system for small shops: a FastAPI backend for products, orders and users, plus a Telegram bot that turns natural-language messages into stock checks and orders.",
    highlight: "Helped reduce stock-outs by 20%",
    tags: ["Agentic AI", "LangChain", "FastAPI", "PostgreSQL", "Telegram bot"],
  },
  {
    name: "AI Media Content Backend",
    repo: gh("AI-Media-Content-Backend-"),
    year: "2025",
    summary:
      "Built at Ironbook.ai: a backend that turns one prompt into a full marketing campaign (emails, Instagram, X, WhatsApp and WeChat posts) using LangGraph agents and a RAG pipeline over uploaded PDFs, CSVs and scans.",
    highlight: "Cut campaign creation from 4–5 weeks to 2–3 minutes",
    tags: ["LangGraph", "RAG", "FAISS", "PostgreSQL", "FastAPI"],
  },
  {
    name: "FastAPI Wrapper for Stanford STORM",
    repo: gh("storm_wraped_Fastapi"),
    year: "2025",
    summary:
      "Production-style REST API around Stanford OVAL's STORM research framework. Takes a query and returns a Wikipedia-style article, with Gemini models, streaming output and Docker deployment.",
    tags: ["FastAPI", "Gemini", "Pydantic", "Docker", "Streaming"],
  },
  {
    name: "Trading-AI: Multi-Agent Crypto Bot",
    repo: gh("Trading-AI"),
    year: "2025",
    summary:
      "Multi-agent trading framework: specialised agents collect market and news data, analyse it from technical, fundamental and sentiment angles, and vote on a trade.",
    status: "Work in progress: LLM decision layer pending",
    tags: ["Multi-agent", "Python", "FastAPI", "Message queue"],
  },
  {
    name: "Sign Language Detection",
    repo: gh("Weekend-Warriors"),
    year: "2024",
    summary:
      "Deep learning model (CNN/LSTM) that recognises sign-language actions from video, built by team Weekend Warriors at HackMol 5.0.",
    highlight: "HackMol hackathon finalist, NIT Jalandhar",
    tags: ["Deep learning", "LSTM", "Computer vision", "Keras"],
  },
  {
    name: "PDF Summariser & Keyword Extractor",
    repo: gh("AiInternTask"),
    year: "2024",
    summary:
      "Batch-processes folders of PDFs in parallel, summarises each with TextRank, extracts top keywords with TF-IDF, and stores results in MongoDB.",
    tags: ["NLP", "scikit-learn", "Multiprocessing", "MongoDB"],
  },
];

// Every other public repository, so nothing is hidden from a reviewer.
export const otherProjects: Project[] = [
  {
    name: "Potato Leaf Disease Classifier",
    repo: gh("Potato-Leaf-Classifier"),
    year: "2024",
    summary: "CNN in TensorFlow/Keras with data augmentation that classifies leaf images into three classes.",
    tags: ["CNN", "TensorFlow", "Computer vision"],
  },
  {
    name: "Air Quality Index Prediction",
    repo: gh("Air-Quality-Index"),
    year: "2023",
    summary: "TensorFlow model trained on Indian air-quality data, with a simple Tkinter input form.",
    tags: ["TensorFlow", "Pandas", "Tkinter"],
  },
  {
    name: "Travel Insurance Purchase Prediction",
    repo: gh("Insurance-Buying-Prediction"),
    year: "2023",
    summary: "Neural-network classifier that predicts whether a customer will buy travel insurance.",
    tags: ["TensorFlow", "Pandas", "Classification"],
  },
  {
    name: "Spyder Voice Assistant",
    repo: gh("SypderChatBot"),
    year: "2023",
    summary: "Voice-controlled desktop assistant with speech recognition, text-to-speech and web lookups.",
    tags: ["Python", "NLTK", "Speech recognition"],
  },
  {
    name: "Handwritten Digit Recognition",
    repo: gh("Tensorflow"),
    year: "2022",
    summary: "First neural network in TensorFlow that recognises handwritten digits.",
    tags: ["TensorFlow", "Neural networks"],
  },
  {
    name: "DevOps Practice",
    repo: gh("DEVOPS-D2"),
    year: "2023",
    summary: "Git and CI workflow practice repository.",
    tags: ["Git", "DevOps"],
  },
  {
    name: "Shell Scripting Basics",
    repo: gh("Shell_Scripting"),
    year: "2023",
    summary: "First steps with Bash scripting.",
    tags: ["Bash", "Linux"],
  },
  {
    name: "Gaming Landing Page",
    repo: gh("Website"),
    year: "2022",
    summary: "Early HTML/CSS practice: a mock game website.",
    tags: ["HTML", "CSS"],
  },
];
