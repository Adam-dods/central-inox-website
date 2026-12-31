# Building notes: a consistent multilingual company site

This is a practical record from the CENTRAL INOX case study through version 173, not a template or the complete website source. [Project history](PROJECT_HISTORY.md) distinguishes verified files, session-recorded decisions and work still needing validation.

## Technologies and measured language mix

The available deployable snapshot uses static HTML, CSS and browser JavaScript. The site was delivered with ChatGPT Sites on Cloudflare; its available export has no recorded package manifest or reproducible source build for the generated homepage bundle.

### Current v173 snapshot

| Language | Files | Bytes | Share |
| --- | ---: | ---: | ---: |
| JavaScript | 35 | 1,328,725 | 47.2% |
| HTML | 19 | 892,751 | 31.7% |
| CSS | 63 | 594,377 | 21.1% |

**Measurement:** 2,815,853 uncompressed bytes across 117 HTML/CSS/JS files, excluding hashed `home-assets/index-*` bundles as below. The deployable snapshot contains 322 files totaling 68,087,272 bytes, excluding the private hosting manifest and including two PDFs. Compared with v172, only the HTML pages changed and one hosting-policy file was added.

### Historical v172 snapshot

| Language | Files | Bytes | Share |
| --- | ---: | ---: | ---: |
| JavaScript | 35 | 1,328,725 | 47.2% |
| HTML | 19 | 890,763 | 31.7% |
| CSS | 63 | 594,377 | 21.1% |

**Measurement:** 2,813,865 uncompressed bytes across 117 HTML/CSS/JS files in v172, using the same exclusion of hashed `home-assets/index-*` bundles. The complete deployable `dist/` contains 321 files totaling 68,084,986 bytes, including two PDFs. These are byte counts, not development effort or GitHub language statistics.

### Historical v93 snapshot

| Language | Editable snapshot files | Bytes | Share |
| --- | ---: | ---: | ---: |
| JavaScript | 26 | 1,154,497 | 49.5% |
| HTML | 19 | 820,737 | 35.2% |
| CSS | 28 | 355,086 | 15.2% |

**Measurement:** uncompressed file bytes for `.html`, `.css` and `.js` under `dist/` in the v93 export, excluding the generated hashed homepage JS and CSS (`dist/home-assets/index-*.js/css`). Images, fonts, PDFs and metadata are excluded. Total counted: **2,330,320 bytes across 73 files**. Percentages are rounded, so they sum to 99.9%. File size describes this snapshot; it is not a measure of effort, authorship or GitHub's own language statistics.

## 1. Build the visual identity before polishing pages

- **Set a small shared palette.** The recorded CSS uses navy `#041226`, red `#d91f26`, white and pale steel grays. Use navy for structural areas, red for emphasis and actions, and light backgrounds for readable product details.
- **Give elements consistent jobs.** Reuse heading scale, narrow technical labels, dividers, card spacing and primary enquiry links across Home, Products and Contact. Review each page side by side rather than treating it as a separate poster.
- **Use the company mark deliberately.** Keep enough clear space around the logo, verify it against light and dark backgrounds, and avoid stretching it. The approved logo in this repository is company branding, with reuse reserved to its rights holder.
- **Use a type hierarchy, not a single forced font.** The v93 pages use Archivo/IBM Plex Sans and Barlow/Barlow Condensed in different places, with system fallbacks. Verify actual font loading and legibility instead of claiming one universal font.
- **Treat imagery as illustrative unless provenance says otherwise.** Reserve image dimensions to reduce layout jumps, write useful alt text, and check contrast and cropping on a phone. Do not present third-party product photos as verified company stock.

## 2. Organize languages without breaking layout

The v172 client code contains `fr`, `en`, `ar`, `de`, `zh`, `es`, `pt`, `it` and `he`. **All nine language layouts were checked on the v172 Products rail, including RTL. Complete translated copy across every page has not been independently verified.**

- Keep one stable key per message, with one dictionary per language. Translate navigation, calls to action, product labels, form feedback and image descriptions together; audit missing keys before release.
- Set the document's `lang` and `dir` for the active language. Test Arabic and Hebrew as right-to-left layouts, including arrows, category scrolling, menus, number/unit presentation and focus order. A translated string alone does not fix layout direction.
- Allow labels to grow. Avoid fixed button widths and hardcoded line breaks; test the longest labels on narrow screens. Recheck the language control after changing pages and after reload.
- Normalize search input and indexed product labels, but test real terms in each supported language. The [short search example](../examples/README.md) shows the idea without exposing the full site code.

## 3. Check consistency in real use

1. Open every page on desktop and a real phone: compare logo size, header, spacing, card widths, footer and the quote-request route.
2. Navigate all product families using touch, keyboard and pointer. The category rail should scroll without hiding access to other families.
3. Inspect image requests and failures; verify the most prominent cards first. The v93 machining card was observed loading in one browser session after its loading change, not across every device.
4. Switch each language and revisit the same route. Check untranslated text, overflow, direction and form labels.
5. Test a real enquiry only with an approved mailbox and harmless test content; verify receipt and attachment behavior. That end-to-end test was not retained for this case study.
6. Confirm links, PDF reader, metadata, sitemap and mobile behavior before describing the site as fully validated.

The [asset provenance notes](ASSET_PROVENANCE.md) explain why the full media collection and deployable archive are kept out of this public repository.

## 4. Finish the responsive category rail

The final desktop and mobile layouts group whole category labels rather than hiding clipped labels and leaving a misleading empty gap. Desktop grouping balances natural label widths; mobile pairs compact labels and centers longer labels within their own slide. Recompute groups on resize, language changes and font loading. Preserve the accessible arrow controls and RTL direction. The v172 targeted browser matrix covered 320–430px phone widths and the 1365px desktop viewport. Physical-device checks are still separate.
