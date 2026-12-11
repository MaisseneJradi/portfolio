/**
 * Single source of truth for every piece of text on the site.
 *
 * - Content is extracted from the CV (Maissene_Jradi.pdf) and from the public
 *   READMEs at github.com/MaisseneJradi. FR strings follow the original
 *   wording; EN strings are translations of them.
 * - Anything not present in the CV is marked with `// TODO:` and is left
 *   `undefined` / empty, so the UI simply hides it until you fill it in.
 * - Dates use "YYYY-MM" and are formatted per locale in the UI.
 */

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A string (or any value) available in every supported locale. */
export type Localized<T = string> = Record<Locale, T>;

export type ProjectTag =
  | "GenAI"
  | "ML"
  | "NLP"
  | "BI"
  | "Data Engineering"
  | "Big Data"
  | "Cloud"
  | "DevOps"
  | "Web"
  | "Computer Vision";

export interface Identity {
  firstName: string;
  lastName: string;
  headline: Localized;
  /** One-line value proposition shown in the hero. Copywriting, edit freely. */
  tagline: Localized;
  /** What you're looking for, shown in hero + contact. */
  availability: Localized;
  location: Localized;
  /** Transparent cut-out portrait in /public, shown in the hero. */
  photo?: { src: string; srcSet?: string; width: number; height: number; alt: Localized };
  /**
   * Path served from /public. While undefined, every "Download CV" button is
   * hidden. One PDF per language, served from /public.
   */
  cvPath?: Localized;
}

export interface Contact {
  email: string;
  phone: { value: string; /** Displayed publicly on the site? */ public: boolean };
  linkedin: string;
  github?: string;
  /** Optional form backend (Formspree, etc.). Without it the form uses mailto. */
  formEndpoint?: string;
}

export interface Principle {
  id: string;
  title: Localized;
  text: Localized;
}

export interface Strength {
  /** Core tools shown under the proof. */
  tools: string[];
  id: string;
  title: Localized;
  proof: Localized;
}

export interface Experience {
  id: string;
  company: string;
  location: Localized;
  role: Localized;
  mission?: Localized;
  start: string;
  end: string;
  highlights: Localized<string[]>;
  stack: string[];
  /** Links this entry to a detailed project card. */
  projectId?: string;
}

export interface Project {
  id: string;
  title: Localized;
  context: Localized;
  kind: "professional" | "academic" | "personal";
  tags: ProjectTag[];
  summary: Localized;
  problem: Localized;
  approach: Localized<string[]>;
  stack: string[];
  /** Only outcomes stated in the CV. Empty = hidden in the UI. */
  results: Localized<string[]>;
  links: { repo?: string; demo?: string };
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  label: Localized;
  items: string[];
}

export interface Education {
  id: string;
  school: string;
  shortName: string;
  location: Localized;
  degree: Localized;
  note?: Localized;
  start: string;
  /** `null` = ongoing. */
  end: string | null;
}

export interface Certification {
  id: string;
  name: string;
  issuer?: string;
  year: string;
  url?: string;
}

export interface Language {
  name: Localized;
  level: Localized;
}

/* -------------------------------------------------------------------------- */
/*                                   Content                                  */
/* -------------------------------------------------------------------------- */

// TODO: set your production URL once deployed (used for SEO, sitemap, OG).
export const siteUrl = "https://maissene-jradi.vercel.app";

export const identity: Identity = {
  firstName: "Maissene",
  lastName: "Jradi",
  headline: {
    en: "Final-Year Data Science Engineering Student",
    fr: "Étudiante Ingénieure en Dernière Année de Data Science",
  },
  tagline: {
    en: "From data pipelines to multi-agent LLM systems — I build AI that is grounded in real data and engineered to be trusted.",
    fr: "Des pipelines de données aux systèmes LLM multi-agents — je conçois une IA ancrée dans les données réelles et pensée pour inspirer confiance.",
  },
  availability: {
    en: "Looking for a 6-month end-of-studies internship (PFE) in AI — deep learning, agentic AI, generative AI or computer vision — starting February 2027.",
    fr: "À la recherche d’un stage de fin d’études (PFE) de 6 mois en IA — deep learning, IA agentique, IA générative ou vision par ordinateur — à partir de février 2027.",
  },
  location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
  photo: {
    src: "/images/maissene-1200.webp",
    srcSet: "/images/maissene-640.webp 640w, /images/maissene-1200.webp 1200w",
    width: 1200,
    height: 1407,
    alt: { en: "Portrait of Maissene Jradi", fr: "Portrait de Maissene Jradi" },
  },
  cvPath: { en: "/Maissene_Jradi_CV_EN.pdf", fr: "/Maissene_Jradi_CV_FR.pdf" },
};

export const contact: Contact = {
  email: "maissenejradi1@gmail.com",
  phone: { value: "+216 53 660 087", public: true },
  linkedin: "https://www.linkedin.com/in/maissene-jradi-863b83368",
  github: "https://github.com/MaisseneJradi",
  formEndpoint: undefined, // TODO (optional): Formspree / Web3Forms endpoint.
};

