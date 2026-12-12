# EDENDAY SEO operations and setup

## Canonical domain

`seo-config.json` is the single source for the canonical origin. It currently uses `https://edenday.ae`, based on the business email and site contact details; confirm that this domain is the public production domain before submitting the sitemap. Update the canonical tags, sitemap, robots.txt and llms.txt together if the verified domain differs. Configure the hosting provider to permanently redirect HTTP and any alternate hostnames to the canonical HTTPS host.

Run `scripts/build-seo.ps1` from the repository root before deployment after adding or removing public HTML pages. It reads `seo-config.json`, refreshes per-page metadata and structured data, and rebuilds `sitemap.xml`, `robots.txt` and `llms.txt`.

Static page URLs retain their existing `.html` paths. Do not redirect these paths to new routes without hosting redirects in place.

## Search Console and Bing Webmaster Tools

1. Verify the canonical domain with DNS ownership verification where possible.
2. Add the site in Google Search Console and Bing Webmaster Tools.
3. Add the actual verification token in the relevant page `<head>` or DNS record. Keep actual tokens out of source control when possible.
4. Submit `https://edenday.ae/sitemap.xml` after confirming the domain and deployment.
5. Inspect the home page, important service pages and product collections; review indexing reports and crawl errors regularly.
6. Use Bing's IndexNow only after obtaining a site key and placing its key file at the required public path. No key is included in this project.

## Analytics and conversions

No measurement IDs are configured. Add the organization's GA4 measurement ID or GTM container only after the appropriate privacy and consent setup is in place. Track quote form submission as `generate_lead`; track `click` events for `tel:`, `mailto:` and `wa.me` links. The website's enquiry form opens a prepared WhatsApp message; it does not itself transmit a form submission to EDENDAY. Treat an outbound WhatsApp handoff as a click, not a confirmed lead.

## Business Profile and local presence

Use the real Ajman business address and current service area when completing the Google Business Profile. Verify the business's actual category against the services offered. Add original project and premises photos, keep phone/email/name consistent across listings, request feedback from genuine customers, and respond helpfully without incentives. Do not create listings for emirates where EDENDAY has no staffed location.

## Content and keyword mapping

| Page group | Search intent and themes |
| --- | --- |
| Home | Branding, printing, packaging and corporate gifts in the UAE |
| About / work / process | EDENDAY company, print partner in Ajman, production process, project examples |
| Product collections | Business cards, brochures, books, packaging boxes, corporate gifts, invitations, signage |
| Product items | Product-specific printing and customization terms, with UAE delivery context |
| Printing and packaging services | Digital and offset printing, packaging, promotional gifts, signage and event coordination |
| Brand & Digital services | Digital marketing, web and app development, content creation, SEO, UI/UX, identity, analytics, logo/poster design, videography, promotion and social media management |
| Contact / catalogues / FAQs | Quote requests, contact EDENDAY, product catalogue and ordering questions |

No keyword volume or ranking estimates are claimed. Expand content around customer questions only when EDENDAY can provide useful, accurate answers.

The 13 Brand & Digital routes have their own primary and secondary keyword groups, unique metadata, FAQs, relevant internal links and service schema. See [the separate Brand & Digital audit](BRAND-DIGITAL-SEO-REPORT.md) for the page-by-page mapping and remaining content requirements.

## Editorial roadmap

Publish these only when EDENDAY can add original guidance and examples. Link each article to its relevant live collection or service and the contact page:

1. A practical guide to choosing corporate gifts in the UAE.
2. How to choose corporate gifts for employees, clients and events.
3. Useful promotional products for UAE business campaigns.
4. How consistent brand identity supports business communications.
5. How to plan custom product packaging: structure, materials and finish.
6. Business-card printing: paper stocks, finishes and artwork preparation.
7. Corporate branding ideas for launches, offices and events.
8. Planning print and branding for exhibitions and corporate events.
9. Choosing between digital and offset printing for a project.
10. Corporate gift ideas for employee welcome kits and client appreciation.

Use real production photos and confirmed specifications. Add an author and publication date, preserve a useful update date, and apply Article schema only after an article is actually published.

## 90-day plan

- **Days 1–30:** Confirm production domain; deploy canonical and sitemap files; verify Search Console and Bing; submit sitemap; inspect index coverage; ensure business profile data matches the site.
- **Days 31–60:** Add original project photography and descriptive captions; improve high-priority product pages with genuine specifications, options, artwork guidance, lead times and delivery details; obtain consented customer case studies.
- **Days 61–90:** Publish two or three useful guides based on real customer questions (corporate gift selection, business-card finishes, packaging choices); link each guide to relevant product/service and quotation pages; review Search Console queries and leads, then prioritize content by evidence.

## Audit notes and remaining manual checks

The project is a static HTML/CSS/JavaScript website. Product, service and supplementary service page shells render their main content through JavaScript; their scripts provide page-specific H1s and content, so inspect the deployed pages with a crawler renderer after each major content change. The product-detail routes use product-specific catalogue data and are included as separate pages. The repository contains no verified street address, social profile URLs, Search Console tokens, analytics IDs, or production-domain redirect configuration. Existing company story copy includes customer counts, years and a rating; confirm those claims are current before relying on them in new content. No ratings/reviews were added to schema. Core Web Vitals and indexing status require live deployment measurements and are not asserted here.

The initial code audit found generic/repeated metadata on product collections, no canonical or social metadata system, no sitemap or robots file, inconsistent category labels, two homepage H1s, and a product-detail renderer with an unverified Dubai address/email. These were addressed in the implementation. Static HTML images already had alt attributes; hero images rendered from JavaScript now receive high fetch priority and async decoding. The repository has many lazy-loaded supporting images but few explicit dimensions; measure layout shift and add verified dimensions during the next image optimization pass.

Before launch, manually confirm canonical domain, redirects, all sitemap URLs return HTTP 200, mobile experience, form conversion handling, image descriptions, and structured data with Google's Rich Results Test / Schema Markup Validator. Confirm the exact office address, GBP details, service-area eligibility, current company statistics and authentic social profile URLs with the business owner before publishing any additions.
