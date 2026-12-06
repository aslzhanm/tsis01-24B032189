# TSIS #01 — Learning in motion

Individual personal portfolio by Zhapbar Assylzhan, a third-year KBTU student. See `submission.json` for grading metadata. The website itself does not display the student ID, grades, private contact details or account credentials.

## Scope
A static portfolio in Kazakh, Russian and English with eight required sections, responsive layout, accessible controls and a public GitHub profile link. No authentication, database, tracking or contact form. See `docs/01_requirements.md` and `docs/requirements.csv`.

## Preview and deployment
Run `python -m http.server 8000 --directory src` from the repository root; open `http://localhost:8000/` locally. Alternatively open `src/index.html` directly in a browser. No build step or package installation is required. Upload the **contents** of `src/` to InfinityFree `htdocs/`. Public website: https://assylzhan-portfolio.kesug.com/. Student and two other visitors reported successful access on 6 December 2026. See `docs/06_deployment.md`. The final HTML embeds CSS for reliable hosting; `styles.css` is the reference copy and should be kept synchronized.

## Repository map
- `src/`: deployable website files (`index.html`, `styles.css`, `app.js`).
- `docs/`: requirements, design, privacy, testing, review, deployment, reflection and evidence.
- `docs/evidence/first-output/`: original first usable site source, not deployment files.
- `ai/`: actual AI exchange records.
- `submission/`: five final grading artifacts.

Use meaningful commits and create `v1.0` only after the final release and evidence have been verified. Never commit secrets, private documents, private photos, grades or account credentials. Report only real results and approvals.