export const about = {
  summary: {
    en: "Final-year Data Science engineering student at the Faculty of Sciences of Tunis, with hands-on experience in generative AI (LLMs, RAG, multi-agent systems), scalable data solutions, predictive modeling, Power BI dashboards and ETL pipelines. Skilled in cloud computing (AWS), NLP, Big Data and full-stack development, with strong analytical and complex problem-solving abilities.",
    fr: "Élève-ingénieure en dernière année du cycle d’ingénieur en Data Science à la Faculté des Sciences de Tunis, avec une expérience pratique en IA générative (LLM, RAG, systèmes multi-agents), en conception de solutions de données scalables, en développement de modèles prédictifs, en création de dashboards Power BI et en pipelines ETL. Compétente en cloud computing (AWS), NLP, Big Data et développement full-stack, avec une forte capacité d’analyse et de résolution de problèmes complexes.",
  } satisfies Localized,
  /** Positioning statement, shown large at the top of the section. */
  lead: {
    en: "I build AI systems end to end — from raw data to models in production — with an obsession for reliability.",
    fr: "Je conçois des systèmes d’IA de bout en bout — de la donnée brute au modèle en production — avec une obsession pour la fiabilité.",
  } satisfies Localized,
  /** What I do → what I'm looking for. */
  story: {
    en: [
      "Final-year Data Science engineering student at FST, I work across the whole chain: data pipelines and warehouses, deep learning and computer vision, then LLM agents and RAG systems that turn models into usable products.",
      "Next step: a 6-month end-of-studies internship (PFE) in AI — deep learning, agentic AI, generative AI or computer vision — starting February 2027.",
    ],
    fr: [
      "Élève-ingénieure en dernière année de Data Science à la FST, je travaille sur toute la chaîne : pipelines et entrepôts de données, deep learning et vision par ordinateur, puis agents LLM et systèmes RAG qui transforment les modèles en produits utilisables.",
      "Prochaine étape : un stage de fin d’études (PFE) de 6 mois en IA — deep learning, IA agentique, IA générative ou vision par ordinateur — à partir de février 2027.",
    ],
  } satisfies Localized<string[]>,
  /** Ordered along the data → AI lifecycle. */
  strengths: [
    {
      id: "data",
      title: { en: "Data engineering", fr: "Data engineering" },
      proof: {
        en: "HR data warehouse fed by 5+ sources, 15+ ETL workflows (−70% manual processing), real-time Kafka + Spark Streaming pipeline.",
        fr: "Entrepôt de données RH alimenté par 5+ sources, 15+ workflows ETL (−70% de traitement manuel), pipeline temps réel Kafka + Spark Streaming.",
      },
      tools: ["SQL", "Talend", "Spark", "Kafka", "Power BI"],
    },
    {
      id: "ml-cv",
      title: { en: "Deep learning & computer vision", fr: "Deep learning & vision par ordinateur" },
      proof: {
        en: "EfficientNet models trained with PyTorch (99.4% on 51 disease classes), calibrated and validated on field photos; HR turnover prediction (82% precision).",
        fr: "Modèles EfficientNet entraînés avec PyTorch (99,4% sur 51 classes de maladies), calibrés et validés sur photos de terrain ; prédiction du turnover RH (82% de précision).",
      },
      tools: ["PyTorch", "Scikit-learn", "EfficientNet", "Pandas"],
    },
    {
      id: "genai",
      title: { en: "Generative AI & agents", fr: "IA générative & agents" },
      proof: {
        en: "14-agent architecture with a state machine, legal RAG over Légifrance and BOFiP via MCP, LangGraph OCR agent with human-in-the-loop.",
        fr: "Architecture de 14 agents orchestrée par machine à états, RAG juridique sur Légifrance et BOFiP via MCP, agent LangGraph d’OCR avec human-in-the-loop.",
      },
      tools: ["LangGraph", "RAG", "MCP", "Mistral", "VLM"],
    },
    {
      id: "production",
      title: { en: "Production & MLOps", fr: "Mise en production & MLOps" },
      proof: {
        en: "FastAPI services, Docker and CI/CD (Jenkins, GitHub Actions), Prometheus + Grafana monitoring, AWS deployments.",
        fr: "Services FastAPI, Docker et CI/CD (Jenkins, GitHub Actions), monitoring Prometheus + Grafana, déploiements AWS.",
      },
      tools: ["FastAPI", "Docker", "CI/CD", "AWS", "Grafana"],
    },
  ] satisfies Strength[],
  /** How I work: each principle is backed by an existing project. */
  principles: [
    {
      id: "grounded",
      title: { en: "Grounded, not guessed", fr: "Ancrée, pas devinée" },
      text: {
        en: "LLMs never compute or invent critical facts: deterministic engines, official sources and a verifier agent keep answers exact.",
        fr: "Les LLM ne calculent ni n’inventent les faits critiques : moteurs déterministes, sources officielles et agent vérificateur garantissent des réponses exactes.",
      },
    },
    {
      id: "measured",
      title: { en: "Measured, not assumed", fr: "Mesurée, pas supposée" },
      text: {
        en: "Models are evaluated beyond the test set — confidence calibration, statistical tests and real field data.",
        fr: "Les modèles sont évalués au-delà du jeu de test — calibration de la confiance, tests statistiques et vraies données de terrain.",
      },
    },
    {
      id: "human",
      title: { en: "Human in the loop", fr: "L’humain dans la boucle" },
      text: {
        en: "When the system is unsure, it asks: confirmation questions, human validation and safe fallbacks instead of risky answers.",
        fr: "Quand le système doute, il demande : questions de confirmation, validation humaine et solutions de repli plutôt qu’une réponse risquée.",
      },
    },
  ] satisfies Principle[],
};

export const experiences: Experience[] = [
  {
    id: "talan",
    company: "Talan",
    location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
    role: {
      en: "Data Science Intern (Generative AI)",
      fr: "Stagiaire Data Science (IA Générative)",
    },
    mission: { en: "AI Tax Assistant", fr: "Assistant Fiscal IA" },
    start: "2026-07",
    end: "2026-08",
    highlights: {
      en: [
        "Designed a 14-agent architecture in Python/FastAPI, orchestrated by a state machine, with a 100% deterministic tax-calculation engine isolated from the LLM layer (Mistral, Gemini).",
        "Built a legal-grounding RAG pipeline with embeddings (MongoDB, Pinecone) and official sources — Légifrance, BOFiP and INSEE — via MCP, plus a multilingual LangGraph document agent with OCR, translation, extraction and human-in-the-loop.",
        "Developed the frontend with React 19, TanStack Start and Tailwind CSS, with JWT authentication via httpOnly cookies and GDPR compliance.",
      ],
      fr: [
        "Conception d’une architecture multi-agents de 14 agents en Python/FastAPI, orchestrée par machine à états, avec un moteur de calcul fiscal 100% déterministe isolé de la couche LLM (Mistral, Gemini).",
        "Développement d’un pipeline RAG d’ancrage juridique avec embeddings (MongoDB, Pinecone) et sources officielles Légifrance, BOFiP et INSEE via MCP, ainsi que d’un agent documentaire multilingue LangGraph intégrant OCR, traduction, extraction et human-in-the-loop.",
        "Développement du frontend avec React 19, TanStack Start et Tailwind CSS, authentification JWT via cookies httpOnly et conformité RGPD.",
      ],
    },
    stack: ["Python", "FastAPI", "Mistral", "Gemini", "LangGraph", "MCP", "Pinecone", "MongoDB", "React 19", "TanStack Start", "Tailwind CSS"],
    projectId: "ai-tax-assistant",
  },
  {
    id: "bee-coders",
    company: "Bee Coders",
    location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
    role: { en: "Data Science Intern", fr: "Stagiaire Data Science" },
    mission: {
      en: "Drug Recommendation & Medical Chatbot",
      fr: "Recommandation de Médicaments et Chatbot Médical",
    },
    start: "2025-07",
    end: "2025-08",
    highlights: {
      en: [
        "Developed a hybrid drug-recommendation system based on efficacy, safety and user feedback, delivering personalized suggestions.",
        "Implemented a multilingual NLP pipeline: ClinicalBERT for medical context, Sentence-BERT for semantic similarity and MarianMT for real-time translation.",
        "Deployed a Flask REST API integrated with a Symfony 7.1 frontend, connecting users, the recommendation system and the chatbot.",
      ],
      fr: [
        "Développement d’un système hybride de recommandation de médicaments basé sur l’efficacité, la sécurité et les retours utilisateurs, fournissant des suggestions personnalisées.",
        "Implémentation d’un pipeline NLP multilingue : ClinicalBERT pour le contexte médical, Sentence-BERT pour la similarité sémantique et MarianMT pour la traduction en temps réel.",
        "Déploiement d’une API REST avec Flask intégrée à un frontend Symfony 7.1, reliant utilisateurs, système de recommandation et chatbot.",
      ],
    },
    stack: ["Python", "ClinicalBERT", "Sentence-BERT", "MarianMT", "Flask", "Symfony 7.1"],
    projectId: "drug-recommendation",
  },
  {
    id: "banque-de-tunisie",
    company: "Banque de Tunisie — Head Office",
    location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
    role: {
      en: "Business Intelligence Intern (End-of-Studies Project)",
      fr: "Stagiaire Business Intelligence (Projet de Fin d’Études)",
    },
    start: "2025-02",
    end: "2025-05",
    highlights: {
      en: [
        "Designed and implemented an HR analytics data warehouse fed by 5+ source systems, using dimensional modeling.",
        "Developed 15+ ETL workflows with Talend and MySQL, automating daily extraction from legacy systems and reducing manual processing time by 70%.",
        "Built interactive Power BI dashboards with 20+ KPIs for management, providing real-time tracking of workforce metrics and trends.",
        "Integrated machine-learning models for predictive HR analytics (turnover prediction, performance forecasting) with 82% precision.",
        "Developed a responsive web interface (HTML, CSS, JavaScript) giving department heads access to personalized reports.",
      ],
      fr: [
        "Conception et implémentation d’un entrepôt de données (data warehouse) pour l’analyse RH, alimenté par plus de 5 systèmes sources, selon une modélisation dimensionnelle.",
        "Développement de plus de 15 workflows ETL avec Talend et MySQL, automatisant l’extraction quotidienne depuis les systèmes legacy et réduisant de 70% le temps de traitement manuel.",
        "Création de tableaux de bord Power BI interactifs avec plus de 20 KPI pour la direction, offrant un suivi en temps réel des métriques et tendances du personnel.",
        "Intégration de modèles de machine learning pour l’analyse prédictive RH (prédiction du turnover, prévision des performances) avec 82% de précision.",
        "Développement d’une interface web responsive (HTML, CSS, JavaScript) donnant aux chefs de département l’accès à des rapports personnalisés.",
      ],
    },
    stack: ["Talend", "MySQL", "Power BI", "Machine Learning", "HTML", "CSS", "JavaScript"],
    projectId: "hr-data-warehouse",
  },
  {
    id: "3w-wit",
    company: "3W WIT Web Agency",
    location: { en: "Nabeul, Tunisia", fr: "Nabeul, Tunisie" },
    role: { en: "Web Development Intern", fr: "Stagiaire Développement Web" },
    start: "2023-07",
    end: "2023-08",
    highlights: {
      en: [
        "Designed and developed a responsive website with HTML5, CSS3, JavaScript and Bootstrap.",
        "Implemented backend features in PHP: form validation, database connection and content management.",
      ],
      fr: [
        "Conception et développement d’un site web responsive avec HTML5, CSS3, JavaScript et Bootstrap.",
        "Implémentation des fonctionnalités backend en PHP : validation de formulaires, connexion à la base de données et gestion de contenu.",
      ],
    },
    stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP"],
  },
];

