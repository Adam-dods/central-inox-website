# Project history and decisions

This record describes the CENTRAL INOX website through **version 173**, published 31 December 2026 (Sites source commit `5d8b03d54c673b9ab3ee1026127e8f183370692a`). The earlier v93 and v99 records remain historical checkpoints. Dates and evidence come from source comparisons, verified Sites version records and the owner's review history.

## Why the site was made

CENTRAL INOX needed a company site for customers to discover stainless steel product families and ask for a quote. Adam chose a low-cost static approach, without a product-price database or application backend. Product dimensions, grades, quantities and technical requirements guide each enquiry; no public prices are promised.

## How it developed

| Period | Work and decision |
| --- | --- |
| 5–6 October 2026 | Began with Home, Products and Contact, a catalogue route, company branding, product imagery, contact details and quote calls to action. The custom domain was added during the initial period. |
| November 2026 | Aligned canonical routes, expanded product content and images, and revised navigation and languages. Some revisions were reverted; individual motives cannot be reconstructed reliably from generic commit subjects. |
| 4–6 December 2026 | Added detail pages for product families, progressed the catalogue reader, and refined responsive layouts and translations. The original three-page idea grew into Home, About, Products, Catalogue, Contact, Privacy, and 13 product-family pages. |
| 11–12 December 2026 | Reworked About into a more compact editorial layout, and revised product cards, search, category navigation, contact panels, translation behavior and mobile presentation in response to Adam's screenshots and feedback. |
| 12 December 2026 | Version 93 made the machining product card image eager-loaded with explicit dimensions and a same-origin path after a blank-image report. One live browser session confirmed it loaded; that does not establish behavior on all devices or caches. |
| 14–15 December 2026 | Versions 94–99 refined selected page titles and meta descriptions, introduced a shared full-width machining feature on Home and Products with a responsive layout, reduced desktop vertical spacing on Home, Products and Catalogue, and added `data-nosnippet` handling for repeated header/footer elements. These changes are present in the v99 source; their search and device outcomes have not been independently measured. |

| 16–30 December 2026 | Expanded and refined product photography, homepage finder and machining feature, About/Contact/Catalogue layouts, cookie consent, privacy page, mobile navigation, French typography and Arabic/Hebrew RTL behavior. Reworked mobile hero height and copy placement, and configured three enquiry recipients. These changes are visible in the later source; not every release was independently audited. |
| 31 December 2026 | v169 refined touch targets; v170 addressed desktop arrow alignment and an overly bright dropdown scrollbar; v171 redistributed the desktop rail into complete slide groups; v172 applied responsive grouping to mobile. The desktop and mobile corrections were published and the live v172 assets were confirmed. v173 then aligned browser-side policy metadata across all 19 pages. |

## Design choices

- Navy `#041226`, red `#d91f26`, white and pale steel gray form the visual system. Dark hero and footer sections frame lighter product content.
- Large headings, editorial dividers and technical labels give business and product information a clear hierarchy.
- Product cards link to detailed family pages. Mobile CSS and a horizontally scrollable category rail support smaller screens.
- French is the primary language. The client code contains nine language codes; full translation quality across every page has not been independently verified.
- Adam used industry-site screenshots for structural inspiration and an editorial About reference. These references do not establish that code or assets were copied from those sites.

## Adam's role and assistance

Adam set the company requirements, chose the domain, supplied and reviewed brand and product references, repeatedly evaluated published pages, and directed corrections for layout, imagery, language behavior and mobile use. Implementation and iteration were assisted by ChatGPT/Sites; Lovable was used for an About-page preview. The project record does not assign authorship of every line of code or individual photograph.

## Changes and evidence limits

| Issue | Response | Evidence limit |
| --- | --- | --- |
| About page scale, dropdown alignment and translations | Several visual and content revisions | No complete cross-browser regression record |
| Mobile language control and product category overflow | CSS and JavaScript changes after user reports | v172 browser checks cover five phone viewport widths; physical devices still require verification |
| Blank or mismatched product images | Updated paths, visibility rules and the final machining-card load behavior | The v93 card was seen loading in one browser session |
| Contact density, hero height and footer overlap | Layout revisions following screenshots | Current appearance was not measured across all devices |
| Search visibility | Canonical tags, metadata, structured data, robots and sitemap | Branded discovery observed; generic ranking is not guaranteed |

The v172 Products rail was checked across five simulated phone widths and all nine languages; the rest of the site still needs a complete end-to-end audit. Form delivery, physical phone behavior, catalogue interactions and Search Console coverage were not rechecked for this documentation update.

## Changes since the measured v93 export

The source comparison from `d5ad7df` to `8282a75` spans six commits and changes 25 files. The machining feature uses `machining-feature.css` and a small decorative SVG. Desktop spacing is adjusted in `home-desktop-compact.css` and `secondary-desktop-compact.css`. Selected titles and descriptions now name the product or quote request more specifically, including Home, Contact, Tôles, Raccords and Robinetterie. `seo-chrome.js` marks repeated navigation/footer elements with `data-nosnippet`; whether a search engine honors this is outside the source record. The sitemap and page count are unchanged in this comparison. The v93 asset inventory and byte measurements elsewhere in this repository remain historical measurements for that export. See the separately measured v172 figures in [Building notes](BUILDING_NOTES.md).

## v172 — responsive category navigation

The V99-to-V172 source comparison changes 133 files. Targeted final revisions:

| Version | Change | Validation |
| --- | --- | --- |
| 170 | Dark, thin product dropdown scrollbar; reposition controls | Desktop and mobile-width checks, Ressorts dropdown opened and scrollable |
| 171 | Full-width desktop rail, partitioned into complete groups with evenly distributed spacing | At 1365px, 7 + 6 categories; no horizontal page overflow; both desktop slides tested |
| 172 | Adaptive mobile pages: two compact labels where they fit, single centered long labels; scroll snapping and 45px rendered arrow targets | 320/345/375/390/430px simulated viewports; all nine languages on narrow viewport; French and Arabic arrow navigation; desktop retained seven categories in first group |

Version 172 remains the recorded navigation checkpoint. These are targeted browser checks, not physical iPhone tests. No third-party media or private full source has been added to this public repository.

## v173 — browser-side policy alignment

The saved deployment succeeded on 31 December 2026. Comparing v172 and v173 archives, all 19 HTML pages changed and one hosting-policy file was added. JavaScript, CSS, images and PDFs are byte-identical; no file was removed. A static parse verified content and referrer policy metadata in 19/19 pages. This is not an independent penetration test or proof of runtime host-level enforcement. No layout or Search Console changes are claimed for v173.
