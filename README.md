# K. ANITHRA VAISHNAVI — Personal Portfolio Website

A modern, minimalist, responsive personal portfolio built with semantic **HTML5**, modular **CSS3**, and vanilla **ES6+ JavaScript** — designed to open directly in any browser and deploy effortlessly on **GitHub Pages** with zero build steps.

---

## Project Structure

```text
anithra_portfolio/
├── index.html                  # Semantic page structure & accessible modals
├── assets/
│   └── favicon.svg             # Minimalist AV monogram favicon
├── data/
│   └── portfolio-config.js     # Single source of truth for all editable content
├── styles/
│   ├── tokens.css              # Design tokens (palette, type scale, spacing)
│   └── main.css                # Layout, components, motion, and responsive rules
├── js/
│   ├── github.js               # Live GitHub REST API client (no fabricated stats)
│   └── app.js                  # Dynamic rendering, editors, filters, contact form
└── README.md
```

---

## How to Preview Locally

Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari). No Node.js or build tool is required.

---

## How to Update Your Details

All personal data lives in **`data/portfolio-config.js`**. You can also update several sections directly inside the browser using the built-in editors (saved in `localStorage`) and export JSON via **Export Portfolio JSON**.

### 1. GitHub Profile URL (Add when provided)
In `data/portfolio-config.js`:
```js
github: {
  username: "anithravaishnavi-beep",
  profileUrl: "",
  enableLiveApi: true,
  maxReposToDisplay: 9
}
```
Until a profile URL is added, profile buttons remain clearly marked as pending. The live repository API can still look up the username. Once provided, the URL is live across:
- Top navigation bar
- Mobile drawer
- Hero section
- Projects section
- Contact section

### 2. Update Skill Levels
- **In the browser:** Click **Update Skill Levels** in the Skills section, adjust each stage and note, click **Save Changes**, and optionally click **Export JSON**.
- **Permanently in code:** Edit the `skills` array inside `data/portfolio-config.js`.

### 3. Add Completed Projects
Append real projects to the `projects` array in `data/portfolio-config.js`:
```js
{
  title: "Project Title",
  category: "web", // "web" | "python" | "cpp" | "experiments" | "ai-ml"
  status: "Completed",
  description: "Clear summary of what the project does and what you learned.",
  technologies: ["HTML", "CSS", "JavaScript"],
  image: "assets/project-preview.png", // optional
  githubUrl: "https://github.com/anithravaishnavi-beep/repo-name",
  liveUrl: "https://..." // optional
}
```
When `projects` is empty, the site displays the **"Currently Building Something New"** centerpiece honestly instead of inventing projects.

### 4. Add Institution, Achievements, Coursework, Certifications, Workshops & Internships
Click **Update Education & Links** in the Education section (or edit `education` in `data/portfolio-config.js`).

### 5. Add Contact Details
Update `contact.email`, `contact.linkedinUrl`, and `contact.otherProfiles` in `data/portfolio-config.js` (or via **Update contact details** in the Contact section). Once an email is configured, the contact form opens a pre-filled `mailto:` draft automatically.

---

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. Open **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)`.
4. Save — your portfolio will be live at your GitHub Pages URL.

---

## Design & Honesty Principles

- Palette: Deep Navy (`#0B1221`), Off-White (`#FAF9FC`), Lavender (`#C4B5FD`), Muted Purple (`#604A9B`), and Soft Silver (`#9AA6BC`).
- Full name always displayed in uppercase: **K. ANITHRA VAISHNAVI**.
- Age is intentionally excluded.
- Zero fabricated projects, stats, contributions, or fake live links.
- Respects `prefers-reduced-motion`, keyboard navigation (`Escape` closes dialogs/drawer), and accessible focus states.
