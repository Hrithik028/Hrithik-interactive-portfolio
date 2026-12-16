import {
    CheckCircle2,
    ExternalLink,
    FileText,
    Github,
    Mail
} from "lucide-react";
import styles from "../../styles/DashboardWindow.module.css";

export default function DashboardWindow({ onOpen }) {
    const roleFit = [
        "Full-stack software engineering, data & analytics engineering, cloud APIs, and AI systems",
        "TypeScript, Python, React, SQL, PostgreSQL, AWS S3/Athena, Docker, CI/CD, and Atlassian Forge",
        "Comfortable across system design, verification gates, analytics, documentation, and stakeholder delivery"
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1>Hrithik Jadhav</h1>
                <div className={styles.subtitle}>
                    Data & Software Engineer | Full-Stack Developer | AI Systems Builder
                </div>
                <div className={styles.status}>
                    Sydney, Australia - Open to Opportunities
                </div>
            </div>

            <div className={styles.summary}>
                <div>
                    <h2>Quick Signal</h2>
                    <p>
                        UNSW Master of IT graduate (2026) building verified software, full-stack platforms, cloud data
                        pipelines, and AI-aware CI/CD tooling.
                    </p>
                </div>
                <div className={styles.signalGrid}>
                    <div><strong>9</strong><span>public projects</span></div>
                    <div><strong>2026</strong><span>UNSW MIT grad</span></div>
                    <div><strong>AI + Data</strong><span>full-stack & CI</span></div>
                </div>
            </div>

            <div className={styles.grid}>
                <div className={styles.card}>
                    <h2>Featured Project</h2>
                    <strong>CodeSentinel — AI-Aware CI/CD Quality Gate</strong>
                    <p>
                        Validates AI-assisted code before merge and deployment using deterministic tests, security
                        checks, isolated runtime validation, and Atlassian Forge PR telemetry.
                    </p>

                    <button
                        onClick={() => onOpen("projects")}
                        className={styles.linkButton}
                    >
                        Explore All Projects <ExternalLink size={14} />
                    </button>
                </div>

                <div className={styles.card}>
                    <h2>Role Fit</h2>
                    <div className={styles.fitList}>
                        {roleFit.map((item) => (
                            <div key={item} className={styles.fitItem}>
                                <CheckCircle2 size={15} />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.skills}>
                        {["TypeScript", "Python", "React", "SQL", "PostgreSQL", "AWS", "Docker", "CI/CD"].map((skill) => (
                            <span key={skill} className={styles.skillBadge}>
                                {skill}
                            </span>
                        ))}
                    </div>

                    <button
                        onClick={() => onOpen("skills")}
                        className={styles.linkButton}
                    >
                        View Full Skills
                    </button>
                </div>
            </div>

            <div className={styles.actions}>
                <a
                    href="https://github.com/Hrithik028"
                    target="_blank"
                    rel="noreferrer"
                    className={`${styles.primaryBtn} ${styles.github}`}
                >
                    <Github size={16} /> GitHub
                </a>

                <button
                    onClick={() => onOpen("resume")}
                    className={`${styles.primaryBtn} ${styles.resume}`}
                >
                    <FileText size={16} /> Resume
                </button>

                <button
                    onClick={() => onOpen("contact")}
                    className={`${styles.primaryBtn} ${styles.contact}`}
                >
                    <Mail size={16} /> Contact
                </button>
            </div>
        </div>
    );
}
