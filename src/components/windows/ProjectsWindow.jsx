import { useMemo, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import styles from "../../styles/ProjectsWindow.module.css";

const CATEGORIES = ["All", "AI Systems", "Full-Stack", "Data & Cloud", "Backend / API"];

const projects = [
  {
    title: "CodeSentinel — Security Findings Tracked in Jira",
    period: "2026",
    category: "AI Systems",
    description:
      "Local-first security scanner with twelve explainable rules, a command-line tool that can fail a CI build, and an Atlassian Forge app that tracks serious findings in Jira.",
    impact:
      "Files one Jira issue per critical or high finding, closes it when the code is fixed, and opens a new one if the problem returns.",
    techStack: ["JavaScript", "Atlassian Forge", "GitHub Actions", "Static Analysis", "Jira", "Rovo"],
    type: "Security Tooling",
    github: "https://github.com/Hrithik028/CodeSentinel",
    secondaryUrl: "https://github.com/Hrithik028/codesentinel-demo",
    secondaryLabel: "Demo Repo"
  },
  {
    title: "WorkflowHQ — Full-Stack Task Workflow Platform",
    period: "2026",
    category: "Full-Stack",
    description:
      "Full-stack task and operations workflow platform built with TypeScript, React, Express, PostgreSQL, and structured REST APIs.",
    impact:
      "Delivers end-to-end typed CRUD workflows, relational persistence, and clean separation between API services and React UI.",
    techStack: ["TypeScript", "React", "Express", "PostgreSQL", "Node.js", "REST APIs"],
    type: "Full-Stack Platform",
    github: "https://github.com/Hrithik028/workflowhq"
  },
  {
    title: "Silas — Local-First Multi-Bot Workspace",
    period: "2026",
    category: "AI Systems",
    description:
      "Desktop app for your own AI bots, started from the dusk bot project. Each bot has its own memory, skills, and browser, and risky steps wait for approval.",
    impact:
      "Built as a Tauri 2 app with Rust logic and Svelte screens, connecting to local models, API keys, or an existing AI subscription.",
    techStack: ["Rust", "Tauri 2", "Svelte", "TypeScript", "LLM Orchestration"],
    type: "Agentic Workspace",
    github: "https://github.com/Hrithik028/Silas/tree/personal-bot"
  },
  {
    title: "BuildStencil — Contract-Based AI Verification Harness",
    period: "2026",
    category: "AI Systems",
    description:
      "Prototype AI software development factory and pytest verification harness that evaluates generated code changes against formal JSON behavioral contracts.",
    impact:
      "Tracks per-scenario pass/fail outcomes, regression detection, and replayable candidate verification artifacts.",
    techStack: ["Python", "pytest", "Contract Testing", "AI Verification", "JSON"],
    type: "Verification Harness",
    github: "https://github.com/Hrithik028/BuildStencil"
  },
  {
    title: "Australian Insurance Analytics Workbench",
    period: "2026",
    category: "Data & Cloud",
    description:
      "APRA general insurance portfolio analytics and interpretable freMTPL2 actuarial pricing workbench built for transparent risk modelling.",
    impact:
      "Combines regulatory portfolio metrics with interpretable pricing models and reproducible Python analytics.",
    techStack: ["Python", "Pandas", "Scikit-learn", "Actuarial Analytics", "Data Visualisation"],
    type: "Risk & Pricing Analytics",
    github: "https://github.com/Hrithik028/australian-insurance-analytics-workbench"
  },
  {
    title: "AWS Job Market Skills Analytics Pipeline",
    period: "May 2026 - Jun 2026",
    category: "Data & Cloud",
    description:
      "End-to-end analytics pipeline collecting, cleaning, storing, and analysing Australian tech job listings across software, data, cloud, and IT support roles.",
    impact:
      "Stored raw and processed datasets in Amazon S3, queried demand patterns with AWS Athena/SQL, and generated reproducible demand reports.",
    techStack: ["Python", "Pandas", "Boto3", "Amazon S3", "AWS Athena", "SQL", "Adzuna API"],
    type: "Cloud Data Analytics",
    github: "https://github.com/Hrithik028/AWS-Job-Market-Analytics"
  },
  {
    title: "Sydney Transit GTFS REST API",
    period: "Nov 2025 - Dec 2025",
    category: "Backend / API",
    description:
      "Role-based Flask REST API for importing, querying, and visualising Transport for NSW GTFS data across routes, stops, and trips.",
    impact:
      "Implemented validation, pagination, fuzzy search, Swagger docs, pytest suites, and automated CI checks.",
    techStack: ["Python", "Flask-RESTX", "SQLite", "Pandas", "REST APIs", "pytest", "GitHub Actions"],
    type: "Backend / API",
    github: "https://github.com/Hrithik028/Sydney-Transit-GTFS-API"
  },
  {
    title: "Multi-Agent Code Translation System",
    period: "Sept 2025 - Dec 2025",
    category: "AI Systems",
    description:
      "UNSW COMP9900 capstone multi-agent LLM system automating Python ↔ Java code translation across planning, translation, execution-based verification, and review stages.",
    impact:
      "Built modular backend pipelines, integrated LLM APIs, and developed automated test harnesses to measure functional correctness.",
    techStack: ["Python", "Docker", "AST Parsing", "OpenAI APIs", "Streamlit", "Git"],
    type: "AI Systems",
    github: "https://github.com/Hrithik028/Large-Language-Model-Code-Translation"
  },
  {
    title: "Airbnb Market Analysis & Geospatial Visualisation",
    period: "Dec 2025 - Jan 2026",
    category: "Data & Cloud",
    description:
      "Reproducible visual analytics pipeline analysing Sydney Airbnb pricing patterns, suburb-level demand trends, room-type differences, and spatial distribution.",
    impact:
      "Cleaned and validated listing datasets, then produced choropleth maps and executive visualisations for non-technical audiences.",
    techStack: ["Python", "Pandas", "GeoPandas", "Matplotlib", "GeoJSON"],
    type: "Data Visualisation",
    github: "https://github.com/Hrithik028/Airbnb_Visual_Analytics"
  }
];

export default function ProjectsWindow() {
  const [activeCategory, setActiveCategory] = useState("All");
  const tabRefs = useRef([]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % CATEGORIES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = CATEGORIES.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveCategory(CATEGORIES[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>GitHub Projects</h1>
          <p className={styles.subtitle}>
            Public repository evidence across AI systems, full-stack platforms, cloud analytics, and APIs.
          </p>
        </div>
        <span className={styles.versionBadge}>
          {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        </span>
      </div>

      <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((category, index) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveCategory(category)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`${styles.filterChip} ${isSelected ? styles.filterChipActive : ""}`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className={styles.projectList}>
        {filteredProjects.map((project) => (
          <div key={project.title} className={styles.projectCard}>
            <div className={styles.cardHeader}>
              <div className={styles.leftSection}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <div className={styles.projectMeta}>
                  <span className={styles.typeBadge}>{project.type}</span>
                  <span>{project.period}</span>
                </div>
              </div>
            </div>

            <p className={styles.description}>{project.description}</p>
            <p className={styles.impact}>{project.impact}</p>

            <div className={styles.techStack}>
              {project.techStack.map((tech) => (
                <span key={tech} className={styles.techTag}>
                  {tech}
                </span>
              ))}
            </div>

            <div className={styles.actions}>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className={styles.actionLink}
              >
                <Github size={14} />
                View on GitHub
              </a>

              {project.secondaryUrl ? (
                <a
                  href={project.secondaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.actionSecondary}
                >
                  <ExternalLink size={14} />
                  {project.secondaryLabel || "Live Demo"}
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
