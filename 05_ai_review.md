# AI-assisted review — 2026-12-06

Tool: ChatGPT (GPT-6.2). The assistant inspected `src/index.html`, `src/styles.css`, `src/app.js`, the acceptance criteria and the first usable output. It ran browser checks before and after the quality revision. The following are actual findings, changes and proposed dispositions from this review. The student must inspect the changes and confirm the final decisions before submission. No student or teacher approval has been claimed yet.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Constrain hero grid tracks and artwork width to stop overflow on tablet screens. | accepted (implemented; student confirmation pending) | The 768px Kazakh viewport overflowed to 917px. A layout fix addresses the cause. | `src/styles.css`; T-10; `docs/evidence/local-tests/before-fix.txt` |
| R-02 | Enlarge the language switch buttons to at least 44x44 CSS pixels. | accepted (implemented; student confirmation pending) | Larger targets make language selection easier by touch. | `src/styles.css`; T-17 |
| R-03 | Provide an explicit three-language notice and readable English fallback when JavaScript is disabled. | accepted (implemented; student confirmation pending) | Inactive language buttons could confuse visitors; the fallback should explain its limitation. | `src/index.html`, `src/styles.css`; T-18 |
| R-04 | Use the local browser results as a check of the deployed site. | corrected (proposed; student confirmation pending) | Local DOM checks cannot prove remote HTTPS, asset loading or real persistence. Keep the evidence separate and obtain actual hosted checks. | `docs/04_testing.md`; local test method in `docs/evidence/browser-checks.py` |
| R-05 | Add a backend, sign-in or contact form to make the portfolio more feature-rich. | rejected (proposed; student confirmation pending) | These are not necessary for the assignment, increase attack surface and complicate hosting. Retain the public GitHub contact link and privacy notice. | `src/index.html`; T-05; requirements and design decisions |

## Verification and remaining work

Tests T-10, T-17 and T-18 passed after the implemented changes. No external packages were introduced. The content and accessibility checks do not constitute a full security or WCAG audit. Student verification of content, translations, the deployed revision and the independent tester's observations is still required. Confirm R-01 through R-05 with the student before recording final decisions in the submission report.
