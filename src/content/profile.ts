export const profile = {
  name: "Mugheer Islam Khattak",
  role: "Software Engineer | Full-Stack, Data-Intensive & Platform Systems",
  location: "Abbottabad, Pakistan",
  email: "mugheer.ik1@gmail.com",
  github: "https://github.com/Mugheerik",
  linkedin: "https://www.linkedin.com/in/mugheer-islam-khattak-7a1ab831b/",
  portfolio: "https://mugheer-site.vercel.app/",
  resumePath: "/Mugheer_Islam_Khattak_Master_CV.pdf",
};

export const hero = {
  supportingText:
    "I build software applications and data-intensive systems, working across frontend interfaces, Python backend services, relational databases, and dependable data workflows.",
  secondaryText:
    "My project work spans full-stack applications, mobile software, API design, PostgreSQL data modeling, authentication and authorization, multi-tenant access control, data ingestion, Redis caching, asynchronous processing, automated testing, Docker, and application delivery.",
  primaryCta: { label: "Explore Projects", href: "#work" },
  secondaryCtas: [
    { label: "Download CV", href: profile.resumePath },
    { label: "GitHub", href: "https://github.com/Mugheerik" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mugheer-islam-khattak-7a1ab831b/" },
  ],
};

export const about = {
  paragraphs: [
    "I graduated with a BS in Software Engineering from COMSATS University Islamabad, Abbottabad Campus, in 2025. I build across the software stack, combining frontend application development, backend services, relational databases, and data-intensive workflows. My focus is on systems that are understandable, testable, maintainable, and dependable.",
    "My full-stack and backend projects include Customer360, a customer management application built with FastAPI, React, TypeScript, and PostgreSQL; Doc Service, an application for authenticated document uploads and asynchronous AI-assisted processing; TeamFlow, a multi-tenant task management API; and LinkVault, a URL service using PostgreSQL and Redis.",
    "My Final Year Project, News Broadcast Updates, was co-developed by a three-member team as a community-driven mobile news application using React Native, Expo, and Firebase, with administrator moderation and an AI-assisted video-to-text summarisation service built with Python and Flask.",
    "On the data-intensive systems side, EnviroTrack is an end-to-end environmental data application built around API ingestion, raw-data preservation, validation, incremental PostgreSQL upserts, pipeline-run tracking, freshness checks, and a deployed dashboard. My healthcare, stock, and SaaS projects extend this work into dbt transformations, dimensional modelling, and analytical reporting.",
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
