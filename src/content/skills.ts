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
    id: "full-stack",
    figure: "02",
    title: "Full-Stack Application Development",
    label: "Project Experience",
    tone: "current",
    items: ["React", "Next.js", "REST APIs", "Frontend Integration", "Application State", "Form Validation"],
  },
  {
    id: "backend",
    figure: "03",
    title: "Backend Systems & APIs",
    label: "Project Experience",
    tone: "current",
    items: ["FastAPI", "Flask", "SQLAlchemy", "Pydantic", "Alembic", "JWT Authentication", "Role-Based Access Control", "Multi-Tenant Authorization"],
  },
  {
    id: "data-platforms",
    figure: "04",
    title: "Data-Intensive Systems",
    label: "Project Experience",
    tone: "current",
    items: ["API Ingestion", "ETL / ELT", "Data Validation", "Incremental Processing", "Data Quality", "Pipeline Monitoring", "dbt", "Pandas"],
  },
  {
    id: "databases",
    figure: "05",
    title: "Databases & Caching",
    label: "Applied",
    tone: "current",
    items: ["PostgreSQL", "Redis", "Relational Modeling", "Database Migrations", "Cloud Firestore", "Firebase Authentication", "Firebase Storage"],
  },
  {
    id: "quality-delivery",
    figure: "06",
    title: "Engineering Quality & Delivery",
    label: "Applied",
    tone: "supporting",
    items: ["pytest", "HTTPX", "Ruff", "Docker", "Docker Compose", "GitHub Actions", "Linux", "Git"],
  },
  {
    id: "integration-analytics",
    figure: "07",
    title: "Integration, Analytics & Visualization",
    label: "Supporting",
    tone: "supporting",
    items: ["Google Gemini API", "External API Integration", "Asynchronous Processing", "Power BI", "DAX", "Power Query", "Dimensional Modeling", "Plotly", "Streamlit"],
  },
];
