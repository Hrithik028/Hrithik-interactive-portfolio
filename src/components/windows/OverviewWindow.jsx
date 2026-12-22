import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ASSETS } from "../../config/assets";
import { overviewProjects, profile } from "../../data/overview";
import styles from "../../styles/OverviewWindow.module.css";

const DEMOS = {
  codesentinel: lazy(() => import("../demos/CodeSentinelDemo")),
  workflowhq: lazy(() => import("../demos/WorkflowHqDemo")),
  silas: lazy(() => import("../demos/SilasDemo")),
  buildstencil: lazy(() => import("../demos/BuildStencilDemo")),
  insurance: lazy(() => import("../demos/InsuranceDemo")),
  jobs: lazy(() => import("../demos/JobSkillsDemo")),
  transit: lazy(() => import("../demos/TransitDemo")),
  translation: lazy(() => import("../demos/TranslationDemo")),
  airbnb: lazy(() => import("../demos/AirbnbDemo")),
};

const NARROW = 760;

const projectFromHash = () => {
  const id = window.location.hash.slice(1);
  return overviewProjects.some((p) => p.id === id) ? id : null;
};

function Stage({ project }) {
  const Demo = DEMOS[project.id];

  return (
    <div className={styles.stage}>
      <div className={styles.stageHead}>
        <h2>{project.name}</h2>
        <p>{project.summary}</p>
        <div className={styles.links}>
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </div>

      <Suspense fallback={<p className={styles.loading}>Loading the demo…</p>}>
        <Demo />
      </Suspense>

      <div className={styles.foot}>
        <p>{project.demoNote}</p>
        <p>Built with {project.stack}.</p>
      </div>
    </div>
  );
}

function Profile({ onOpen }) {
  return (
    <div className={styles.stage}>
      <p className={styles.bio}>{profile.intro}</p>

      <section>
        <h2 className={styles.heading}>Experience</h2>
        <ol className={styles.timeline}>
          {profile.experience.map((job) => (
            <li key={job.role}>
              <span className={styles.when}>{job.when}</span>
              <div>
                <strong>{job.role}</strong>
                <span className={styles.place}>{job.place}</span>
                <p>{job.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className={styles.heading}>Skills</h2>
        <dl className={styles.skills}>
          {profile.skills.map((s) => (
            <div key={s.area}>
              <dt>{s.area}</dt>
              <dd>{s.list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className={styles.heading}>Research</h2>
        <p>
          Co-author of{" "}
          <a className={styles.link} href={profile.paper.href} target="_blank" rel="noreferrer">
            {profile.paper.title}
          </a>
          .
        </p>
      </section>

      <div className={styles.more}>
        <button type="button" onClick={() => onOpen("experience")}>Full experience</button>
        <button type="button" onClick={() => onOpen("skills")}>All skills</button>
        <button type="button" onClick={() => onOpen("research")}>Research interests</button>
      </div>
    </div>
  );
}

export default function OverviewWindow({ onOpen }) {
  const rootRef = useRef(null);
  const [narrow, setNarrow] = useState(() => window.innerWidth < NARROW);
  // null means the profile, which is where everyone starts.
  const [selected, setSelected] = useState(projectFromHash);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setNarrow(entry.contentRect.width < NARROW);
    });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onHash = () => {
      const id = projectFromHash();
      if (id) setSelected(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const select = (id) => {
    const next = narrow && id === selected ? null : id;
    setSelected(next);
    // Each project has its own link, so it can be shared directly.
    window.history.replaceState(null, "", next ? `#${next}` : window.location.pathname);
  };

  const current = overviewProjects.find((p) => p.id === selected);

  return (
    <div ref={rootRef} className={`${styles.root} ${narrow ? styles.narrow : ""}`}>
      <header className={styles.intro}>
        <img src={ASSETS.images.profile} alt="" className={styles.photo} draggable="false" />
        <div className={styles.who}>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
        <nav className={styles.actions} aria-label="Resume and contact">
          <button type="button" onClick={() => onOpen("resume")}>Resume</button>
          <button type="button" onClick={() => onOpen("contact")}>Contact</button>
          <a href="https://github.com/Hrithik028" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </header>

      <div className={styles.body}>
        <div className={styles.list}>
          {!narrow && (
            <button
              type="button"
              className={current ? styles.about : styles.aboutActive}
              onClick={() => select(null)}
              aria-current={current ? undefined : "true"}
            >
              About me
            </button>
          )}
          <h2 className={styles.listTitle}>Nine projects you can try here</h2>
          <ul aria-label="Projects">
            {overviewProjects.map((p) => {
              const active = selected === p.id;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    className={active ? styles.itemActive : styles.item}
                    onClick={() => select(p.id)}
                    aria-current={!narrow && active ? "true" : undefined}
                    aria-expanded={narrow ? active : undefined}
                  >
                    <img src={p.icon} alt="" width="34" height="34" draggable="false" />
                    <span>
                      <strong>{p.name}</strong>
                      <small>{p.line}</small>
                    </span>
                  </button>
                  {narrow && active && <Stage project={p} />}
                </li>
              );
            })}
          </ul>
        </div>

        {/* On a phone the projects open in place, so the profile always follows the list. */}
        {!narrow && current ? (
          <Stage key={current.id} project={current} />
        ) : (
          <Profile onOpen={onOpen} />
        )}
      </div>
    </div>
  );
}
