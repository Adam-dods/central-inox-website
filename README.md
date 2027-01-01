<div align="center">

<img src="assets/central-inox-logo.png" alt="Central Inox company logo" width="260">

# CENTRAL INOX

### Company website · Casablanca, Morocco

**A practical product journey from technical requirement to quote request.**

[![Website](https://img.shields.io/badge/Website-centralinox.site-d91f26?style=for-the-badge)](https://centralinox.site/)
![Project](https://img.shields.io/badge/Project-Case_Study-041226?style=for-the-badge)
![Site](https://img.shields.io/badge/Documented_Site-v174-36566e?style=for-the-badge)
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
| Pages | 19 HTML pages, including 13 product-family pages |
| Languages | Nine languages, including Arabic and Hebrew RTL; the v172 Products rail was checked in all nine |
| Contact | FormSubmit.co with one primary recipient and two CC recipients; delivery was not retested for this update |
| Site update | **Version 174**, published 1 January 2027; Sites source commit `34a5fdd9e032a3e58f0bbf8be7bfcb124b44c2d0` |
| Measured export | v173: 322 deployable files, 19 HTML pages, 2 PDFs; 2,815,853 bytes of HTML/CSS/JS outside the generated homepage bundle |

## How the work evolved

1. **Start with the customer's question.** Structure the company information, product range and contact route so a visitor can ask for a useful quote without guessing which details matter.
2. **Make the range navigable.** Expand the first Products page into family pages with specifications, product cards, category navigation and search.
3. **Refine the visual language.** Apply navy `#041226`, red `#d91f26`, technical labels, editorial dividers, clear headings and image-led product sections.
4. **Review on real layouts.** Iterate on About-page density, contact panels, translations, mobile category scrolling and language controls after screenshots and device feedback.
5. **Fix what the published site showed.** Address blank product-card images and adjust the final machining-card image load in v93. One live browser session verified that image loaded; broader device coverage remains to be tested.
6. **Refine the published pages.** Versions 94–99 add a shared machining feature across Home and Products, tighten desktop spacing on Home, Products and Catalogue, update selected page titles and descriptions, and mark repeated header/footer content with `data-nosnippet`. These are source changes; search results and cross-device appearance have not been independently revalidated for v99.

7. **Polish the whole experience.** Through December, refine industrial product imagery, the company and privacy pages, cookie consent, form configuration, multilingual typography, RTL, mobile heroes, search and navigation.
8. **Use the available category space.** Versions 170–172 replace partially hidden category labels with complete, responsive slide groups. At the tested 1365px desktop viewport, all 13 families fit in two groups (7 + 6). On phones, compact titles appear two at a time and longer titles receive their own centered slide. The dropdown scrollbar matches the navy menu.

9. **Tighten browser-side policy.** Version 173 adds consistent content and referrer policies across the static pages, keeping the responsive navigation and product content unchanged.
10. **Clarify company identity and discovery.** Version 174 enriches the organization record with verified business identifiers, adds page and breadcrumb metadata to four key pages, clarifies catalogue discovery, and retains the established design and routes.

The [project history](docs/PROJECT_HISTORY.md) records the October–December 2026 phases, design references, fixes and the limits of the evidence.

## Languages and selected code

GitHub's **Languages** panel reflects the small public [HTML, CSS and JavaScript examples](examples/README.md) in this case study. It does **not** measure the privately held full website. The [version 173 measurement and method](docs/BUILDING_NOTES.md#technologies-and-measured-language-mix) describe the available editable snapshot separately.

## My role

I set the company requirements and domain direction, supplied and reviewed brand and product references, made layout and content decisions, checked published pages on my devices, and directed repeated corrections. ChatGPT/Sites assisted implementation and iteration; Lovable was used for an About-page preview. There is no reliable per-line record to claim that I manually authored every file or image.

## What is verified

The Sites deployment records confirm v173 was published on 31 December 2026 and v174 on 1 January 2027. The v174 static validation checked 19 canonical routes, 18 JSON-LD blocks, 1,114 local asset/link references and matching inline CSP hashes, with visible body markup unchanged. Search ranking and indexing outcomes were not measured. The owner-held deployable snapshot contains 19 HTML pages, 322 files and two catalogue PDFs. Comparison with v172 shows changes to the 19 HTML files and one added hosting-policy file; all other files are unchanged. All 19 HTML files contain content and referrer policy metadata. Host-level policy enforcement requires separate confirmation. Browser checks on v172 covered simulated 320, 345, 375, 390 and 430px phone widths, nine language layouts on a narrow viewport, French and Arabic arrow navigation, and the unchanged 1365px desktop rail. The live domain served the v172 scripts and styles. These checks are targeted to the Products navigation, not an exhaustive audit of the whole website.

| Needs further validation | Why |
| --- | --- |
| Form delivery and attachments | Source configuration alone does not prove mailbox delivery |
| All translations and physical mobile devices | Products navigation was checked in browser simulations; complete page-by-page translation and real iPhone behavior remain unverified |
| Catalogue reader and every product link | A full route and interaction matrix was not retained |
| Asset licensing | Many third-party or unclear origins need permission before redistribution |
| Search Console coverage | Indexing is separate from deployment and was not rechecked for this repository update |

Read [architecture, services and local review notes](docs/TECHNICAL_NOTES.md) and the [historical v93 152-entry asset ledger](docs/asset-ledger.csv).

## Repository and rights

This repository is the **public case study**. The website's source archive, generated bundle, photographs, product-media collections, PDFs and deployment settings are kept outside this public repository. The company logo above is the one approved brand asset published here.

The three [adapted examples](examples/README.md) are limited excerpts for explanation, not the full website source. The project-specific work is **rights reserved**: this repository grants no permission to reuse it as a template, resell it or build another company's site from it. Central Inox branding belongs to its rights holder; third-party components retain their own licenses, including [StPageFlip's MIT notice](docs/THIRD_PARTY_NOTICES.md). See [LICENSE.md](LICENSE.md) and [asset provenance](docs/ASSET_PROVENANCE.md). Public visibility and a rights notice cannot technically prevent copying.

---

**Live project:** [centralinox.site](https://centralinox.site/) · **Project direction and review:** Adam El Outtassi
