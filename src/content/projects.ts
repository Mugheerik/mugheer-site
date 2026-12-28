export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  note?: string;
}

export const featuredProjects: Project[] = [
  {
    id: "envirotrack",
    name: "EnviroTrack",
    tagline: "Data-Intensive Environmental Platform",
    description:
      "An end-to-end environmental data application that ingests forecast data from Open-Meteo, preserves raw responses, validates and normalizes hourly records, and loads structured data into PostgreSQL. A deployed dashboard presents pipeline outputs, freshness, and data-quality information.",
    tech: ["Python", "SQL", "PostgreSQL", "Open-Meteo API", "Pandas", "Streamlit", "Plotly", "Docker", "pytest"],
    features: [
      "Raw JSON snapshots for traceability and reproducibility",
      "Validation and normalization of hourly forecast records",
      "Idempotent incremental PostgreSQL upserts",
      "Pipeline-run tracking, data-quality metrics, and freshness checks",
      "Request timeouts, retry handling, and automated tests",
      "Hosted PostgreSQL database and deployed Streamlit dashboard",
      "Scheduled ingestion using Windows Task Scheduler",
    ],
    github: "https://github.com/Mugheerik/EnviroTrack",
    demo: "https://envirotrack-abbottabad.streamlit.app/",
  },
  {
    id: "customer360",
    name: "Customer360",
    tagline: "Full-Stack Customer Management Platform",
    description:
      "A full-stack customer management application built as a modular monolith, with a FastAPI backend, React/TypeScript frontend, and PostgreSQL persistence for customer records, notes, tasks, and activity history.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy", "Alembic", "Docker"],
    features: [
      "Layered backend components and explicit REST API contracts",
      "React and TypeScript application interface",
      "JWT authentication and role-based authorization",
      "Relational persistence, migrations, and transaction handling",
      "Automated tests, Docker Compose, and GitHub Actions CI",
    ],
    github: "https://github.com/Mugheerik/customer360-platform",
  },
  {
    id: "teamflow",
    name: "TeamFlow",
    tagline: "Multi-Tenant Backend Platform",
    description:
      "A backend API for organizations, memberships, projects, and tasks, focused on organization-scoped resources and secure server-side authorization.",
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "pytest", "Docker"],
    features: [
      "Owner, Admin, and Member authorization roles",
      "Tenant-aware data access, database constraints, and indexes",
      "Cross-tenant security tests and GitHub Actions CI",
    ],
    github: "https://github.com/Mugheerik/TeamFlow",
  },
];

export const secondaryProjects: Project[] = [
  {
    id: "doc-service",
    name: "Doc Service",
    tagline: "AI-Assisted Document Processing",
    description:
      "A full-stack application for authenticated PDF, DOCX, and TXT uploads, asynchronous processing, text extraction, status tracking, and Gemini-powered document analysis.",
    tech: ["Python", "FastAPI", "Next.js", "React", "TypeScript", "PostgreSQL", "Gemini API", "Docker Compose"],
    features: [
      "Authenticated document uploads and text extraction",
      "Asynchronous Gemini API analysis with persisted processing results",
      "JWT authentication and user-level document ownership",
      "Failure-status handling, migrations, health checks, and automated tests",
      "Docker Compose development and GitHub Actions CI",
    ],
    github: "https://github.com/Mugheerik/doc-service",
    note: "Runs locally; no public demo is available.",
  },
  {
    id: "linkvault",
    name: "LinkVault",
    tagline: "Backend Service & Caching",
    description:
      "An authenticated URL-shortening service with PostgreSQL persistence, Redis caching, rate limiting, link expiration, public redirects, and click analytics.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Docker", "GitHub Actions"],
    features: [
      "Authenticated URL management, ownership, and expiration",
      "Redis redirect caching with PostgreSQL as the source of truth",
      "Rate limiting, cache-failure fallback, and automated tests",
    ],
    github: "https://github.com/Mugheerik/LinkVault",
  },
  {
    id: "news-broadcast",
    name: "News Broadcast Updates",
    tagline: "Final-Year Mobile Application",
    description:
      "A community-driven local news application developed as a three-member university project, with community submissions, administrator moderation, Firebase services, and AI-assisted video summarization.",
    tech: ["React Native", "Expo", "Firebase Authentication", "Cloud Firestore", "Firebase Storage", "Python", "Flask"],
    features: [
      "Community-submitted local news with text, image, and video content",
      "Administrator review, approval, and rejection workflow",
      "Firebase-backed application services",
      "AI-assisted video-to-text summarization through a Python/Flask service",
    ],
    github: "https://github.com/Mugheerik/newsbroadcast",
  },
  {
    id: "saas-funnel-analytics",
    name: "SaaS Funnel & Revenue Analytics",
    tagline: "Analytics Engineering",
    description:
      "An analytics project focused on subscription performance, revenue, customer activity, churn, and funnel conversion.",
    tech: ["Python", "SQL", "PostgreSQL", "dbt", "Power BI"],
    features: [
      "Fact and dimension models for subscription and customer activity",
      "Metrics including MRR, revenue growth, active customers, ARPU, and churn",
      "Funnel conversion and business KPI reporting",
    ],
    github: "https://github.com/Mugheerik/saas-funnel-analytics",
  },
  {
    id: "healthcare-analytics",
    name: "Healthcare Analytics Platform",
    tagline: "Analytics Engineering & BI",
    description:
      "A healthcare analytics workflow combining Python-based data preparation, PostgreSQL, dbt transformations, dimensional modeling, and Power BI reporting.",
    tech: ["Python", "Pandas", "PostgreSQL", "SQL", "dbt", "Power BI", "DAX"],
    features: [
      "Fact and dimension models for admissions, patients, hospitals, and dates",
      "Analysis of admissions, length of stay, billing, and patient-related KPIs",
    ],
    github: "https://github.com/Mugheerik/Healthcare-data-Analytics",
  },
  {
    id: "stock-market-pipeline",
    name: "Stock Market Analytics Pipeline",
    tagline: "Data Transformation & Reporting",
    description:
      "A workflow that prepares and models financial-market datasets for analysis, using Python, PostgreSQL, dbt, SQL, and Power BI.",
    tech: ["Python", "SQL", "PostgreSQL", "dbt", "Power BI"],
    features: [
      "Python-based data preparation and structured PostgreSQL storage",
      "dbt transformations for analytical outputs",
      "Stock summaries and sector-level aggregates",
      "Power BI dashboards for stock and sector performance",
    ],
    github: "https://github.com/Mugheerik/stock-insights-dashboard",
  },
];