/**
 * Problem statements are paraphrased from the CV titles and bullets.
 * `results` only contains outcomes the CV states; academic projects have
 * none yet — TODO: add measurable results where you have them.
 * Repos come from github.com/MaisseneJradi. TODO: add `links.demo` once deployed.
 *
 * Order matters: featured cards span half a row on desktop, the others a
 * third, so keep an even number of featured projects, listed first.
 */
export const projects: Project[] = [
  {
    id: "agria",
    title: { en: "AgrIA — AI Plant Doctor", fr: "AgrIA — Médecin des Plantes IA" },
    context: { en: "Research prototype · 2026", fr: "Prototype de recherche · 2026" },
    kind: "personal",
    tags: ["Computer Vision", "ML", "GenAI"],
    summary: {
      en: "Multi-agent system that diagnoses plant diseases and deficiencies from a photo and recommends only treatments approved in Tunisia.",
      fr: "Système multi-agents qui diagnostique maladies et carences des plantes sur photo et ne recommande que des traitements homologués en Tunisie.",
    },
    problem: {
      en: "Help Tunisian farmers find out what is wrong with a crop from a single photo — without ever recommending an unapproved product, a wrong dose or a treatment based on an uncertain diagnosis.",
      fr: "Aider les agriculteurs tunisiens à identifier le problème d’une culture à partir d’une seule photo — sans jamais recommander un produit non homologué, une mauvaise dose ou un traitement sur un diagnostic incertain.",
    },
    approach: {
      en: [
        "7 specialised agents orchestrated with LangGraph behind a FastAPI API: coordinator, linguistic, crop identification, diagnosis, phytosanitary, agronomist and verifier.",
        "EfficientNet-B0 models trained locally with PyTorch — router, 51 diseases, 9 deficiencies, 18 fruit classes, 14 crops — combined by a learned weighted vote, with a VLM as second opinion.",
        "Rigorous evaluation: confidence calibration (label smoothing, EMA, ECE), McNemar tests and leave-one-source-out on field photos.",
        "Robustness and explainability: background-bias analysis, leakage-free split, robustness to lighting, background and image quality, external PlantVillage → PlantDoc test, Grad-CAM heatmaps and comparison with vision-language models (CLIP, SigLIP, Qwen-VL).",
        "Treatments from the official Tunisian approved list via hybrid BM25 + bge-m3 retrieval; fertilisers and FAO-56 water needs from SoilGrids and Open-Meteo.",
        "No LLM writes the answer: every sentence is generated by code, and a verifier agent blocks any response that breaks one of 28 safety rules.",
        "Responsive React app answering in French or Arabic (RTL), understanding French, Arabic, Darija and Arabizi.",
      ],
      fr: [
        "7 agents spécialisés orchestrés avec LangGraph derrière une API FastAPI : coordinateur, linguistique, identification de la culture, diagnostic, phytosanitaire, agronome et vérificateur.",
        "Modèles EfficientNet-B0 entraînés en local avec PyTorch — routeur, 51 maladies, 9 carences, 18 classes de fruits, 14 cultures — combinés par un vote pondéré appris, avec un VLM en deuxième avis.",
        "Évaluation rigoureuse : calibration de la confiance (label smoothing, EMA, ECE), tests de McNemar et leave-one-source-out sur photos de terrain.",
        "Robustesse et explicabilité : analyse du biais d’arrière-plan, split sans fuite de données, robustesse à l’éclairage, au fond et à la qualité d’image, test externe PlantVillage → PlantDoc, cartes Grad-CAM et comparaison avec des modèles vision-langage (CLIP, SigLIP, Qwen-VL).",
        "Traitements issus de la liste officielle tunisienne via une recherche hybride BM25 + bge-m3 ; engrais et besoin en eau FAO-56 à partir de SoilGrids et Open-Meteo.",
        "Aucun LLM n’écrit la réponse : chaque phrase est produite par le code, et un agent vérificateur bloque toute réponse qui enfreint l’une des 28 règles de sécurité.",
        "Application React responsive répondant en français ou en arabe (RTL), comprenant le français, l’arabe, la darija et l’arabizi.",
      ],
    },
    stack: ["PyTorch", "EfficientNet", "Grad-CAM", "CLIP", "SigLIP", "Qwen-VL", "LangGraph", "FastAPI", "Python", "bge-m3", "BM25", "SQLite", "React", "TypeScript"],
    results: {
      en: [
        "99.4% test accuracy on 51 disease classes (lab photos)",
        "Field-photo disease accuracy raised from 52.9% to 82.8%",
        "89.2% correct crop on field photos with the ensemble + VLM",
        "Calibration error (ECE) cut from 0.14 to ~0.05",
        "117 automated tests",
      ],
      fr: [
        "99,4% de précision en test sur 51 classes de maladies (photos de laboratoire)",
        "Précision sur photos de terrain portée de 52,9% à 82,8%",
        "89,2% de cultures correctement identifiées sur le terrain avec la combinaison + VLM",
        "Erreur de calibration (ECE) réduite de 0,14 à ~0,05",
        "117 tests automatisés",
      ],
    },
    links: { repo: "https://github.com/MaisseneJradi/AgrIA" },
    featured: true,
  },
  {
    id: "ai-tax-assistant",
    title: { en: "AI Tax Assistant", fr: "Assistant Fiscal IA" },
    context: { en: "Internship · Talan · 2026", fr: "Stage · Talan · 2026" },
    kind: "professional",
    tags: ["GenAI", "NLP", "Web"],
    summary: {
      en: "A 14-agent generative-AI assistant with legal RAG grounding and a deterministic tax engine.",
      fr: "Un assistant d’IA générative à 14 agents, avec ancrage juridique RAG et moteur fiscal déterministe.",
    },
    problem: {
      en: "Build an AI tax assistant whose answers are grounded in official legal sources and whose tax calculations never depend on the LLM.",
      fr: "Concevoir un assistant fiscal IA dont les réponses s’appuient sur les sources juridiques officielles et dont les calculs fiscaux ne dépendent jamais du LLM.",
    },
    approach: {
      en: [
        "14-agent architecture in Python/FastAPI, orchestrated by a state machine.",
        "100% deterministic tax-calculation engine, isolated from the LLM layer (Mistral, Gemini).",
        "Legal-grounding RAG with embeddings (MongoDB, Pinecone) over Légifrance, BOFiP and INSEE via MCP.",
        "Multilingual LangGraph document agent: OCR, translation, extraction, human-in-the-loop.",
        "React 19 + TanStack Start frontend, JWT auth via httpOnly cookies, GDPR compliance.",
      ],
      fr: [
        "Architecture de 14 agents en Python/FastAPI, orchestrée par machine à états.",
        "Moteur de calcul fiscal 100% déterministe, isolé de la couche LLM (Mistral, Gemini).",
        "RAG d’ancrage juridique avec embeddings (MongoDB, Pinecone) sur Légifrance, BOFiP et INSEE via MCP.",
        "Agent documentaire multilingue LangGraph : OCR, traduction, extraction, human-in-the-loop.",
        "Frontend React 19 + TanStack Start, authentification JWT via cookies httpOnly, conformité RGPD.",
      ],
    },
    stack: ["Python", "FastAPI", "Mistral", "Gemini", "LangGraph", "MCP", "Pinecone", "MongoDB", "OCR", "React 19", "TanStack Start", "Tailwind CSS", "JWT"],
    results: {
      en: ["14 cooperating agents", "Tax computations fully deterministic"],
      fr: ["14 agents coopérants", "Calculs fiscaux entièrement déterministes"],
    },
    links: { repo: "https://github.com/MaisseneJradi/LedgerMind" },
    featured: true,
  },
  {
    id: "kidai",
    title: { en: "KidAI — Safe AI Assistant for Kids", fr: "KidAI — Assistant IA Sûr pour Enfants" },
    context: { en: "Academic team project · 2026", fr: "Projet académique en équipe · 2026" },
    kind: "academic",
    tags: ["GenAI", "NLP", "Web"],
    summary: {
      en: "Age-adapted generative-AI assistant for 6–14 year-olds, under parental control and grounded in the Tunisian school curriculum.",
      fr: "Assistant d’IA générative adapté à l’âge (6–14 ans), sous contrôle parental et ancré dans le programme scolaire tunisien.",
    },
    problem: {
      en: "Keep children safe with generative AI without blocking legitimate educational questions — adapt the answer instead of refusing it.",
      fr: "Protéger les enfants face à l’IA générative sans bloquer les questions éducatives légitimes — adapter la réponse plutôt que la refuser.",
    },
    approach: {
      en: [
        "Safety layer choosing one of 5 reactions per question: allow, rewrite, redirect, ask an adult (with a parent alert) or block.",
        "Age-adapted answers from a local open-source LLM (Qwen3 via Ollama).",
        "RAG over Tunisian national (CNP) textbooks: OCR, lesson-level chunking, bge-m3 embeddings and a Qdrant index.",
        "FastAPI + PostgreSQL backend with encrypted sensitive fields; React + Vite frontend with a parent space.",
        "French / Arabic dataset pipeline versioned with DVC, Prometheus + Grafana monitoring, GitHub Actions CI (pytest, Vitest, Playwright).",
      ],
      fr: [
        "Couche de sécurité choisissant l’une des 5 réactions pour chaque question : autoriser, reformuler, réorienter, demander un adulte (avec alerte parent) ou bloquer.",
        "Réponses adaptées à l’âge par un LLM open source local (Qwen3 via Ollama).",
        "RAG sur les manuels scolaires nationaux (CNP) : OCR, découpage par leçon, embeddings bge-m3 et index Qdrant.",
        "Backend FastAPI + PostgreSQL avec chiffrement des données sensibles ; frontend React + Vite avec espace parent.",
        "Pipeline de données français / arabe versionné avec DVC, monitoring Prometheus + Grafana, CI GitHub Actions (pytest, Vitest, Playwright).",
      ],
    },
    stack: ["Python", "FastAPI", "Ollama", "Qwen3", "Qdrant", "bge-m3", "PostgreSQL", "React", "Vite", "DVC", "Prometheus", "Grafana", "GitHub Actions"],
    results: { en: [], fr: [] }, // In progress.
    links: { repo: "https://github.com/MaisseneJradi/KidAI" },
    featured: true,
  },
  {
    id: "suspense-reader",
    title: {
      en: "Suspense Reader — Prosody Control with Reinforcement Learning",
      fr: "Suspense Reader — Contrôle de la Prosodie par Apprentissage par Renforcement",
    },
    context: { en: "Academic team project · 2026", fr: "Projet académique en équipe · 2026" },
    kind: "academic",
    tags: ["ML", "NLP"],
    summary: {
      en: "A Q-learning agent that learns how to read a story aloud — speech rate, pauses and voice style, sentence by sentence — to build suspense.",
      fr: "Un agent de Q-learning qui apprend à lire une histoire à voix haute — débit, pauses et style de voix, phrase par phrase — pour créer du suspense.",
    },
    problem: {
      en: "Speech synthesis pronounces words well but reads every sentence the same way. Teach a synthetic voice to slow down, whisper, pause and burst out like a storyteller — with no labelled “right reading” to learn from.",
      fr: "La synthèse vocale prononce bien les mots mais lit toutes les phrases de la même façon. Apprendre à une voix de synthèse à ralentir, chuchoter, marquer des silences et éclater comme un conteur — sans « bonne lecture » étiquetée.",
    },
    approach: {
      en: [
        "MDP formulation: the state combines tension (0–4), story position, tension trend and the previous action — 2,220 states × 36 actions (rate × pause × whispering / calm / intense).",
        "Tabular Q-learning with ε-greedy exploration, optimistic initialisation and synthetic tension arcs so the policy generalises to any text.",
        "Reward built from adequacy to ideal styles, an exact-match bonus and penalties for repetition and unjustified prosody jumps; optional listener feedback (👍/👎).",
        "Progressive prosody: smoothed pitch (Hz), rate and volume (dB), ramps within sentences and emphasis on key words, rendered as SSML and edge-tts audio.",
        "FastAPI web interface comparing the agent’s reading with a neutral one; pytest unit tests.",
      ],
      fr: [
        "Formalisation en MDP : l’état combine la tension (0–4), la position dans l’histoire, la tendance et l’action précédente — 2 220 états × 36 actions (débit × pause × chuchoté / calme / intense).",
        "Q-learning tabulaire avec exploration ε-greedy, initialisation optimiste et arcs de tension synthétiques pour que la politique se généralise à n’importe quel texte.",
        "Récompense fondée sur l’adéquation aux styles idéaux, un bonus de correspondance exacte et des pénalités de répétition et de saut de prosodie injustifié ; retour d’un auditeur en option (👍/👎).",
        "Prosodie progressive : lissage de la hauteur (Hz), du débit et du volume (dB), rampes à l’intérieur des phrases et emphase sur les mots clés, rendus en SSML et audio edge-tts.",
        "Interface web FastAPI comparant la lecture de l’agent à une lecture neutre ; tests unitaires pytest.",
      ],
    },
    stack: ["Python", "Q-learning", "Gymnasium", "NumPy", "SSML", "edge-tts", "FastAPI", "Matplotlib", "pytest"],
    results: {
      en: ["Reaches 99.6% of the optimal reward (+1.444 vs +1.450)", "Random policy: +0.12 · neutral reading: −0.32"],
      fr: ["Atteint 99,6% de la récompense optimale (+1,444 vs +1,450)", "Politique aléatoire : +0,12 · lecture neutre : −0,32"],
    },
    links: {},
    featured: true,
  },
  {
    id: "cyberbullying-detection",
    title: { en: "Multimodal Cyberbullying Detection", fr: "Détection Multimodale du Cyberharcèlement" },
    context: { en: "Academic project · MLOps · 2026", fr: "Projet académique · MLOps · 2026" },
    kind: "academic",
    tags: ["ML", "NLP", "Computer Vision"],
    summary: {
      en: "Text + image classification of social-media posts with multimodal fusion, compared architectures and MLflow experiment tracking.",
      fr: "Classification texte + image de publications sur les réseaux sociaux par fusion multimodale, avec comparaison d’architectures et suivi MLflow.",
    },
    problem: {
      en: "Detect cyberbullying in posts that mix text and images, and measure objectively what the image actually adds.",
      fr: "Détecter le cyberharcèlement dans des publications mêlant texte et image, et mesurer objectivement l’apport réel de l’image.",
    },
    approach: {
      en: [
        "Pretrained feature extractors: DistilBERT (mean pooling, 768-d) for text and ResNet50 (2048-d) for images.",
        "Concatenation fusion with a has-image indicator, so posts without an image are kept and “no image” is not confused with a neutral one.",
        "Text-only ablation with the same head, plus partial fine-tuning of the last two DistilBERT layers.",
        "Three architectures compared on the same test set, macro-F1 model selection on validation and a per-source bias analysis.",
        "Experiments tracked in MLflow; final model registered in the model registry.",
      ],
      fr: [
        "Extracteurs pré-entraînés : DistilBERT (mean pooling, 768 dimensions) pour le texte et ResNet50 (2048 dimensions) pour les images.",
        "Fusion par concaténation avec un indicateur de présence d’image : les publications sans image sont conservées et « image absente » n’est pas confondue avec une image neutre.",
        "Ablation texte seul avec la même tête, et fine-tuning partiel des deux dernières couches de DistilBERT.",
        "Trois architectures comparées sur le même jeu de test, choix du modèle par F1-macro en validation et analyse du biais par source.",
        "Expériences suivies dans MLflow ; modèle final enregistré dans le registre de modèles.",
      ],
    },
    stack: ["Python", "PyTorch", "Transformers", "DistilBERT", "ResNet50", "scikit-learn", "MLflow", "Pandas"],
    results: { en: [], fr: [] },
    links: {},
    featured: true,
  },
  {
    id: "drug-recommendation",
    title: {
      en: "Drug Recommendation & Medical Chatbot",
      fr: "Recommandation de Médicaments & Chatbot Médical",
    },
    context: { en: "Internship · Bee Coders · 2025", fr: "Stage · Bee Coders · 2025" },
    kind: "professional",
    tags: ["ML", "NLP", "Web"],
    summary: {
      en: "Hybrid medication recommender with a multilingual medical NLP pipeline and chatbot.",
      fr: "Recommandeur hybride de médicaments avec pipeline NLP médical multilingue et chatbot.",
    },
    problem: {
      en: "Recommend medications using efficacy, safety and user feedback, and connect users to a medical chatbot across languages.",
      fr: "Recommander des médicaments selon l’efficacité, la sécurité et les retours utilisateurs, et relier les utilisateurs à un chatbot médical multilingue.",
    },
    approach: {
      en: [
        "Hybrid recommendation system combining efficacy, safety and user feedback.",
        "ClinicalBERT for medical context, Sentence-BERT for semantic similarity.",
        "MarianMT for real-time translation.",
        "Flask REST API integrated with a Symfony 7.1 frontend.",
      ],
      fr: [
        "Système de recommandation hybride combinant efficacité, sécurité et retours utilisateurs.",
        "ClinicalBERT pour le contexte médical, Sentence-BERT pour la similarité sémantique.",
        "MarianMT pour la traduction en temps réel.",
        "API REST Flask intégrée à un frontend Symfony 7.1.",
      ],
    },
    stack: ["Python", "ClinicalBERT", "Sentence-BERT", "MarianMT", "Flask", "Symfony 7.1", "REST API"],
    results: {
      en: ["Personalized medication suggestions", "Real-time multilingual chatbot connected to the recommender"],
      fr: ["Suggestions de médicaments personnalisées", "Chatbot multilingue temps réel relié au recommandeur"],
    },
    links: {},
    featured: true,
  },
  {
    id: "hr-data-warehouse",
    title: { en: "HR Analytics Data Warehouse", fr: "Entrepôt de Données RH" },
    context: { en: "Internship · Banque de Tunisie · 2025", fr: "Stage · Banque de Tunisie · 2025" },
    kind: "professional",
    tags: ["BI", "Data Engineering", "ML"],
    summary: {
      en: "End-to-end HR BI: dimensional warehouse, automated ETL, Power BI KPIs and predictive models.",
      fr: "BI RH de bout en bout : entrepôt dimensionnel, ETL automatisé, KPI Power BI et modèles prédictifs.",
    },
    problem: {
      en: "Give HR management a consolidated, automated view of workforce data spread across 5+ legacy source systems.",
      fr: "Offrir à la direction RH une vue consolidée et automatisée des données du personnel réparties sur plus de 5 systèmes sources legacy.",
    },
    approach: {
      en: [
        "Dimensional data warehouse fed by 5+ source systems.",
        "15+ ETL workflows with Talend and MySQL automating daily extraction.",
        "Interactive Power BI dashboards with 20+ KPIs for management.",
        "ML models for turnover prediction and performance forecasting.",
        "Responsive web interface for department heads’ personalized reports.",
      ],
      fr: [
        "Entrepôt de données dimensionnel alimenté par plus de 5 systèmes sources.",
        "Plus de 15 workflows ETL avec Talend et MySQL automatisant l’extraction quotidienne.",
        "Tableaux de bord Power BI interactifs avec plus de 20 KPI pour la direction.",
        "Modèles de ML pour la prédiction du turnover et la prévision des performances.",
        "Interface web responsive pour les rapports personnalisés des chefs de département.",
      ],
    },
    stack: ["Talend", "MySQL", "Power BI", "Scikit-learn", "HTML", "CSS", "JavaScript"],
    results: {
      en: ["−70% manual processing time", "20+ KPIs tracked in real time", "82% precision on predictive HR models"],
      fr: ["−70% de temps de traitement manuel", "20+ KPI suivis en temps réel", "82% de précision sur les modèles RH prédictifs"],
    },
    links: {},
    featured: true,
  },
  {
    id: "industrial-sensors",
    title: {
      en: "Real-time Industrial Sensor Monitoring",
      fr: "Surveillance Temps Réel de Capteurs Industriels",
    },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["Big Data", "Data Engineering"],
    summary: {
      en: "Kafka + Spark Streaming pipeline with z-score anomaly detection and live dashboards.",
      fr: "Pipeline Kafka + Spark Streaming avec détection d’anomalies par z-score et dashboards temps réel.",
    },
    problem: {
      en: "Monitor an industrial sensor network (temperature, pressure, vibration) in real time and flag anomalies.",
      fr: "Surveiller en temps réel un réseau de capteurs industriels (température, pression, vibration) et signaler les anomalies.",
    },
    approach: {
      en: [
        "Streamed measurements with Kafka.",
        "Real-time processing with Spark Streaming.",
        "Z-score anomaly detection, storage on HDFS.",
        "Live visualization with Streamlit and Dash.",
      ],
      fr: [
        "Streaming des mesures avec Kafka.",
        "Traitement temps réel via Spark Streaming.",
        "Détection d’anomalies par z-score, stockage sur HDFS.",
        "Visualisation temps réel avec Streamlit et Dash.",
      ],
    },
    stack: ["Kafka", "Spark Streaming", "HDFS", "Streamlit", "Dash", "Python"],
    results: { en: [], fr: [] }, // TODO: add measurable results (throughput, latency…).
    links: {},
    featured: true,
  },
  {
    id: "cv-screening",
    title: {
      en: "Automated Job-Application Screening",
      fr: "Filtrage Automatique des Candidatures",
    },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["NLP", "GenAI"],
    summary: {
      en: "CV-to-job matching plus an LLM pre-screening chatbot that tailors questions to each candidate.",
      fr: "Matching CV / poste et chatbot LLM de présélection qui adapte ses questions à chaque profil.",
    },
    problem: {
      en: "Automatically screen applications against job requirements and pre-qualify candidates.",
      fr: "Filtrer automatiquement les candidatures selon les exigences du poste et présélectionner les candidats.",
    },
    approach: {
      en: [
        "Matching CVs against job requirements: skills, degrees, experience.",
        "Pre-screening chatbot generating questions adapted to each profile.",
      ],
      fr: [
        "Matching CV / exigences du poste : compétences, diplômes, expérience.",
        "Chatbot de présélection générant des questions adaptées au profil.",
      ],
    },
    stack: ["Python", "NLP", "LLM", "Chatbot"],
    results: { en: [], fr: [] }, // TODO
    links: {},
  },
  {
    id: "aws-three-tier",
    title: { en: "Three-tier App on AWS", fr: "Application 3-tiers sur AWS" },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["Cloud"],
    summary: {
      en: "Highly available three-tier deployment with Auto Scaling, ALB, Multi-AZ RDS and CloudFront.",
      fr: "Déploiement 3-tiers haute disponibilité avec Auto Scaling, ALB, RDS Multi-AZ et CloudFront.",
    },
    problem: {
      en: "Deploy a three-tier application on AWS with high availability, secure delivery and monitoring.",
      fr: "Déployer une application 3-tiers sur AWS en haute disponibilité, avec diffusion sécurisée et supervision.",
    },
    approach: {
      en: [
        "VPC networking, Auto Scaling Groups and an Application Load Balancer.",
        "RDS Multi-AZ database.",
        "CloudFront CDN and S3 for static assets.",
        "CloudWatch monitoring, SSL/TLS via ACM.",
      ],
      fr: [
        "Réseau VPC, Auto Scaling Groups et Application Load Balancer.",
        "Base de données RDS Multi-AZ.",
        "CDN CloudFront et S3 pour les ressources statiques.",
        "Supervision CloudWatch, SSL/TLS via ACM.",
      ],
    },
    stack: ["AWS", "VPC", "EC2", "RDS", "S3", "CloudFront", "CloudWatch", "ACM"],
    results: { en: [], fr: [] }, // TODO
    links: {},
  },
  {
    id: "hadoop-cluster",
    title: { en: "High-Availability Hadoop Cluster", fr: "Cluster Hadoop Haute Disponibilité" },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["Big Data"],
    summary: {
      en: "5-node Hadoop 3.3.2 cluster with HDFS & YARN high availability and ZooKeeper failover.",
      fr: "Cluster Hadoop 3.3.2 de 5 nœuds avec haute disponibilité HDFS & YARN et basculement ZooKeeper.",
    },
    problem: {
      en: "Build a multi-node Hadoop cluster that keeps running when a master node fails.",
      fr: "Construire un cluster Hadoop multi-nœuds qui reste opérationnel en cas de panne d’un nœud maître.",
    },
    approach: {
      en: [
        "5-node cluster with HDFS and YARN high availability.",
        "ZooKeeper coordination and automatic failover.",
        "SSH key authentication and network segmentation.",
        "Validation with MapReduce jobs.",
      ],
      fr: [
        "Cluster de 5 nœuds avec haute disponibilité HDFS et YARN.",
        "Coordination ZooKeeper et basculement automatique.",
        "Authentification par clés SSH et segmentation réseau.",
        "Validation par des jobs MapReduce.",
      ],
    },
    stack: ["Hadoop 3.3.2", "HDFS", "YARN", "ZooKeeper", "MapReduce", "Linux"],
    results: {
      en: ["5 nodes with automatic failover", "Validated with MapReduce jobs"],
      fr: ["5 nœuds avec basculement automatique", "Validé par des jobs MapReduce"],
    },
    links: {},
  },
  {
    id: "cicd-events",
    title: { en: "CI/CD Pipeline for an Event App", fr: "Pipeline CI/CD — Gestion d’Événements" },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["DevOps"],
    summary: {
      en: "Jenkins pipeline with tests, SonarQube quality gates, Nexus artifacts, Docker and monitoring.",
      fr: "Pipeline Jenkins avec tests, qualité SonarQube, artefacts Nexus, Docker et monitoring.",
    },
    problem: {
      en: "Automate testing, quality analysis, packaging and deployment of a Spring Boot event-management application.",
      fr: "Automatiser les tests, l’analyse qualité, le packaging et le déploiement d’une application Spring Boot de gestion d’événements.",
    },
    approach: {
      en: [
        "Jenkins pipeline with unit tests (JUnit, Mockito).",
        "SonarQube quality analysis and Nexus artifact management.",
        "Docker containerization, deployment with Docker Compose.",
        "Monitoring with Prometheus and Grafana.",
      ],
      fr: [
        "Pipeline Jenkins avec tests unitaires (JUnit, Mockito).",
        "Analyse qualité SonarQube et gestion des artefacts Nexus.",
        "Conteneurisation Docker, déploiement via Docker Compose.",
        "Monitoring avec Prometheus et Grafana.",
      ],
    },
    stack: ["Jenkins", "Spring Boot", "JUnit", "Mockito", "SonarQube", "Nexus", "Docker", "Docker Compose", "Prometheus", "Grafana"],
    results: { en: [], fr: [] }, // TODO
    links: { repo: "https://github.com/MaisseneJradi/projet_devops" },
  },
  {
    id: "ecommerce",
    title: { en: "E-commerce Platform", fr: "Plateforme E-commerce" },
    context: { en: "Personal project", fr: "Projet personnel" },
    kind: "personal",
    tags: ["Web", "Cloud"],
    summary: {
      en: "Django storefront with catalog, cart, orders and authentication, deployed on AWS.",
      fr: "Boutique Django avec catalogue, panier, commandes et authentification, déployée sur AWS.",
    },
    problem: {
      en: "Build and deploy a complete online store.",
      fr: "Concevoir et déployer une boutique en ligne complète.",
    },
    approach: {
      en: ["Catalog, cart, orders and authentication.", "Deployment on AWS."],
      fr: ["Catalogue, panier, commandes et authentification.", "Déploiement sur AWS."],
    },
    stack: ["Django", "Bootstrap", "AWS"],
    results: { en: [], fr: [] }, // TODO
    links: {},
  },
  {
    id: "movie-app",
    title: { en: "Movie Management App", fr: "Application de Gestion de Films" },
    context: { en: "Academic project", fr: "Projet académique" },
    kind: "academic",
    tags: ["Web"],
    summary: {
      en: "Firebase app on the TMDB API with playlists, an admin area and preference-based matching.",
      fr: "Application Firebase sur l’API TMDB avec playlists, espace administrateur et matching par préférences.",
    },
    problem: {
      en: "Let users organize movies and discover titles that match their preferences.",
      fr: "Permettre aux utilisateurs d’organiser leurs films et de découvrir des titres selon leurs préférences.",
    },
    approach: {
      en: ["Playlists and an administrator area.", "Preference-based matching on TMDB data."],
      fr: ["Playlists et espace administrateur.", "Matching par préférences sur les données TMDB."],
    },
    stack: ["Firebase", "TMDB API"],
    results: { en: [], fr: [] }, // TODO
    links: {},
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: { en: "Languages", fr: "Langages" },
    items: ["Python", "SQL", "R", "Java", "JavaScript", "PHP", "Dart (Flutter)"],
  },
  {
    id: "genai",
    label: { en: "Generative AI & LLMs", fr: "IA Générative et LLM" },
    items: ["LLMs (Mistral, Gemini, Qwen3)", "Local LLMs (Ollama)", "Vision-language models (CLIP, SigLIP, Qwen-VL)", "RAG", "Multi-agent systems", "LangGraph", "MCP (Model Context Protocol)", "Embeddings (bge-m3)", "Vector DBs (Pinecone, Qdrant, MongoDB)", "OCR", "Human-in-the-loop"],
  },
  {
    id: "ml-dl",
    label: { en: "Machine Learning & Deep Learning", fr: "Machine Learning et Deep Learning" },
    items: ["PyTorch", "Scikit-learn", "Pandas", "NumPy", "Supervised & unsupervised learning", "Neural networks (MLP, CNN)", "Transfer learning (EfficientNet, ResNet)", "Feature engineering", "Model evaluation & calibration", "Interpretability (Grad-CAM, SHAP)", "Reinforcement learning (Q-learning)", "Multimodal fusion (text + image)", "Federated Learning (Flower)", "Time series (ECG, anomaly detection)", "Computer vision (image classification, OpenCV)", "MLflow"],
  },
  {
    id: "nlp",
    label: { en: "NLP", fr: "NLP" },
    items: ["Transformers (BERT, DistilBERT)", "ClinicalBERT", "Sentence-BERT", "MarianMT", "Semantic similarity", "Machine translation", "Chatbots", "Text-to-speech & prosody (SSML)"],
  },
  {
    id: "stats",
    label: { en: "Statistics & Probability", fr: "Statistiques et Probabilités" },
    items: ["Descriptive & inferential statistics", "Probability distributions", "Estimation & confidence intervals", "Linear & logistic regression", "Multivariate analysis (PCA, CA)", "Sampling", "Statsmodels"],
  },
  {
    id: "data-eng",
    label: { en: "Data Engineering & Big Data", fr: "Data Engineering et Big Data" },
    items: ["ETL (Talend, SSIS)", "Data warehousing", "Dimensional modeling", "Apache Spark", "Spark Streaming", "Kafka", "Hadoop (HDFS, YARN)", "MySQL", "SQL Server", "PostgreSQL", "MongoDB", "Firebase", "DVC"],
  },
  {
    id: "bi",
    label: { en: "Business Intelligence", fr: "Business Intelligence" },
    items: ["Power BI (DAX, Power Query)", "Data visualization", "Dashboards", "KPIs", "Streamlit", "Dash"],
  },
  {
    id: "cloud-devops",
    label: { en: "Cloud & DevOps", fr: "Cloud et DevOps" },
    items: ["AWS (EC2, RDS, S3, VPC, CloudFront, CloudWatch, Auto Scaling, Load Balancer)", "Docker", "Docker Compose", "Jenkins", "GitHub Actions", "CI/CD", "SonarQube", "Nexus", "Prometheus", "Grafana", "Git", "Linux", "Automated testing (JUnit, Mockito, pytest, Playwright)"],
  },
  {
    id: "web",
    label: { en: "Web Development", fr: "Développement Web" },
    items: ["FastAPI", "Flask", "Django", "Spring Boot", "Symfony 7.1", "React", "TanStack Start", "Tailwind CSS", "HTML5", "CSS3", "Bootstrap", "REST APIs", "JWT"],
  },
  {
    id: "nocode",
    label: { en: "No-Code & Automation", fr: "No-Code et Automatisation" },
    items: ["n8n", "Make", "Airtable", "Tally Forms", "Slack"],
  },
];

