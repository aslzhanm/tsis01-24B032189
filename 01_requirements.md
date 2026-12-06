# Requirements baseline

Status: original requirements baseline, written before implementation. Student provided the personal details and subsequently deployed the site; no teacher approval was recorded.

## Target audience
KBTU instructors evaluating TSIS, classmates, and prospective academic or professional contacts who want a concise introduction in Kazakh, Russian or English.

## User goals
Find the student's academic background, selected completed subjects, skills and projects, interests and activities, plans, and a safe professional contact method. Switch language without losing the current section. Read and navigate on a phone or desktop, including with a keyboard.

## Scope
An original single-page portfolio with eight sections: introduction, education, subjects, activities, projects, plans, contact and privacy. Education includes KBTU, major and previous school, using only confirmed facts. Activities include verified hobbies, extracurricular activity and achievements where available. Language switching translates all content, controls, metadata and accessibility labels. A public HTTPS InfinityFree subdomain and public GitHub repository supply deployment and source evidence.

## Constraints
Use the course template, exact file paths and automated test markers. Use HTML/CSS/JavaScript and local assets; no paid services. Three required languages: kk, ru, en. No horizontal scrolling at 375px. Keep metadata, diagrams, test results and final artifacts consistent. Student owns and verifies content and all submitted decisions.

## Risks
- Incomplete or mistranslated content: review every language and test all sections.
- Missing or invented personal facts: collect student confirmation before generation and omit nonessential sensitive claims.
- Exposure of private data or credentials in a public repository: review files and history; no passwords, IDs in website content, addresses, phone numbers or grades.
- Hosting/DNS or HTTPS failure: establish free subdomain early and test published site.
- Mobile overflow or inaccessible controls: use responsive layout and keyboard/browser tests.
- AI output errors: preserve exact exchanges, review findings and run tests; no fabricated approvals or results.

## Exclusions
No accounts, authentication, private photo gallery, database, server-side processing, contact form, tracking or paid hosting. Public contact is a verified professional link, not a visitor-data collection form.

## Backlog and iterations
| Iteration | Priority | Deliverable | IDs |
|---|---|---|---|
| 1 | High | Confirm facts and privacy, design, implement semantic structure and translation, deployable first output | FR-01–FR-08, NFR-01–NFR-03, NFR-06, US-01–US-06 |
| 2 | High | Responsive, accessibility, safety, performance and link checks; fixes, release and submission evidence | FR-09–FR-10, NFR-04–NFR-05, NFR-07, US-07–US-08 |

The backlog records two iterations. Iteration 1 produced the first source and deployment; iteration 2 introduced the responsive/accessibility fixes, hosting diagnosis, embedded CSS, regression checks and final evidence. These were student/AI workflow milestones, not teacher approvals. See `08_checkpoints.md` and the repository history. The complete ID register is `requirements.csv`.
