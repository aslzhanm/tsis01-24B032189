# Design

Status: initial design and implemented architecture, updated after hosting debugging.

## Sitemap and wireframes
See `diagrams/sitemap.mmd` and `diagrams/wireframes.md`. The portfolio is a one-page, chapter-style student field journal with an editorial layout, numbered section labels and a restrained accent. This is a proposed original design direction, not a reused template.

## UML diagrams
`diagrams/language-sequence.mmd` describes the language-switch interaction. `diagrams/components.mmd` describes the planned client-side component boundaries. Both are editable Mermaid source.

## Architecture and page structure
A static three-file implementation (`index.html`, `styles.css`, `app.js`). In the final hosting revision, the CSS from `styles.css` is embedded in `index.html` to avoid the observed external stylesheet delivery problem. The standalone CSS is retained as an editable reference; after future CSS changes it must be synchronized with the inline style block. JavaScript is still loaded from `app.js`. Semantic HTML defines landmarks and eight sections. CSS handles layout and responsive presentation. JavaScript manages the translation dictionary, updates text and metadata with text-safe DOM APIs, and remembers the chosen language when browser storage is available. The source is deployed as-is in InfinityFree `htdocs/`.

## Navigation
A persistent language selector and anchor navigation to all major sections. The same page structure remains visible in each language. A skip link and visible keyboard focus support keyboard users. Navigation wraps or stacks on a narrow screen; content cards become one column.

## Language switching
Use kk, ru and en translation maps with the same keys. Set `document.documentElement.lang` on switching, then update navigation, headings, text, buttons, labels and title/description. Preserve the current section. Default to a supported language if saved state is unavailable or invalid. Use the exact required data-testid and data-section attributes.

## Storage
Only an optional language preference is stored locally in the visitor's browser. No personal information, analytics, server database or authentication. Catch storage access failures and keep the site usable.

## Design decisions and trade-offs
| Decision | Alternative | Rationale and trade-off |
|---|---|---|
| Static site with vanilla HTML/CSS/JS | React or PHP backend | Faster deployment and audit, no build dependencies; more manual DOM updates. |
| One page with a shared translation dictionary | Three separately maintained pages | Preserves location and avoids duplicated markup; JavaScript is needed for switching. |
| Public professional link instead of contact form or login | Backend form or authenticated area | Minimizes privacy/security risks and hosting complexity; cannot accept messages directly. |
| No external assets or font downloads | Remote UI frameworks and images | Reduces copyright, network and load risks; fewer ready-made visuals. |

## Reused components
No third-party UI components used. Use semantic browser controls and system fonts. Record any new reuse in `LICENSES.md`.

## Hosting revision decision
| Decision | Alternative | Trade-off |
|---|---|---|
| Embed the verified stylesheet into the deployed HTML | Continue depending on a separate CSS request | The student confirmed that the appearance returned. The exact cause of the original external CSS failure was not isolated. This workaround improves reliability in this hosting case, but creates two CSS copies that need synchronization. |
