# Agent instructions

## Scope
Implement the student portfolio baseline in `docs/requirements.csv` using semantic HTML, CSS and plain JavaScript. No external packages, backend or authentication. Do not invent personal details.

## Commands
Local preview after implementation: `python -m http.server 8000 --directory src`. Use a real browser to verify navigation, translation, keyboard accessibility, layout and links. Record only executed tests. Deployment: upload the contents of `src/` to InfinityFree `htdocs/`.

## Conventions
UTF-8; use relative local asset paths, descriptive identifiers, small functions, and a single translation dictionary keyed by `kk`, `ru`, `en`. Keep layout and content separate where practical. Final hosting workaround embeds CSS in index.html; synchronize the reference styles.css when changing styles. Avoid inline HTML injection, external tracking and unnecessary code. Use meaningful commits and retain first usable output.

## Acceptance criteria
Follow all AC IDs in `docs/requirements.csv`. Language buttons use `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`; switching updates `html.lang`, text and metadata. Use required `data-section` markers: intro, education, subjects, activities, projects, plans, contact, privacy. At 375px there is no horizontal overflow. All public links and assets use HTTPS, every image has alt text, and the entire site works on mobile and desktop.

Never commit account passwords, API keys, tokens, test logins, private documents or unverified claims. Do not fabricate tests, AI exchanges or teacher approvals.
