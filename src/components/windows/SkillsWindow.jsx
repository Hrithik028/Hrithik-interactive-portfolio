import React from "react";
import { Code, Database, Cloud, Cpu, Server, ShieldCheck } from "lucide-react";
import styles from "../../styles/SkillsWindow.module.css";

const skillCategories = [
  {
    icon: Code,
    title: "Full-Stack & Core Engineering",
    subtitle: "Typed web applications, APIs, and maintainable architecture",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "REST APIs",
      "Java",
      "Vite"
    ]
  },
  {
    icon: Database,
    title: "Data & Analytics Engineering",
    subtitle: "Querying, dimensional modelling, and decision support",
    skills: [
      "SQL",
      "PostgreSQL",
      "SQLite",
      "Pandas",
      "NumPy",
      "Star-Schema Modelling",
      "Power BI",
      "Tableau",
      "GeoPandas",
      "Data Visualisation"
    ]
  },
  {
    icon: Cpu,
    title: "AI Systems & Verification",
    subtitle: "Agentic workflows, ML pipelines, and automated quality gates",
    skills: [
      "Agentic Workflows",
      "CI/CD Quality Gates",
      "Atlassian Forge",
      "Contract Verification",
      "PyTorch",
      "Scikit-learn",
      "TensorFlow",
      "Model Evaluation"
    ]
  },
  {
    icon: Cloud,
    title: "Cloud, Delivery & Testing",
    subtitle: "Deployment-aware engineering and automated checks",
    skills: [
      "Git & GitHub Actions",
      "AWS S3",
      "AWS Athena",
      "Boto3",
      "Cloudflare Workers",
      "Docker",
      "FastAPI & Flask",
      "Playwright",
      "pytest"
    ]
  },
  {
    icon: Server,
    title: "IT Support & Operations",
    subtitle: "Support workflows and operational reliability",
    skills: [
      "Incident Triage",
      "Root Cause Troubleshooting",
      "Documentation & Handover",
      "Access / Login Resolution",
      "Ticketing Workflows",
      "Customer Communication"
    ]
  },
  {
    icon: ShieldCheck,
    title: "Engineering Practices",
    subtitle: "How systems are designed, reviewed, and shipped",
    skills: [
      "Stakeholder Communication",
      "Agile / Team Delivery",
      "Technical Documentation",
      "Requirements Clarification",
      "Systems Thinking",
      "Evidence-Based Verification"
    ]
  }
];

export default function SkillsWindow() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Technical Skills</h1>
        <p className={styles.subtitle}>
          Spanning Full-Stack Engineering, Data & Analytics, AI Systems, and Cloud Delivery.
        </p>
      </div>

      <div className={styles.grid} role="list" aria-label="Skill categories">
        {skillCategories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <section key={index} className={styles.card} role="listitem">
              <div className={styles.cardHeader}>
                <div className={styles.iconBox} aria-hidden="true">
                  <IconComponent className={styles.icon} />
                </div>

                <div className={styles.headerText}>
                  <h3 className={styles.cardTitle}>{category.title}</h3>
                  <p className={styles.cardSubtitle}>{category.subtitle}</p>
                </div>
              </div>

              <div className={styles.skillsWrap}>
                {category.skills.map((skill, i) => (
                  <span key={i} className={styles.skillPill}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