export const education: Education[] = [
  {
    id: "fst",
    school: "Faculté des Sciences de Tunis (FST)",
    shortName: "FST",
    location: { en: "El Manar, Tunisia", fr: "El Manar, Tunisie" },
    degree: { en: "Engineering Degree in Data Science", fr: "Diplôme d’Ingénieur en Data Science" },
    note: { en: "3rd (final) year", fr: "3e année" },
    start: "2024",
    end: null,
  },
  {
    id: "isi",
    school: "Institut Supérieur d’Informatique (ISI Ariana)",
    shortName: "ISI Ariana",
    location: { en: "Ariana, Tunisia", fr: "Ariana, Tunisie" },
    degree: { en: "Bachelor’s in Computer Science", fr: "Licence en sciences de l’informatique" },
    start: "2021",
    end: "2024",
  },
];

// TODO: add `url` (credential links) where available.
export const certifications: Certification[] = [
  { id: "nvidia-llm-prompt", name: "Building LLM Applications With Prompt Engineering", issuer: "NVIDIA", year: "2026" },
  { id: "nvidia-predictive-maintenance", name: "Applications of AI for Predictive Maintenance", issuer: "NVIDIA", year: "2026" },
  {
    id: "nvidia-dl",
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    year: "2025",
    url: "https://learn.nvidia.com/certificates?id=ey13U3D0RKeTLl7XmBIimg",
  },
  { id: "aws-cloud", name: "AWS Academy Cloud Foundations", issuer: "AWS Academy", year: "2025" },
  { id: "cdoss-spark", name: "Big Data Machine Learning with Apache Spark", issuer: "CDOSS", year: "2025" },
  // TODO: verify issuer (CV line groups it with CDOSS).
  { id: "hadoop-admin", name: "Hadoop Cluster Installation and Administration", issuer: "CDOSS", year: "2025" },
  { id: "ms-office", name: "Microsoft Office", issuer: "Microsoft", year: "2023" },
];

