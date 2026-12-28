import fs from "node:fs";
import path from "node:path";
import { deflateSync } from "node:zlib";

const outputDir = path.resolve(process.argv[2] ?? "public");
const outputPath = path.join(outputDir, "Mugheer_Islam_Khattak_Master_CV.pdf");
fs.mkdirSync(outputDir, { recursive: true });

const clean = (value) =>
  value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/•/g, " | ").replace(/[–—]/g, "-").replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"').replace(/→/g, "->").replace(/↗/g, "")
    .replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim();
const escapePdf = (value) => clean(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
const wrap = (value, max = 112) => {
  const words = clean(value).split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > max && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines;
};

function pageBuilder() {
  let y = 0;
  const commands = [];
  const text = (value, x = 44, size = 8.2, font = "F1", color = "0.16 0.19 0.23") => {
    commands.push(`${color} rg BT /${font} ${size} Tf 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${escapePdf(value)}) Tj ET`);
  };
  const line = (x1, x2, yy, color = "0.72 0.76 0.80") => commands.push(`${color} RG 0.5 w ${x1} ${yy.toFixed(2)} m ${x2} ${yy.toFixed(2)} l S`);
  const header = (first = false) => {
    if (first) {
      y = 798;
      text("MUGHEER ISLAM KHATTAK", 44, 18, "F2", "0.08 0.10 0.13"); y -= 20;
      text("SOFTWARE ENGINEER | FULL-STACK, DATA-INTENSIVE & PLATFORM SYSTEMS", 44, 9.2, "F2", "0.20 0.34 0.45"); y -= 14;
      text("Abbottabad, Pakistan | +92 320 5802402 | mugheer.ik1@gmail.com", 44, 8); y -= 11;
      text("LinkedIn: linkedin.com/in/mugheer-islam-khattak-7a1ab831b | GitHub: github.com/Mugheerik | Portfolio: mugheer-site.vercel.app", 44, 7.2, "F1", "0.34 0.38 0.42"); y -= 8;
      line(44, 551, y); y -= 15;
    } else {
      y = 800;
      text("MUGHEER ISLAM KHATTAK", 44, 10, "F2", "0.08 0.10 0.13");
      text("PROFESSIONAL CV", 465, 7.5, "F1", "0.40 0.43 0.47"); y -= 10;
      line(44, 551, y); y -= 16;
    }
  };
  const section = (heading) => { y -= 3; text(heading.toUpperCase(), 44, 9.2, "F2", "0.16 0.34 0.46"); y -= 5; line(44, 551, y, "0.82 0.85 0.87"); y -= 11; };
  const paragraph = (value, size = 8.1, max = 116) => { for (const row of wrap(value, max)) { text(row, 44, size); y -= 10; } };
  const bullet = (value, max = 112) => { wrap(value, max).forEach((row, index) => { text(index === 0 ? `- ${row}` : `  ${row}`, 47, 7.7); y -= 9; }); };
  const project = (name, stack, bullets) => { text(name, 44, 8.7, "F2", "0.10 0.13 0.17"); y -= 10; text(stack, 44, 7.1, "F1", "0.37 0.41 0.45"); y -= 9; bullets.forEach((item) => bullet(item, 116)); y -= 4; };
  const skill = (label, value) => { for (const row of wrap(`${label}: ${value}`, 120)) { text(row, 44, 7.6); y -= 9; } };
  const moveDown = (amount) => { y -= amount; };
  return { commands, text, get y() { return y; }, moveDown, header, section, paragraph, bullet, project, skill };
}

const pages = [];
{
  const p = pageBuilder();
  p.header(true);
  p.section("Professional Profile");
  p.paragraph("Software Engineering graduate with hands-on project experience building full-stack applications, Python backend services, database-backed platforms and data-intensive workflows. Works across the software stack - from frontend interfaces and API design to relational data modeling, authentication and authorization, data ingestion, automated testing, containerized development and application delivery. Practical experience includes reliable data pipelines, asynchronous document processing with the Gemini API, multi-tenant access control, Redis-backed caching and AI-assisted video summarization integration.");
  p.section("Technical Skills");
  p.skill("Programming", "Python, SQL, JavaScript, TypeScript");
  p.skill("Backend & APIs", "FastAPI, Flask, REST API design, SQLAlchemy, Pydantic, Alembic, JWT authentication");
  p.skill("Data Engineering", "ETL/ELT, API ingestion, data validation, incremental processing, data quality, pipeline monitoring, dbt");
  p.skill("Databases & Storage", "PostgreSQL, Redis, Firebase Authentication, Cloud Firestore, Firebase Storage");
  p.skill("AI & Application Integration", "Google Gemini API integration, AI-assisted document analysis, video summarization integration, asynchronous processing, external API integration");
  p.skill("Frontend & Applications", "React, Next.js, React Native, Streamlit, Tailwind CSS");
  p.skill("Analytics & Visualization", "Pandas, Power BI, DAX, Power Query, Plotly, dimensional modeling");
  p.skill("Engineering & Delivery", "Docker, Docker Compose, Git, GitHub Actions, Linux, pytest, HTTPX, Ruff, CI workflows");
  p.section("Selected Engineering Projects");
  p.project("Customer360 - Full-Stack Customer Management Platform", "Python | FastAPI | React | TypeScript | PostgreSQL | SQLAlchemy | Alembic | Docker", [
    "Built a full-stack customer management application using a modular-monolith backend and React/TypeScript frontend, supporting customer records, notes, tasks and activity history.",
    "Implemented layered backend components, REST endpoints, JWT authentication, role-based authorization, database migrations and explicit transaction handling.",
    "Organized development and delivery with automated tests, Docker Compose and GitHub Actions CI.",
  ]);
  p.project("Doc Service - AI-Assisted Document Processing", "Python | FastAPI | Next.js | React | TypeScript | PostgreSQL | Gemini API | Docker", [
    "Developed a web application for authenticated PDF, DOCX and TXT uploads, text extraction, processing-status tracking and AI-generated document analysis.",
    "Integrated the Google Gemini API into an asynchronous processing workflow and persisted document metadata, extracted text, status and analysis results in PostgreSQL.",
    "Implemented JWT authentication, user-level document ownership, failure-status handling, Docker Compose, automated backend checks and GitHub Actions CI.",
  ]);
  p.project("News Broadcast Updates - Final Year Project", "React Native | Expo | Firebase Authentication | Cloud Firestore | Firebase Storage | Python | Flask", [
    "Co-developed a community-driven mobile news application as a three-member final-year project, supporting local news browsing and user-submitted text, image and video content with administrator moderation.",
    "Integrated an AI-assisted video-to-text summarization feature through a Python/Flask service.",
  ]);
  p.project("TeamFlow - Multi-Tenant Task Management API", "Python | FastAPI | PostgreSQL | SQLAlchemy | Alembic | pytest | Docker", [
    "Designed a multi-tenant API for organizations, memberships, projects and tasks, with OWNER, ADMIN and MEMBER authorization roles.",
    "Enforced organization-scoped resource access using authenticated membership checks rather than trusting client-supplied tenant identifiers; added cross-organization security tests.",
  ]);
  p.project("LinkVault - URL Shortening and Analytics API", "Python | FastAPI | PostgreSQL | Redis | Docker | GitHub Actions", [
    "Built an authenticated URL-shortening service with link ownership, expiration, public redirects and click analytics.",
    "Used Redis for redirect caching and rate limiting while retaining PostgreSQL as the source of truth; included cache-failure fallback behavior and automated tests.",
  ]);
  if (p.y < 42) throw new Error("Page 1 CV content exceeds the printable page area.");
  pages.push(p.commands.join("\n"));
}
{
  const p = pageBuilder();
  p.header(false);
  p.section("Data-Intensive Systems & Analytics Projects");
  p.project("TeamFlow - Multi-Tenant Task Management API", "Python | FastAPI | PostgreSQL | SQLAlchemy | Alembic | pytest | Docker", [
    "Designed a multi-tenant API for organizations, memberships, projects and tasks, with OWNER, ADMIN and MEMBER authorization roles.",
    "Enforced organization-scoped resource access using authenticated membership checks rather than trusting client-supplied tenant identifiers; added cross-organization security tests.",
  ]);
  p.project("LinkVault - URL Shortening and Analytics API", "Python | FastAPI | PostgreSQL | Redis | Docker | GitHub Actions", [
    "Built an authenticated URL-shortening service with link ownership, expiration, public redirects and click analytics.",
    "Used Redis for redirect caching and rate limiting while retaining PostgreSQL as the source of truth; included cache-failure fallback behavior and automated tests.",
  ]);
  p.section("Data Engineering & Analytics Projects");
  p.project("SaaS Funnel & Revenue Analytics", "Python | PostgreSQL | dbt | Power BI", [
    "Built fact and dimension models for subscriptions, revenue, churn and funnel stages; developed MRR, revenue growth, active-customer, ARPU and conversion metrics.",
  ]);
  p.project("Healthcare Analytics Platform", "Python | Pandas | PostgreSQL | dbt | Power BI", [
    "Prepared healthcare data and developed dimensional models around admissions, patients, hospitals and dates to support admissions, length-of-stay, billing and patient KPI analysis.",
  ]);
  p.project("Stock Market Analytics Pipeline", "Python | PostgreSQL | dbt | Power BI", [
    "Prepared and modeled financial-market datasets, producing stock summaries and sector-level aggregates for market-performance reporting.",
  ]);
  p.section("Engineering Practices");
  p.bullet("Designing relational schemas, constraints, indexes and migration workflows.");
  p.bullet("Building repeatable data-processing workflows with validation, idempotency, monitoring and failure handling.");
  p.bullet("Implementing authentication, role-based authorization and tenant-aware resource access.");
  p.bullet("Testing API behavior, data transformations, authorization boundaries and fallback scenarios; using Docker and GitHub Actions for reproducible checks.");
  p.section("Education");
  p.text("Bachelor of Science in Software Engineering", 44, 8.5, "F2"); p.moveDown(10);
  p.paragraph("COMSATS University Islamabad, Abbottabad Campus | 2021 - March 2025 | CGPA: 2.96/4.00", 7.8, 120);
  p.paragraph("Final Year Project: News Broadcast Updates - team-developed mobile community news application with administrator moderation and AI-assisted video-to-text summarization.", 7.8, 120);
  p.section("Certifications & Professional Learning");
  p.paragraph("IBM DevOps & Software Engineering | Google Advanced Data Analytics | Google Business Intelligence | Google Data Analytics | Microsoft Power BI Data Analyst | Google IT Automation with Python | AWS Cloud Practitioner Essentials (course completion)", 7.7, 120);
  p.section("Languages & Professional Focus");
  p.paragraph("English - Professional Working | Urdu - Native | Pashto - Native/Professional", 7.8, 120);
  p.paragraph("Interested in software engineering roles involving Python backend development, data-intensive systems, data platforms, analytics engineering and AI-enabled application integration. Long-term technical interests include distributed data systems, platform reliability, data infrastructure and intelligent software systems.", 7.8, 120);
  if (p.y < 42) throw new Error("Page 2 CV content exceeds the printable page area.");
  pages.push(p.commands.join("\n"));
}

const objects = [];
const add = (value) => { objects.push(value); return objects.length; };
add("<< /Type /Catalog /Pages 2 0 R >>");
add("<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 >>");
add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 7 0 R /F2 8 0 R >> >> /Contents 4 0 R >>");
for (const content of pages.slice(0, 1)) {
  const stream = deflateSync(Buffer.from(content, "ascii"));
  add(Buffer.concat([Buffer.from(`<< /Length ${stream.length} /Filter /FlateDecode >>\nstream\n`, "ascii"), stream, Buffer.from("\nendstream", "ascii")]));
}
add("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 7 0 R /F2 8 0 R >> >> /Contents 6 0 R >>");
for (const content of pages.slice(1)) {
  const stream = deflateSync(Buffer.from(content, "ascii"));
  add(Buffer.concat([Buffer.from(`<< /Length ${stream.length} /Filter /FlateDecode >>\nstream\n`, "ascii"), stream, Buffer.from("\nendstream", "ascii")]));
}
add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
const chunks = [Buffer.from("%PDF-1.4\n", "ascii")];
const offsets = [0];
let byteOffset = chunks[0].length;
for (let i = 0; i < objects.length; i++) {
  offsets.push(byteOffset);
  const prefix = Buffer.from(`${i + 1} 0 obj\n`, "ascii");
  const body = Buffer.isBuffer(objects[i]) ? objects[i] : Buffer.from(objects[i], "ascii");
  const suffix = Buffer.from("\nendobj\n", "ascii");
  chunks.push(prefix, body, suffix);
  byteOffset += prefix.length + body.length + suffix.length;
}
const xrefOffset = byteOffset;
let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) xref += `${String(offset).padStart(10, "0")} 00000 n \n`;
xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
chunks.push(Buffer.from(xref, "ascii"));
fs.writeFileSync(outputPath, Buffer.concat(chunks));
console.log(`Generated ${outputPath} (${fs.statSync(outputPath).size} bytes)`);
