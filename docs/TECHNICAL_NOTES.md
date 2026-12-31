# Technical notes · version 173

> Current deployment: v173, 31 December 2026. [Project history](PROJECT_HISTORY.md) documents changes; [Building notes](BUILDING_NOTES.md) contains separate v93, v172 and v173 byte measurements. The asset ledger is historical v93.

## Scope of the available source

The owner-held version 173 export has directly edited HTML, CSS and browser JavaScript under `dist/`, alongside a generated, hashed homepage JavaScript/CSS bundle. The original component source and build configuration for that bundle are absent. There is no `package.json` or documented command that reproduces it. This is not a complete framework development project.

The public repository documents this implementation. The original export and code snapshot are held privately by the owner. The public pages and this repository do not grant permission to copy or sell the project-specific implementation; see [Rights reserved](../LICENSE.md). The StPageFlip component has a separate MIT license and notice.

## Architecture and services

| Layer | Verified implementation | Limit |
| --- | --- | --- |
| Pages | Static HTML/CSS/JavaScript, 19 HTML files including 13 product-family pages; 322 deployable files total (excluding private hosting manifest) | The original homepage bundle source is missing |
| Hosting | ChatGPT Sites on Cloudflare, with `dist` as the deployment root | Account and DNS settings are outside the export |
| Enquiries | FormSubmit.co multipart contact form with one primary and two CC recipients | Delivery and attachment behavior were not retested for this report |
| Typography | Google Fonts and system fallbacks, varying by page | Served font versions can change |
| Catalogue | PDF reader with StPageFlip | Exact deployed dependency version unknown; PDFs have unresolved provenance |
| Browser policy | Content and referrer policy metadata on all 19 HTML pages | Host-level policy enforcement requires separate verification |
| Search | Canonical metadata, structured data, robots and sitemap | Current Search Console coverage was not rechecked |

The site also links to Google Maps, WhatsApp and Facebook. No known analytics script was found in the source scan, but the scan is not proof that every third-party telemetry mechanism is absent.

## Local review of the private export

From the directory containing `dist/`, serve the static files at the web root:

```sh
python3 -m http.server 8000 --directory dist
```

Open `http://localhost:8000/`. Extensionless routes on the live site require host routing to the corresponding `.html` files. Some absolute navigation, canonical URLs and form redirects target `centralinox.site`; local preview is not an isolated clone. When migrating to a different domain, update these along with robots, sitemap, structured data, form activation and verification files. There is no build step for the directly edited static files. Do not assume `npm build` can regenerate the hashed homepage bundle.

## Validation before changes go live

1. Open all pages and 13 product-family routes; inspect console and network requests.
2. Check desktop and actual phone layouts, language switching and persistence, and the category navigation.
3. Test the form with owner-approved recipients and non-customer test data, including attachments.
4. Verify PDF reading and downloads after rights clearance.
5. Check sitemap, canonical URLs, redirects and Search Console coverage.
6. Confirm image rights, availability claims and product details before reuse.

The v93 machining-card image loaded in one observed live browser session. v172 was checked for complete category labels, navigation, responsive layout and RTL on simulated devices; the rest of the checklist is not claimed as completed. Version 93 and the earlier 12 December export were reported from the same source commit; byte-for-byte ZIP identity was not rechecked.