export const languages: Language[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
  { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "Professional", fr: "Professionnel" } },
  { name: { en: "German", fr: "Allemand" }, level: { en: "Intermediate", fr: "Intermédiaire" } },
];

export const softSkills: Localized<string[]> = {
  en: ["Problem solving", "Technical communication", "Teamwork", "Project management", "Adaptability"],
  fr: ["Résolution de problèmes", "Communication technique", "Travail en équipe", "Gestion de projets", "Adaptabilité"],
};

/* -------------------------------------------------------------------------- */
/*                                  UI strings                                */
/* -------------------------------------------------------------------------- */

export const ui = {
  nav: {
    about: { en: "About", fr: "À propos" },
    experience: { en: "Experience", fr: "Expérience" },
    projects: { en: "Projects", fr: "Projets" },
    skills: { en: "Skills", fr: "Compétences" },
    education: { en: "Education", fr: "Formation" },
    contact: { en: "Contact", fr: "Contact" },
  },
  hero: {
    viewProjects: { en: "View projects", fr: "Voir les projets" },
    downloadCv: { en: "Download CV", fr: "Télécharger le CV" },
    scroll: { en: "Scroll", fr: "Défiler" },
    available: { en: "Open to PFE internships · Feb 2027", fr: "Disponible pour un PFE · fév. 2027" },
  },
  about: {
    title: { en: "About", fr: "À propos" },
    strengths: { en: "From data to AI, end to end", fr: "De la donnée à l’IA, de bout en bout" },
    principles: { en: "How I work", fr: "Ma façon de travailler" },
    languages: { en: "Languages", fr: "Langues" },
    softSkills: { en: "Soft skills", fr: "Soft skills" },
  },
  experience: {
    title: { en: "Experience", fr: "Expérience" },
    seeProject: { en: "See project details", fr: "Voir le projet" },
    showMore: { en: "Show more", fr: "Voir plus" },
    showLess: { en: "Show less", fr: "Voir moins" },
  },
  projects: {
    title: { en: "Selected projects", fr: "Projets sélectionnés" },
    all: { en: "All", fr: "Tous" },
    filterLabel: { en: "Filter projects by tag", fr: "Filtrer les projets par thème" },
    problem: { en: "Problem", fr: "Problème" },
    approach: { en: "Approach", fr: "Approche" },
    stack: { en: "Stack", fr: "Stack" },
    results: { en: "Results", fr: "Résultats" },
    repo: { en: "Source code", fr: "Code source" },
    code: { en: "Code", fr: "Code" },
    demo: { en: "Live demo", fr: "Démo" },
    open: { en: "Open details", fr: "Voir le détail" },
    close: { en: "Close", fr: "Fermer" },
    showAll: { en: "Show all projects", fr: "Voir tous les projets" },
    showLess: { en: "Show fewer projects", fr: "Voir moins de projets" },
  },
  skills: { title: { en: "Skills", fr: "Compétences" } },
  education: {
    title: { en: "Education & certifications", fr: "Formation & certifications" },
    certifications: { en: "Certifications", fr: "Certifications" },
    present: { en: "Present", fr: "Présent" },
  },
  contact: {
    title: { en: "Let’s talk", fr: "Parlons-en" },
    intro: {
      en: "Recruiting for an AI internship starting February 2027? I’d love to hear from you.",
      fr: "Vous recrutez pour un stage en IA à partir de février 2027 ? Je serais ravie d’échanger.",
    },
    name: { en: "Name", fr: "Nom" },
    email: { en: "Email", fr: "Email" },
    message: { en: "Message", fr: "Message" },
    send: { en: "Send message", fr: "Envoyer" },
    copyEmail: { en: "Copy email", fr: "Copier l’email" },
    copied: { en: "Email copied", fr: "Email copié" },
    errors: {
      name: { en: "Please enter your name.", fr: "Veuillez indiquer votre nom." },
      email: { en: "Please enter a valid email.", fr: "Veuillez indiquer un email valide." },
      message: { en: "Message should be at least 10 characters.", fr: "Le message doit contenir au moins 10 caractères." },
    },
    mailtoNote: {
      en: "This opens your email client with the message prefilled.",
      fr: "Votre client mail s’ouvrira avec le message prérempli.",
    },
    subject: { en: "Portfolio contact", fr: "Contact portfolio" },
    sending: { en: "Sending…", fr: "Envoi…" },
    sent: { en: "Thanks — your message has been sent.", fr: "Merci — votre message a bien été envoyé." },
    failed: {
      en: "Sending failed. Your email client will open instead.",
      fr: "L’envoi a échoué. Votre client mail va s’ouvrir.",
    },
    labels: {
      email: { en: "Email", fr: "Email" },
      linkedin: { en: "LinkedIn", fr: "LinkedIn" },
      github: { en: "GitHub", fr: "GitHub" },
      phone: { en: "Phone", fr: "Téléphone" },
      location: { en: "Location", fr: "Localisation" },
    },
  },
  command: {
    trigger: { en: "Search the site…", fr: "Rechercher sur le site…" },
    title: { en: "Command palette", fr: "Palette de commandes" },
    placeholder: { en: "Search projects, skills, experience…", fr: "Rechercher projets, compétences, expériences…" },
    sections: { en: "Sections", fr: "Sections" },
    actions: { en: "Actions", fr: "Actions" },
    links: { en: "Links", fr: "Liens" },
    toggleTheme: { en: "Toggle theme", fr: "Changer de thème" },
    switchLanguage: { en: "Passer en français", fr: "Switch to English" },
    openLinkedIn: { en: "Open LinkedIn", fr: "Ouvrir LinkedIn" },
    openGitHub: { en: "Open GitHub", fr: "Ouvrir GitHub" },
    empty: { en: "No results.", fr: "Aucun résultat." },
  },
  a11y: {
    skipToContent: { en: "Skip to content", fr: "Aller au contenu" },
    openMenu: { en: "Open menu", fr: "Ouvrir le menu" },
    closeMenu: { en: "Close menu", fr: "Fermer le menu" },
    toggleTheme: { en: "Toggle dark mode", fr: "Basculer le mode sombre" },
    switchLanguage: { en: "Switch language to French", fr: "Passer le site en anglais" },
    primaryNav: { en: "Primary", fr: "Principale" },
    backToTop: { en: "Back to top", fr: "Retour en haut" },
  },
  footer: {
    builtWith: { en: "Built with Next.js, Tailwind CSS and Framer Motion.", fr: "Réalisé avec Next.js, Tailwind CSS et Framer Motion." },
  },
} as const;
