# TSIS #01 — Personal website

## Student
Individual KBTU student project. Student identity and public content must be confirmed by the student before publication. See `submission.json` for the submission metadata.

## Links
The public repository and deployed HTTPS address will be recorded in `submission.json` and `submission/02_Source.txt` after creation and verification.

## Scope
A personal portfolio with Kazakh, Russian and English versions, eight required content sections and a mobile-friendly layout. No authentication, database, analytics or collection of visitor data. See `docs/01_requirements.md` and `docs/requirements.csv` for the baseline.

## How to run
Planned static site: from the repository root, run `python -m http.server 8000 --directory src`, then open `http://localhost:8000/` for local development only. The public release must use HTTPS. Implementation is not included in this planning commit.

## Repository map
- `src/`: deployable website files.
- `docs/`: requirements, design, privacy, testing, review, deployment, reflection and evidence.
- `ai/`: verbatim AI exchange records.
- `submission/`: five final grading artifacts.

This repository is public. Never commit secrets, private identifiers beyond required submission metadata, private photos, grades or account credentials.
