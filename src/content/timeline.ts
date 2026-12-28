export interface TimelineStage {
  label: string;
  status: "current" | "developing" | "direction";
}

export const careerStages: TimelineStage[] = [
  { label: "Full-Stack Software Engineering & Data-Intensive Applications", status: "current" },
  { label: "Reliable Backend & Data Platform Systems", status: "developing" },
  { label: "Distributed Systems & Platform Engineering", status: "direction" },
  { label: "Software Architecture for Intelligent Platforms", status: "direction" },
];

export interface LabArea {
  title: string;
  description: string;
}

export const labAreas: LabArea[] = [
  { title: "Full-Stack Applications", description: "Frontend interfaces, backend APIs, application workflows, and integration across the stack." },
  { title: "Backend Systems", description: "API boundaries, relational persistence, authentication, authorization, and maintainable service design." },
  { title: "Data-Intensive Systems", description: "Ingestion, transformation, validation, incremental processing, and trustworthy data delivery." },
  { title: "Data & System Reliability", description: "Freshness, observability, failure handling, repeatable execution, and operational quality." },
  { title: "Distributed Systems", description: "Developing a deeper understanding of coordination, scalability, resilience, and distributed data infrastructure." },
  { title: "Platform Architecture", description: "Evaluating architecture choices against real requirements, complexity, reliability, and long-term change." },
];
