import codesentinel from "../assets/overview/codesentinel.webp";
import workflowhq from "../assets/overview/workflowhq.svg";
import silas from "../assets/overview/silas.svg";
import buildstencil from "../assets/overview/buildstencil.webp";
import insurance from "../assets/overview/insurance.webp";
import jobs from "../assets/overview/jobs.webp";
import transit from "../assets/overview/transit.webp";
import translation from "../assets/overview/translation.webp";
import airbnb from "../assets/overview/airbnb.webp";

const gh = (repo) => `https://github.com/Hrithik028/${repo}`;

// The first screen's short version of the Experience, Skills and Research windows.
export const profile = {
  name: "Hrithik Jadhav",
  role: "Software and data engineer in Sydney, open to work",
  intro:
    "I build full-stack apps, data pipelines and AI tools, and I like proving that they work. I finished a Master of IT at UNSW and graduated in 2026.",
  experience: [
    {
      role: "Research assistant, AI systems",
      place: "UNSW capstone project",
      when: "Sep to Dec 2025",
      what: "Built a multi-agent system that translates code and tests its own output.",
    },
    {
      role: "Operations and customer support",
      place: "Sushi Train, Surry Hills",
      when: "Dec 2024 to now",
      what: "Handle high-volume requests, sort urgent issues and keep clear handover notes.",
    },
    {
      role: "Strategy analyst",
      place: "SAIEP industry program",
      when: "Jun to Jul 2024",
      what: "Turned stakeholder requests into clear requirements and tracked delivery.",
    },
  ],
  skills: [
    { area: "Full-stack", list: "TypeScript, React, Node.js, Express, REST APIs" },
    { area: "Data", list: "Python, SQL, PostgreSQL, Pandas, Power BI" },
    { area: "AI", list: "Agent workflows, evaluation, PyTorch, scikit-learn" },
    { area: "Cloud and testing", list: "AWS S3 and Athena, Docker, GitHub Actions, pytest" },
  ],
  paper: {
    title: "A Compendium on Distributed Systems",
    href: "https://doi.org/10.48550/arXiv.2302.03990",
  },
};

// `line` is what a visitor reads in the list, so keep it under about 50 characters.
// `demoNote` says exactly how real the demo is.
export const overviewProjects = [
  {
    id: "codesentinel",
    name: "CodeSentinel",
    icon: codesentinel,
    line: "Finds unsafe code and tracks the fix in Jira",
    summary:
      "It scans a repository, files one Jira issue for each serious finding, and closes the issue when the code is fixed.",
    stack: "JavaScript, Atlassian Forge, React, GitHub Actions",
    demoNote:
      "These are CodeSentinel's real rules and issue logic, running in your browser. Only the Jira board is a stand-in.",
    links: [
      { label: "Watch the demo (3 min)", href: "https://youtu.be/GcHvpf0Njlo" },
      { label: "Code", href: gh("CodeSentinel") },
    ],
  },
  {
    id: "workflowhq",
    name: "WorkflowHQ",
    icon: workflowhq,
    line: "Project planning where AI needs approval",
    summary:
      "Tickets, boards and GitHub activity in one place. AI can propose changes, and a person approves them before anything is written.",
    stack: "React, Express, PostgreSQL, GitHub App webhooks",
    demoNote: "A small rebuild of the approval step, with sample tickets.",
    links: [
      { label: "Open the live app", href: "https://workflowhq-app.onrender.com/" },
      { label: "Code", href: gh("workflowhq") },
    ],
  },
  {
    id: "silas",
    name: "Silas",
    icon: silas,
    line: "A desktop app for your own AI bots",
    summary:
      "Each bot is a chat contact with its own memory and browser. It uses whichever AI you connect and asks before a risky step. Silas started from the dusk bot project.",
    stack: "Rust, Tauri 2, Svelte, TypeScript",
    demoNote: "A scripted conversation that shows the approval step. No AI is called.",
    links: [
      { label: "Download", href: `${gh("Silas")}/releases` },
      // The default branch is the upstream dusk bot code; Silas lives on personal-bot.
      { label: "Code", href: `${gh("Silas")}/tree/personal-bot` },
    ],
  },
  {
    id: "buildstencil",
    name: "BuildStencil",
    icon: buildstencil,
    line: "Builds rival prototypes, then tests both",
    summary:
      "It has AI build competing versions of a tool, runs them on the same cases, and records which one works. A tie is a valid answer.",
    stack: "Python, SQLite, Docker, Git worktrees",
    demoNote:
      "Two small schedulers rebuilt here and checked against 42 generated cases on every run.",
    links: [{ label: "Code", href: gh("BuildStencil") }],
  },
  {
    id: "insurance",
    name: "Insurance Workbench",
    icon: insurance,
    line: "Models motor claims from 678,013 policies",
    summary:
      "A 16-page analytics app. It reconciles 720,030 rows of Australian APRA data and, separately, models claim cost on a French motor dataset.",
    stack: "Python, DuckDB, SQL, GLMs, Streamlit",
    demoNote:
      "Uses the workbench's premium formula and its held-out model results. An educational model, not a quote.",
    links: [
      { label: "Open the live app", href: "https://australian-insurance-workbench.streamlit.app/" },
      { label: "Code", href: gh("australian-insurance-analytics-workbench") },
    ],
  },
  {
    id: "jobs",
    name: "AWS Job Market",
    icon: jobs,
    line: "Reads job ads to see which skills come up",
    summary:
      "A pipeline that collects Australian tech job ads, pulls out the skills they mention, and makes them queryable with SQL on AWS.",
    stack: "Python, Pandas, Amazon S3, Athena",
    demoNote:
      "Uses the pipeline's own keyword patterns. The counts come from one saved Athena query on a sample of ads, some found by searching for AWS roles.",
    links: [{ label: "Code", href: gh("AWS-Job-Market-Analytics") }],
  },
  {
    id: "transit",
    name: "Sydney Transit API",
    icon: transit,
    line: "Finds your bus stop even if you misspell it",
    summary:
      "A REST API over Transport for NSW timetables, with fuzzy stop search, user roles, saved routes and route maps.",
    stack: "Python, Flask, SQLite, RapidFuzz, pytest",
    demoNote: "The same matching method as the API, over a short list of Sydney place names.",
    links: [{ label: "Code", href: gh("Sydney-Transit-GTFS-API") }],
  },
  {
    id: "translation",
    name: "Code Translation",
    icon: translation,
    line: "Turns Python into Java, then tests it",
    summary:
      "A UNSW team capstone. One agent plans, one translates, and one runs the tests and sends failures back to be repaired.",
    stack: "Python, OpenAI API, tree-sitter, Docker",
    demoNote: "A worked example of the loop. The team's source code is private.",
    links: [{ label: "Write-up", href: gh("Large-Language-Model-Code-Translation") }],
  },
  {
    id: "airbnb",
    name: "Sydney Airbnb Prices",
    icon: airbnb,
    line: "Maps where a night in Sydney costs most",
    summary:
      "A repeatable analysis that turns raw listings, reviews and suburb boundaries into ten charts.",
    stack: "Python, Pandas, GeoPandas, Matplotlib",
    demoNote: "Figures produced by the project. Prices are advertised rates in one snapshot.",
    links: [{ label: "Code", href: gh("Airbnb_Visual_Analytics") }],
  },
];
