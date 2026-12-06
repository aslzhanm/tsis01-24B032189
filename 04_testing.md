# Testing, security and quality

## Executed automated checks — 2026-12-06

The AI-assisted test runner examined the local source in Chromium 144.0.7559.96 using Playwright. Because the execution environment could not open network URLs (including a localhost server and the public InfinityFree URL), the runner embeds the actual local CSS and JavaScript in the HTML for browser-level checks. Language storage is simulated; this is not evidence of real hosted HTTPS, remote asset delivery, or persistence across real page reloads. See `evidence/browser-checks.py`, `evidence/local-tests/results.txt`, `tests.csv` and the screenshots. Run with `python docs/evidence/browser-checks.py src docs/evidence/local-tests` in an environment with Python, Playwright and Chromium installed; set CHROMIUM_PATH if necessary. The website itself needs no dependencies.

| Run | Checks passed | Evidence |
|---|---|---|
| Initial source | 15/16 | `evidence/local-tests/before-fix.txt` and `before-fix.csv` |
| Quality revision | 18/18 | `evidence/local-tests/results.txt` |
| Final embedded-CSS revision | 18/18 | `tests.csv`, `evidence/final-local-tests/results.txt` |

All eight acceptance criteria (AC-01 through AC-08) appear in the test table. The nine responsive combinations cover 375, 768 and 1440 CSS pixels in Kazakh, Russian and English. All 82 distinct translation keys exist in each dictionary; student review of translation accuracy remains separate.

## Defect and corrective action

T-10 failed at a 768px Kazakh viewport. Browser inspection showed a document scroll width of 917px on a 768px viewport, with the hero art extending beyond the grid. The fix uses `minmax(0, ...)` grid tracks and bounds the hero art width to its container, rather than hiding the overflow. T-10 passed on the revised source. Language controls now have a minimum 44 by 44 CSS pixel size (T-17). A visible multilingual no-JavaScript notice retains English content and hides inert language controls (T-18). No dependencies were added.

## Security, privacy and dependability

The implementation contains no form, backend, authentication, analytics or account credentials. The user interface uses a fixed language dictionary and `textContent`/`setAttribute`, not HTML injection from visitor input. Invalid and unavailable storage are handled (T-12/T-13). All internal anchor targets resolve; external profile links use HTTPS. The student ID is not displayed by the website; required grading metadata is in `submission.json`. The public repository acts as a source backup, and the first output is archived. The AI test environment could not independently verify the live site. The student and independent visitors performed the hosted checks below. External profile reachability, certificate details and actual cross-reload storage persistence were not separately recorded.

## Student and independent manual testing — 2026-12-06
The student first reported that navigation and the three languages worked on desktop and phone, but screenshots showed missing CSS. After the quality revision upload, the student encountered 403 Forbidden at the root and 404 at `/index.html`; direct CSS and JS URLs returned code. A screenshot identified `index (1).html` rather than `index.html`; the hosting panel explicitly reported no index file. The student renamed the file. The site opened again on phone, but remained unstyled. The AI embedded the verified CSS in the HTML, reran the local tests, and the student uploaded it. The student then reported success and supplied four styled screenshots (KK, RU, EN desktop and EN mobile). The AI did not directly open the remote site.

The student subsequently reported that both a brother and a friend opened the site, used all sections and switched all three languages. The brother supplied two phone screenshots showing the home and contact/privacy sections. The friend provided verbal confirmation reported by the student. Some initial access attempts failed, then both visitors reached the site. The exact device models and browser versions were not supplied. The additional mobile screenshot is not attributed to a particular person. No claim of a formal WCAG audit, exhaustive browser coverage, external link click, certificate inspection or actual cross-reload preference verification is made.

See `tests.csv` T-19–T-26 and `evidence/hosted/README.md`. The three hosted FAIL rows are historical observed defects/intermittent availability, not fabricated passes. The corrected filename and embedded CSS are evidenced by successful final screenshots. Intermittent access remains a monitoring limitation. No form or login exists, so form submission and authentication tests do not apply. JavaScript-disabled visitors can read the English fallback but cannot switch languages. All eight acceptance criteria are mapped to real executed local tests; hosted tests supplement rather than replace them.
