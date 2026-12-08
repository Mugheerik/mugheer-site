export type SkillTone = "current" | "supporting";

export interface SkillCategory {
  id: string;
  figure: string;
  title: string;
  label: string;
  tone?: SkillTone;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    figure: "01",
    title: "Programming & Query Languages",
    label: "Core",
    tone: "current",
    items: ["Python", "SQL", "TypeScript", "JavaScript"],
  },
  {
    id: "backend",
    figure: "02",
    title: "Backend Systems & APIs",
    label: "Project Experience",
    tone: "current",
    items: ["FastAPI", "Flask", "REST API Design", "SQLAlchemy", "Pydantic", "Alembic", "JWT Authentication", "Role-Based Access Control", "Multi-Tenant Authorization"],
  },
  {
    id: "data-platforms",
    figure: "03",
    title: "Data Platforms & Pipelines",
    label: "Project Experience",
    tone: "current",
    items: ["API Ingestion", "ETL / ELT", "Data Validation", "Incremental Processing", "Data Quality", "Pipeline Monitoring", "dbt", "Pandas"],
  },
  {
    id: "databases",
    figure: "04",
    title: "Databases & Caching",
    label: "Applied",
    tone: "current",
    items: ["PostgreSQL", "Redis", "Relational Modeling", "Database Migrations", "Cloud Firestore", "Firebase Authentication", "Firebase Storage"],
  },
  {
    id: "ai-integration",
    figure: "05",
    title: "AI & Application Integration",
    label: "Applied Integration",
    tone: "supporting",
    items: ["Google Gemini API", "Asynchronous Processing", "AI-Assisted Document Analysis", "Video-to-Text Summarization Integration", "External API Integration"],
  },
  {
    id: "analytics",
    figure: "06",
    title: "Analytics & Visualization",
    label: "Applied",
    tone: "supporting",
    items: ["Power BI", "DAX", "Power Query", "Dimensional Modeling", "Plotly", "Streamlit"],
  },
  {
    id: "delivery",
    figure: "07",
    title: "Frontend, Testing & Delivery",
    label: "Supporting",
    tone: "supporting",
    items: ["React", "Next.js", "React Native", "pytest", "HTTPX", "Ruff", "Docker", "GitHub Actions", "Linux"],
  },
];
