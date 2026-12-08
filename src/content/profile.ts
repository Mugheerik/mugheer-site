export const profile = {
  name: "Mugheer Islam Khattak",
  role: "Software Engineer | Data Platforms • Backend Systems • AI Integration",
  location: "Abbottabad, Pakistan",
  email: "mugheer.ik1@gmail.com",
  github: "https://github.com/Mugheerik",
  linkedin: "https://www.linkedin.com/in/mugheer-islam-khattak-7a1ab831b/",
  portfolio: "https://mugheer-site.vercel.app/",
  resumePath: "/Mugheer_Islam_Khattak_Master_CV.pdf",
};

export const hero = {
  supportingText:
    "I build data-intensive software systems: Python backend services, database-backed applications, reliable data pipelines, and AI-enabled workflows.",
  secondaryText:
    "My project work spans API design, PostgreSQL data modeling, authentication and authorization, multi-tenant access control, Redis caching, asynchronous processing, automated testing, Docker, and application delivery.",
  primaryCta: { label: "Explore Projects", href: "#work" },
  secondaryCtas: [
    { label: "Download CV", href: profile.resumePath },
    { label: "GitHub", href: "https://github.com/Mugheerik" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mugheer-islam-khattak-7a1ab831b/" },
  ],
};

export const about = {
  paragraphs: [
    "I graduated with a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus, in 2025. My work brings together backend software engineering, data platforms, databases, and practical AI integration, with an emphasis on building systems that are understandable, testable, and dependable.",
    "On the data-platform side, EnviroTrack is an end-to-end environmental data application built around API ingestion, raw-data preservation, validation, incremental PostgreSQL upserts, pipeline-run tracking, freshness checks, and a deployed dashboard. My analytics projects extend this work into dbt models, dimensional modeling, and business reporting.",
    "My backend projects include Customer360, TeamFlow, LinkVault, and Doc Service. They cover REST APIs, relational persistence, JWT authentication, role-based and tenant-aware authorization, Redis caching, asynchronous document processing, and Gemini API integration. My university final-year project, News Broadcast Updates, also included an AI-assisted video-to-text summarization integration.",
  ],
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Engineering", href: "#engineering" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
