# AkshHQ Studio site checklist

The public site keeps the established black/ice typography, purple-accented calls to action, interactive project carousel and alternating light/dark sections. The positioning is now e-commerce solutions and business automation & software.

## Implemented
- [x] Clear flagship offerings and targeted calls to action.
- [x] Six updated project case studies, twelve current website screenshots, filter controls and screenshot gallery; stable project anchors.
- [x] Supporting services, delivery process, founder information and company social links.
- [x] Service-aware project brief with required business, reply email and objective, optional website, requirements, timeline and budget.
- [x] Real enquiry delivery using the authorized Google Apps Script MailApp endpoint, with client/server validation, consent, fixed private recipient, rate limits and duplicate protection. End-to-end delivery and recipient inbox arrival verified using a synthetic enquiry; draft options remain available.
- [x] Search metadata, canonical URL, organization/service structured data and accessible navigation.
- [x] Responsive layouts and reduced-motion support.
- [x] Production TypeScript/Vite build.

- [x] In-page reference-code receipt; desktop/mobile success and error paths tested locally.

## Next steps
- [x] Public delivery diagnostics disabled in production Apps Script version 3; existing endpoint retained.
- [x] Updated layout, copy and delivery reviewed; release authorized.
- [x] Verified GitHub Pages serves the updated AkshHQ positioning, navigation and connected enquiry form.
- [ ] Complete private spreadsheet integration after owner authorization and validate storage-first behaviour, including email quota fallback.
- [ ] Confirm portfolio project links and commercial capabilities as client projects launch.
- [ ] Configure the future akshhq.com domain only after acquisition; update the canonical URL, structured data, sitemap and redirects as appropriate.
- [ ] Once the domain is acquired and verified, migrate delivery to a branded Resend sending address through a secure server-side handler; keep the API key server-side, add SPF/DKIM and verify delivery before switching the form.
- [ ] Add verified case-study outcomes and testimonials when available, with permission.

## Maintenance
Edit `akshhq.html`, `styles/studio.css`, `scripts/studio.js` and `scripts/shared.js` for studio-specific changes. Preserve existing project IDs and the personal portfolio. Run `npm run build`, then check the site at phone, tablet and desktop sizes. The enquiry form posts to the public Google Apps Script web app (project named AkshHQ | Website Enquiries). It uses only MailApp send authorization. Sender and recipient configuration stays in the private script; never add OAuth tokens, credentials or private recipient configuration to the repository. The browser submits URL-encoded form data with format=json and shows an accessible in-page receipt only on a confirmed success and valid server-generated reference. No navigation or opaque-response success. Failed or unconfirmed requests preserve the form values. For maintenance, use Manage deployments to update the existing deployment to a new version; do not create an unrelated URL. Temporary diagnostic status labels contain no submitted values or secrets.
