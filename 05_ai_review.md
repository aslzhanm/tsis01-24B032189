# AI-assisted review — 2026-12-06
Tool: ChatGPT (GPT-6.2). The assistant examined source, acceptance criteria and initial output and ran browser checks. Decisions below describe the actual implementation/workflow: three recommendations were implemented in the quality update that the student uploaded, one overbroad verification proposal was corrected by separate hosted checks, and the optional backend/login alternative was not adopted. The student subsequently reported that the final site and navigation worked. These are not claims of teacher approval or separate written student approval of each row; the student must review them before submission.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Constrain hero grid tracks and artwork width to prevent tablet overflow. | accepted | KK viewport at 768px overflowed to 917px; root-cause layout fix. | `src/styles.css`, inline CSS in `src/index.html`; T-10; before-fix log |
| R-02 | Enlarge language buttons to at least 44x44 CSS px. | accepted | Easier touch interaction. | `src/styles.css`, `src/index.html`; T-17 |
| R-03 | Add a three-language no-JavaScript notice and English fallback. | accepted | Explain unavailable switching instead of leaving inactive controls. | `src/index.html`; T-18 |
| R-04 | Treat local browser results as verification of the deployed site. | corrected | Local checks cannot establish live HTTPS, assets or actual persistence. Separate actual hosted checks revealed two deployment defects. | T-19–T-26; hosted screenshots; `docs/04_testing.md` |
| R-05 | Add a backend, login or contact form to increase features (optional alternative considered in the AI review). | rejected | Not necessary for a public portfolio; adds attack surface and complexity. | Static source, T-05, design decisions |

## Follow-up hosting review
The assistant diagnosed the missing entry filename from the student screenshot and recommended renaming it; the student performed the rename. The subsequent embedded-CSS workaround was implemented and uploaded, then confirmed visually on desktop and mobile. The original stylesheet failure cause was not established. Local final regression: 18/18 PASS. The student is responsible for the final review and release tag. No additional package or credential was introduced.
