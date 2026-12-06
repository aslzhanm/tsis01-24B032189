# Testing, security and quality

## Executed automated checks — 2026-12-06

The AI-assisted test runner examined the local source in Chromium 144.0.7559.96 using Playwright. Because the execution environment could not open network URLs (including a localhost server and the public InfinityFree URL), the runner embeds the actual local CSS and JavaScript in the HTML for browser-level checks. Language storage is simulated; this is not evidence of real hosted HTTPS, remote asset delivery, or persistence across real page reloads. See `evidence/browser-checks.py`, `evidence/local-tests/results.txt`, `tests.csv` and the screenshots. Run with `python docs/evidence/browser-checks.py src docs/evidence/local-tests` in an environment with Python, Playwright and Chromium installed; set CHROMIUM_PATH if necessary. The website itself needs no dependencies.

| Run | Checks passed | Evidence |
|---|---|---|
| Initial source | 15/16 | `evidence/local-tests/before-fix.txt` and `before-fix.csv` |
| Quality revision | 18/18 | `tests.csv`, `evidence/local-tests/results.txt` |

All eight acceptance criteria (AC-01 through AC-08) appear in the test table. The nine responsive combinations cover 375, 768 and 1440 CSS pixels in Kazakh, Russian and English. All 82 distinct translation keys exist in each dictionary; student review of translation accuracy remains separate.

## Defect and corrective action

T-10 failed at a 768px Kazakh viewport. Browser inspection showed a document scroll width of 917px on a 768px viewport, with the hero art extending beyond the grid. The fix uses `minmax(0, ...)` grid tracks and bounds the hero art width to its container, rather than hiding the overflow. T-10 passed on the revised source. Language controls now have a minimum 44 by 44 CSS pixel size (T-17). A visible multilingual no-JavaScript notice retains English content and hides inert language controls (T-18). No dependencies were added.

## Security, privacy and dependability

The implementation contains no form, backend, authentication, analytics or account credentials. The user interface uses a fixed language dictionary and `textContent`/`setAttribute`, not HTML injection from visitor input. Invalid and unavailable storage are handled (T-12/T-13). All internal anchor targets resolve; external profile links use HTTPS. The student ID is not displayed by the website; required grading metadata is in `submission.json`. The public repository acts as a source backup, and the first output is archived. The AI test environment could not independently verify public HTTPS, external link delivery or actual hosted asset responses. Those checks must be made by the student before tagging the release.

## Student and independent manual testing — pending

The student reported the initial hosted version opened successfully. This does not yet establish that the revised version, all three languages, all sections, HTTPS, real language persistence and mobile layout work. After uploading the revision, the student should check the website on desktop and phone, in two available browsers if possible, and ask another person to test it. Record the date, devices/browser names, actions, observed results, any defects and actual fixes. Save only genuine screenshots under `docs/evidence/`. No independent tester, hosted screenshot, teacher checkpoint or remote test result is claimed in this draft.

No contact form or login exists, so form submission and authentication tests are not applicable; T-05 verifies their absence. JavaScript-disabled visitors can read the English fallback but cannot switch languages until JavaScript is enabled.
