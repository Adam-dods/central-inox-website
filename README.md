<div align="center">

<img src="assets/central-inox-logo.png" alt="Central Inox company logo" width="260">

# CENTRAL INOX

### Company website · Casablanca, Morocco

**A practical product journey from technical requirement to quote request.**

[![Website](https://img.shields.io/badge/Website-centralinox.site-d91f26?style=for-the-badge)](https://centralinox.site/)
![Project](https://img.shields.io/badge/Project-Case_Study-041226?style=for-the-badge)
![Site](https://img.shields.io/badge/Documented_Site-v99-36566e?style=for-the-badge)
![Source](https://img.shields.io/badge/Source-Private-555555?style=for-the-badge)
![Rights](https://img.shields.io/badge/Rights-Reserved-bd1b22?style=for-the-badge)

[Visit the website](https://centralinox.site/) · [Project story](docs/PROJECT_HISTORY.md) · [Implementation examples](examples/README.md) · [Building notes](docs/BUILDING_NOTES.md) · [Architecture](docs/ARCHITECTURE_AND_DELIVERY.md) · [Technical notes](docs/TECHNICAL_NOTES.md) · [Asset provenance](docs/ASSET_PROVENANCE.md)

</div>

---

## The brief

CENTRAL INOX supplies stainless steel products for professional and industrial needs in Casablanca. The site helps a visitor find the relevant product family, understand which dimensions, grade, finish or technical document to specify, and send an enquiry. Products are quoted to requirements; the website does not publish prices.

The project began as a small company presentation and changed through repeated reviews of the actual pages. It now includes an About page, product overview, **13 product-family pages**, catalogue, contact page and privacy page. The homepage brings these routes together.

| Project fact | Documented state |
| --- | --- |
| Public website | [centralinox.site](https://centralinox.site/) |
| Delivery | Static HTML, CSS and JavaScript through ChatGPT Sites on Cloudflare |
| Product detail | 13 family pages in the available export |
| Languages | Nine language codes in client code; complete coverage across every page is unverified |
| Contact | FormSubmit.co enquiry flow; delivery was not retested for this case study |
| Site update | Version 99, published 15 December 2026; source commit `8282a75758a09aa3765491d9f1fe0918395e0b79` |
| Measured export | Version 93, deployed 12 December 2026; the measurements below still refer to this earlier export |

## How the work evolved

1. **Start with the customer's question.** Structure the company information, product range and contact route so a visitor can ask for a useful quote without guessing which details matter.
2. **Make the range navigable.** Expand the first Products page into family pages with specifications, product cards, category navigation and search.
3. **Refine the visual language.** Apply navy `#041226`, red `#d91f26`, technical labels, editorial dividers, clear headings and image-led product sections.
4. **Review on real layouts.** Iterate on About-page density, contact panels, translations, mobile category scrolling and language controls after screenshots and device feedback.
5. **Fix what the published site showed.** Address blank product-card images and adjust the final machining-card image load in v93. One live browser session verified that image loaded; broader device coverage remains to be tested.
6. **Refine the published pages.** Versions 94–99 add a shared machining feature across Home and Products, tighten desktop spacing on Home, Products and Catalogue, update selected page titles and descriptions, and mark repeated header/footer content with `data-nosnippet`. These are source changes; search results and cross-device appearance have not been independently revalidated for v99.

The [project history](docs/PROJECT_HISTORY.md) records the October–December 2026 phases, design references, fixes and the limits of the evidence.

## Languages and selected code

GitHub's **Languages** panel reflects the small public [HTML, CSS and JavaScript examples](examples/README.md) in this case study. It does **not** measure the privately held full website. The [version 93 measurement and method](docs/BUILDING_NOTES.md#technologies-and-measured-language-mix) describe the available editable snapshot separately.

## My role

I set the company requirements and domain direction, supplied and reviewed brand and product references, made layout and content decisions, checked published pages on my devices, and directed repeated corrections. ChatGPT/Sites assisted implementation and iteration; Lovable was used for an About-page preview. There is no reliable per-line record to claim that I manually authored every file or image.

## What is verified

The Sites record shows v99 as the current published version, with source commit `8282a75`. The earlier v93 export contains 19 HTML pages, static styling and browser scripts, plus a generated homepage bundle whose original component source is unavailable. The v93 machining-card image was observed loading in one live browser session. The v99 changes were reviewed in source, but no full browser or Search Console verification is claimed here.

| Needs further validation | Why |
| --- | --- |
| Form delivery and attachments | Source configuration alone does not prove mailbox delivery |
| All translations and mobile devices | Nine language codes do not establish complete copy or layout coverage |
| Catalogue reader and every product link | A full route and interaction matrix was not retained |
| Asset licensing | Many third-party or unclear origins need permission before redistribution |
| Search Console coverage | Current indexing status was not rechecked for this record |

Read [architecture, services and local review notes](docs/TECHNICAL_NOTES.md) and the [152-entry asset ledger](docs/asset-ledger.csv).

## Repository and rights

This repository is the **public case study**. The website's source archive, generated bundle, photographs, product-media collections, PDFs and deployment settings are kept outside this public repository. The company logo above is the one approved brand asset published here.

The three [adapted examples](examples/README.md) are limited excerpts for explanation, not the full website source. The project-specific work is **rights reserved**: this repository grants no permission to reuse it as a template, resell it or build another company's site from it. Central Inox branding belongs to its rights holder; third-party components retain their own licenses, including [StPageFlip's MIT notice](docs/THIRD_PARTY_NOTICES.md). See [LICENSE.md](LICENSE.md) and [asset provenance](docs/ASSET_PROVENANCE.md). Public visibility and a rights notice cannot technically prevent copying.

---

**Live project:** [centralinox.site](https://centralinox.site/) · **Project direction and review:** Adam El Outtassi
