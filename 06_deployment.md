# Deployment and launch — 6 December 2026
Public URL: https://assylzhan-portfolio.kesug.com/  
Repository: https://github.com/aslzhanm/tsis01-24B032189  
Release identifier: v1.0 (create the tag only after all final files are committed; obtain the full SHA from the tagged commit for Microsoft Forms).

## Procedure and release history
The student created a free InfinityFree account and subdomain, and a public GitHub repository using the course template. The student uploaded the contents of `src/` to the domain's `htdocs/` folder via File Manager. No hosting payment, database or authentication is required. First deployment and fixes were performed on 6 December 2026. The final version became visually functional after embedding CSS in the entry HTML. The student reported successful access on computer and phone, then confirmed independent access by two other people.

| Stage | Observation and action |
|---|---|
| First hosted site | Content and language switching worked, but screenshots showed default browser styling. |
| Quality upload | Root returned 403 and `/index.html` returned 404; direct CSS/JS paths showed source. |
| Filename diagnosis | `index (1).html` was uploaded; hosting panel said no index file. Student renamed it to `index.html`. |
| CSS workaround | HTML opened but styling still missing. AI embedded the existing CSS in HTML; student replaced entry file and confirmed styled site. |
| Recheck | Desktop KK/RU/EN and mobile EN screenshots; brother and friend confirmed navigation/languages through student report. Initially intermittent access, followed by successful access. |

## Release evidence
`docs/evidence/hosted/07-final-desktop-kk.jpg` through `12-brother-contact.jpg` show the live site and mobile evidence. `05-index-filename.jpg` and `06-missing-index.jpg` show the filename defect. All hosted checks are student/visitor reports and screenshots, not an independent network test by the AI. HTTPS was used in the submitted URL and the student reported successful access; certificate details and external profile reachability were not independently tested. The exact reason for intermittent access and original external stylesheet application failure remains unknown.

## Final release and limitations
Upload the final source and evidence, verify public repository contents, create tag `v1.0`, then submit the full 40-character SHA of that tagged commit in Microsoft Forms. No test login is needed. The static site has no contact form/authentication and requires JavaScript for language switching. `styles.css` is retained as a reference copy; synchronize it with the inline CSS when editing. The hosting provider can have intermittent reachability or DNS propagation; no availability guarantee is claimed. No teacher launch approval has been documented.
