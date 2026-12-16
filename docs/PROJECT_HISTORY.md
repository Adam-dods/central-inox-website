# Project history and decisions

This record describes the CENTRAL INOX website at [centralinox.site](https://centralinox.site/) through Site version **99**. The original documented export identifies v93 source commit `d5ad7df4c26238dd0264344fee4d85a3c8375ae9` (deployed 12 December 2026). The current Sites record identifies v99 source commit `8282a75758a09aa3765491d9f1fe0918395e0b79` (published 15 December 2026). Dates and evidence come from these source trees, the Sites version record and the owner's review history. Where the record is incomplete, that is stated below.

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
| Mobile language control and product category overflow | CSS and JavaScript changes after user reports | No retained full phone matrix |
| Blank or mismatched product images | Updated paths, visibility rules and the final machining-card load behavior | The v93 card was seen loading in one browser session |
| Contact density, hero height and footer overlap | Layout revisions following screenshots | Current appearance was not measured across all devices |
| Search visibility | Canonical tags, metadata, structured data, robots and sitemap | Branded discovery observed; generic ranking is not guaranteed |

The current form delivery, PDF reader, all languages, accessibility, every product link and Search Console coverage still require end-to-end checks before anyone claims complete validation.

## Changes since the measured v93 export

The source comparison from `d5ad7df` to `8282a75` spans six commits and changes 25 files. The machining feature uses `machining-feature.css` and a small decorative SVG. Desktop spacing is adjusted in `home-desktop-compact.css` and `secondary-desktop-compact.css`. Selected titles and descriptions now name the product or quote request more specifically, including Home, Contact, Tôles, Raccords and Robinetterie. `seo-chrome.js` marks repeated navigation/footer elements with `data-nosnippet`; whether a search engine honors this is outside the source record. The sitemap and page count are unchanged in this comparison. The v93 asset inventory and byte measurements elsewhere in this repository remain historical measurements, not v99 measurements.
