# Hrithik Jadhav — Interactive Windows-Style Portfolio

A React portfolio presented as a Windows XP-inspired desktop. Visitors land on a desktop with one window open: who Hrithik is, experience, skills, and nine projects that each run a small demo in the page. Everything else is reachable through desktop shortcuts, movable windows, and a taskbar.

> **Status:** Implemented frontend portfolio with responsive desktop, tablet, and mobile layouts. The repository includes lint, type-check, and production-build scripts, but no automated tests or checked-in deployment workflow.

## Preview

| Desktop workspace | Recruiter dashboard |
| --- | --- |
| ![Windows-style portfolio desktop](screenshots/Desktop.png) | ![Recruiter dashboard window](screenshots/Dashboard.png) |

<details>
<summary>Explore more screens</summary>

| Login | Projects |
| --- | --- |
| ![Portfolio login screen](screenshots/LoginScreen.png) | ![Projects window](screenshots/Projects.png) |

| Skills | Research |
| --- | --- |
| ![Skills window](screenshots/Skills.png) | ![Research window](screenshots/Research.png) |

</details>

These committed screenshots document a captured revision and were not regenerated during this README update.

## Implemented Experience

- A Start Here overview with a profile and nine project demos; each project has its own link, such as `/#codesentinel`
- Windows-style desktop and taskbar, with the login and boot screens shown after logging off
- Open, focus, drag, minimize, maximize, restore, and close window controls
- Separate desktop, tablet, and mobile layouts with a stacked recruiter preset
- About, dashboard, experience, filterable projects (9 public repositories across AI systems, full-stack, data/cloud, and APIs), skills, research, resume, and contact surfaces
- A shortcut-based portfolio assistant that opens the most relevant window; it is not an AI chatbot
- Background-audio playback, mute, volume, track state, and a movable music widget
- Session-scoped login state plus locally persisted audio preferences
- Lazy-loaded portfolio windows to keep the initial component boundary small

## Architecture

```mermaid
flowchart TD
  App["App.jsx\nsession and boot flow"] --> Login["LoginScreen"]
  App --> Boot["BootScreen / LogoffScreen"]
  App --> Desktop["Desktop.jsx\nwindow and responsive state"]
  Desktop --> Taskbar["Taskbar and shortcuts"]
  Desktop --> Manager["Window shell\nfocus, drag, min/max, close"]
  Manager --> Content["Lazy-loaded portfolio windows"]
  Desktop --> Assistant["Shortcut assistant"]
  Assistant --> Manager
  Assets["Bundled files + configurable\nremote asset host"] --> Desktop
  Assets --> Content
```

`Desktop.jsx` owns open-window state, active-window focus, layout presets, responsive mode, audio preferences, and the assistant shortcuts. Each content surface is loaded from `src/components/windows/` into the shared `Window.jsx` shell.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 18, JavaScript/JSX, CSS Modules, Tailwind utility classes |
| Build | Vite 5 |
| Icons | Fluent UI React Icons, Lucide React |
| Quality | ESLint, TypeScript checking for JavaScript modules |

All runtime dependencies are client-side only; no backend database client is bundled.

## Run Locally

```powershell
git clone https://github.com/Hrithik028/Hrithik-interactive-portfolio.git
cd Hrithik-interactive-portfolio
npm ci
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

### Hosted Asset Configuration

The wallpaper, several desktop icons, profile image, resume, and background audio are resolved through `src/config/assets.js`. By default, that module uses `https://assets.hrithikjadhav.com`.

Create `.env.local` to use a different compatible asset origin:

```env
VITE_ASSET_BASE=https://assets.example.com
```

The alternative host must preserve the relative paths declared in `src/config/assets.js`. A local production bundle therefore still needs network access unless those remote assets are moved into the application.

## Checks and Production Build

```powershell
npm run lint
npm run typecheck
npm run build
npm run preview
```

The production bundle is written to `dist/`. There is currently no automated test script.

## Project Structure

```text
src/App.jsx                 Session, login, boot, and logoff routing
src/components/Desktop.jsx Window state, layouts, assistant, audio widget
src/components/Window.jsx  Shared movable window shell
src/components/windows/    Portfolio content surfaces
src/components/demos/      One small interactive demo per project
src/data/overview.js        Text and links for the overview
src/lib/codesentinel/       Rules and issue logic copied from CodeSentinel
src/config/assets.js        Remote asset origin and paths
src/styles/                 CSS Modules and global styling
src/assets/                 Bundled icons and certificate material
screenshots/                Committed portfolio captures and demos
```

## Design Decisions

- Session storage keeps the playful login flow local to the browser without pretending to provide authentication.
- A recruiter mode opens a focused dashboard/projects/experience layout for faster review.
- Mobile renders one active application window at a time unless the recruiter stack is selected.
- Portfolio content stays in dedicated window components, while interaction state remains centralised in the desktop shell.
- Remote heavy assets keep the repository smaller, at the cost of an external runtime dependency.

## Limitations

- The login is a presentation device and does not authenticate users.
- The shortcut assistant contains fixed navigation choices rather than generated answers.
- Several visual and document assets depend on the configured external asset host.
- Contact actions are client-side links/form behaviour; there is no repository-backed server endpoint.
- The repository has no automated tests or checked-in deployment configuration.
- Personal details, resume content, certificates, and outbound project links should be reviewed before each public release.

## Author

Hrithik Jadhav — [GitHub](https://github.com/Hrithik028) · [LinkedIn](https://www.linkedin.com/in/hrithik-jadhav-a08068199/)
