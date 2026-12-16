import { Calendar, GraduationCap, MapPin, Wrench } from "lucide-react";
import { ASSETS } from "../../config/assets";
import styles from "../../styles/AboutWindow.module.css";

export default function AboutWindow() {
  const interests = [
    "Data & analytics engineering: SQL, star schemas, KPI reporting",
    "Full-stack engineering: TypeScript, React, Express, PostgreSQL",
    "AI systems & agents: verification harnesses, multi-agent workflows",
    "CI/CD quality gates: deterministic testing, security & runtime checks",
    "Cloud & automation: AWS S3/Athena, GitHub Actions, Cloudflare Workers",
    "IT support & reliability: triage, documentation, clear handovers"
  ];

  const strengths = [
    { label: "Data & Analytics Engineer", value: "SQL, PostgreSQL, Python, star-schema modelling, KPI reporting" },
    { label: "Full-Stack Developer", value: "TypeScript, React, Next.js, Node.js, Express, REST APIs" },
    { label: "AI Systems Builder", value: "Agentic workflows, CI/CD quality gates, contract verification, evaluation" },
    { label: "Cloud & Operations", value: "AWS S3/Athena, Docker, GitHub Actions, triage & clear documentation" }
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <img
          src={ASSETS.images.profile}
          alt="Hrithik Jadhav"
          className={styles.profileImage}
        />

        <div className={styles.headerText}>
          <h1 className={styles.name}>Hrithik Jadhav</h1>
          <p className={styles.subtitle}>
            Data & Software Engineer | Full-Stack Developer | AI Systems Builder
          </p>
          <div className={styles.badges}>
            <span className={styles.badge}>Open to Opportunities</span>
            <span className={styles.badgeSecondary}>Sydney, Australia</span>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Snapshot</h2>

          <div className={styles.infoItem}>
            <MapPin className={styles.icon} />
            <span>Sydney, NSW, Australia</span>
          </div>

          <div className={styles.infoItem}>
            <GraduationCap className={styles.icon} />
            <span>University of New South Wales (UNSW Sydney)</span>
          </div>

          <div className={styles.infoItem}>
            <Calendar className={styles.icon} />
            <span>Master of IT — Graduated 2026</span>
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.sectionTitle}>About Me</h2>

          <p className={styles.paragraph}>
            I am a UNSW Master of IT graduate focused on building practical systems across data
            analytics, full-stack software engineering, and AI tooling. I turn messy data and
            complex workflows into clear insights, reliable CI quality gates, and maintainable
            software products.
          </p>

          <p className={styles.paragraph}>
            My recent work spans AI-aware CI/CD verification (CodeSentinel), full-stack TypeScript
            platforms (WorkflowHQ), local-first multi-agent workspaces (Silas), and cloud analytics
            pipelines. My working principle is simple: validate the data and verify the behavior
            before trusting the conclusion.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.sectionTitleNoMargin}>What I Bring</h2>
            <div className={styles.cardHeaderRight}>
              <Wrench className={styles.iconSmall} />
              <span className={styles.cardHint}>Build + verify + analyse</span>
            </div>
          </div>

          <div className={styles.strengthGrid}>
            {strengths.map((s) => (
              <div key={s.label} className={styles.strengthItem}>
                <div className={styles.strengthTitle}>{s.label}</div>
                <div className={styles.strengthValue}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.sectionTitle}>Focus Areas</h2>

          <div className={styles.tags}>
            {interests.map((interest) => (
              <span key={interest} className={styles.tag}>
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
