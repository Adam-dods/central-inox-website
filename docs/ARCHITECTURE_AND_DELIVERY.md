# Architecture and delivery · version 173

This describes the documented CENTRAL INOX snapshot and the choices behind it. It is a case study, not a deployable source package or a set of account/DNS instructions. [Building notes](BUILDING_NOTES.md) cover the visual and language decisions.

## From domain to visitor

| Layer | What this project used | Why / evidence boundary |
| --- | --- | --- |
| Domain | `centralinox.site`, purchased through Namecheap (session record, October 2026) | A short company address; current registrar and renewal settings were not rechecked here |
| DNS | Namecheap BasicDNS in the project record | Connects the domain to hosting; the current authoritative records were not copied or verified, so no values are published here |
| Hosting and TLS | ChatGPT Sites reports Cloudflare hosting, active custom domain and SSL | The v173 deployment returned success on 31 December 2026; account settings are outside the export |
| Deployment root | `dist/` selected in private `.openai/hosting.json` | Static HTML, CSS, JS and assets served at the web root; configuration and full tree stay private |
| Pages | 19 HTML files: Home, About, Products overview, 13 product-family pages, Catalogue, Contact and Privacy | Separate routes for company story, range discovery, product detail, enquiry and privacy |
| Enquiries | Contact form posts multipart data to FormSubmit.co; one primary and two CC recipients | No custom backend in the snapshot; actual mail delivery and attachments require a controlled live test |
| Catalogue | PDF reader using StPageFlip | Third-party MIT notice is documented; catalogue PDFs are withheld pending rights review |
| Browser policy | Content and referrer policy metadata on all 19 HTML pages | Export verified; host-level policy enforcement is separate |
| Search visibility | Page metadata/canonicals, `robots.txt`, `sitemap.xml`, homepage structured data | Search Console indexing status was not rechecked; metadata does not guarantee ranking |

A visitor follows **domain → hosted static page → product overview or family page → quote request**. The browser loads remote fonts and may follow links to maps, WhatsApp or Facebook. The full archive includes a generated hashed homepage JS/CSS bundle whose original component source/build command was not available.

## Why these pages

1. **Home:** orient a new visitor and offer a clear route into products or contact.
2. **About:** tell the company story and present the range without crowding the opening page.
3. **Products overview:** let visitors scan families and search; complete slide groups adapt to desktop and phone widths, with RTL support.
4. **13 family pages:** put relevant forms, grades, dimensions and enquiry paths near each product group. Stock and prices are not asserted as fixed online.
5. **Catalogue:** offer a document-reading route; the PDFs and embedded imagery are not republished here.
6. **Contact:** collect enough information for a quotation without building a new server application.
7. **Privacy:** explain the public site's data-handling context; the actual policy should be kept aligned with live services.

The first request was a small company site. These routes appeared over October–December 2026 through review and iteration; they are not a mandatory blueprint for every business.

## How to apply the approach to another site

- Decide who the site serves and what one useful next action is. Draw the shortest journey from the landing page to that action.
- List only needed page types, then write each page's job, required content and navigation links. Keep product-family pages consistent with a shared structure.
- Choose domain ownership and hosting deliberately. Verify live DNS, TLS, redirects and renewal in their accounts; do not copy somebody else's DNS values.
- Keep brand colors, type scale, spacing, responsive navigation and language dictionaries coherent across routes. Test RTL layout as a layout, not only a translation.
- Use an owner-approved form destination and test mail/attachment delivery with harmless data. Review privacy wording and external services.
- Verify every route, product image and contact action on a phone and desktop; inspect the network and browser console. Validate sitemap and indexing separately.
- Track each media asset's source and redistribution rights. A publicly visible image does not mean it is licensed for another repository.

## What is still unverified

Current registrar/DNS records, FormSubmit delivery, complete translation coverage, all device layouts, every product link, current Search Console coverage and catalogue/media redistribution rights. The historical v93 machining-card image loaded in one observed browser session; v172 navigation was tested in simulated phone widths and all nine languages. See [technical notes](TECHNICAL_NOTES.md), [project history](PROJECT_HISTORY.md) and [asset provenance](ASSET_PROVENANCE.md) for the evidence boundaries.
