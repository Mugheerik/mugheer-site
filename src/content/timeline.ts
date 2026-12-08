export interface TimelineStage {
  label: string;
  status: "current" | "developing" | "direction";
}

export const careerStages: TimelineStage[] = [
  { label: "Software Engineering: Backend & Data-Intensive Applications", status: "current" },
  { label: "Reliable Data Platforms & Backend Systems", status: "developing" },
  { label: "Distributed Systems & Platform Engineering", status: "direction" },
  { label: "Intelligent Software Systems Architecture", status: "direction" },
];

export interface LabArea {
  title: string;
  description: string;
}

export const labAreas: LabArea[] = [
  { title: "Backend Systems", description: "API boundaries, relational persistence, authentication, authorization, and maintainable service design." },
  { title: "Data Platforms", description: "Ingestion, transformation, validation, incremental processing, and trustworthy data delivery." },
  { title: "Data Reliability", description: "Freshness, observability, failure handling, repeatable execution, and operational quality." },
  { title: "Distributed Systems", description: "Developing a deeper understanding of coordination, scalability, resilience, and distributed data infrastructure." },
  { title: "AI Application Integration", description: "Integrating model APIs and asynchronous AI workflows into useful, secure software applications." },
  { title: "System Architecture", description: "Evaluating architecture choices against real requirements, complexity, reliability, and long-term change." },
];
