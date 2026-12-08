# Eng Jing Ting — Multi-Role Software & QA Automation Portfolio

A modern, responsive static portfolio website showcasing **Software Engineering**, **Full-Stack Development**, **QA Automation (JavaScript + Playwright)**, and **Business Analysis** capabilities.

## Project Structure

```text
Portfolio/
├── index.html      # Semantic page structure, QA 10-tab workspace & Case Study modal
├── styles.css      # Modern Tech visual design, Dark/Light theme, responsive layouts
├── app.js          # Verified data, Multi-Role Lens, QA Dashboard & 10-tab renderer
├── README.md       # Local preview, customization & publishing guide
└── assets/
    └── qa/         # Genuine Playwright execution screenshots (SauceDemo)
```

## Key Highlights
- **Multi-Role Lens (`All Roles` / `SE / Developer` / `QA Engineer` / `Business Analyst`)**: Selecting **QA Engineer** automatically moves the QA Automation Portfolio section directly below the Hero for 30-second recruiter scanning.
- **QA Automation Portfolio (`E-commerce Website – QA Automation Testing`)**:
  - Real execution dashboard (`44` designed cases, `34` automated — `21 UI + 13 API`, `34/34` passed in `12.5s`, `0` failed, `10` manual-only `Not Run`, `77.3%` automation coverage = `34/44`)
  - **10 Interactive Tabs:** `Overview`, `Test Strategy`, `Manual Test Cases`, `UI Automation`, `API Testing`, `Execution Results`, `Bug Reports`, `Test Evidence`, `Test Summary`, `GitHub Repository`
  - **Real Evidence Gallery:** Displays genuine screenshots captured during Playwright execution (`assets/qa/*.png`)
- **Featured Projects, NDA-Safe Industry Case Study & Historical Academic Projects**
- **Dark / Light Theme Toggle** persisted in `localStorage`

## Running Locally
Double-click `index.html`, or run a local server:
```powershell
cd C:\Users\USER\Portfolio
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Configuring Your Links (`app.js`)
Edit `SITE_CONFIG` at the top of `app.js`:
- `githubUrl`: Your GitHub profile URL
- `linkedinUrl`: Your LinkedIn profile URL
- `resumePdfUrl`: Path to your PDF (e.g. `"./assets/Eng_Jing_Ting_Resume.pdf"`)
- `qaRepoUrl`: URL of your published `qa-automation-portfolio` GitHub repository

## Publishing to GitHub Pages
```powershell
cd C:\Users\USER\Portfolio
git init
git add .
git commit -m "Upgrade portfolio with QA Automation dashboard and evidence"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
Then enable **Settings → Pages → Branch: `main` / `/ (root)`**.
