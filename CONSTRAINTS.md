# Rocket Rooter Spec Preview — Constraints

This document is the source of truth for the Rocket Rooter website preview. Every page, interaction, and claim on the site must stay inside these bounds.

## 1. Numbered requirements

1. The site is a single-page, mobile-ready spec preview for **Rocket Rooter**, a local plumber in Puyallup, WA.
2. Use only these verified business facts. Do not add, infer, or embellish any other business claim:
   - Business name: Rocket Rooter
   - Trade: Local Plumber
   - Address: 13819 Meridian East Ste C, Puyallup, WA 98373
   - Phone display: (253) 200-4377
   - Phone link: `tel:+12532004377`
   - Directory rating: 4.9 / 5 from 261 reviews, attributed to BestProsInTown
   - Facebook: https://www.facebook.com/1460012740897425
   - Instagram: https://www.instagram.com/rocket_rooter
   - Reputation highlights: locally owned Puyallup plumbing team; customer reviews highlight water heater replacement and responsive emergency plumbing service
3. Do not invent or display a public email address.
4. Sticky top header includes Rocket Rooter branding, in-page navigation links, and a prominent click-to-call control showing `(253) 200-4377`.
5. A sticky mobile bottom action bar is visible on small viewports and contains `Call (253) 200-4377` and `Request Estimate`.
6. Hero section targets Puyallup and Pierce County homeowners, uses a clear emergency and plumbing headline, states the verified 4.9 / 5 rating from 261 BestProsInTown reviews in plain text, and offers a call action plus a link to the estimate form.
7. Services section covers exactly these grounded offerings, with no prices:
   - Emergency Plumbing Response
   - Water Heater Replacement & Repair
   - General Residential Plumbing
8. “Why Homeowners Call Rocket Rooter” highlights locally owned Puyallup service, the verified 4.9 rating across 261 BestProsInTown reviews, and documented strengths (water heater replacements and fast emergency response). No fake quotes or reviewer names.
9. Interactive estimate form includes Name, Phone, Service Needed dropdown, and Brief Issue Description.
10. Form validation is client-side. Missing or invalid inputs show clear field errors. The submit button is labeled `Preview estimate request` and does not say Send. A disclosure beside the button tells visitors to call `(253) 200-4377`. A valid submit shows a confirmation message that also displays `(253) 200-4377`. Submission is preview-only: no backend request is made.
11. Contact and Service Area section shows the verified Puyallup address, click-to-call phone, a Puyallup and Pierce County service-area note, and external Facebook and Instagram links.
12. Footer includes this exact note: `Live website preview prepared by Local Web Studio — ready to customize and launch on your domain.`
13. Visual system: navy, paper white, and copper drawn from workwear and pipe materials; sans-serif type; generous spacing; no eyebrows, pill badges, invented logo marks, glow, or identical three-up card rows.
14. All icons and graphics are inline SVG or local assets. No external image hotlinks, no third-party font CDNs, no map embeds, and no analytics scripts.
15. The production build and TypeScript check complete with zero errors.
16. After load and interaction, the page produces zero console errors and zero failed network requests.
17. Accessibility and mobile ergonomics meet WCAG 2.2 AA: a focus-visible “Skip to main content” link targets `<main id="main-content">`; sticky header and mobile bar do not obscure focused controls; text contrast is at least 4.5:1 (3:1 large text); every link, button, and input has a visible 2–4px `:focus-visible` ring; headings stay sequential; every form field has an explicit `<label htmlFor>`; decorative marks beside text use `aria-hidden="true"`; `prefers-reduced-motion` is respected; touch targets are at least 44×44px with 8px spacing; buttons and links use `touch-action: manipulation`; the mobile bar and page padding include `env(safe-area-inset-bottom)`; body text and form controls stay at least 16px on mobile; inline errors use `aria-invalid` and `aria-describedby`; the preview confirmation uses `aria-live="polite"`.

## 2. Out of scope

- Invented testimonials, reviewer names, star quotes, or paraphrased “customer stories”
- License numbers, bond numbers, insurance claims, years in business, founding dates, or crew size
- Business hours, after-hours guarantees, response-time promises in minutes, or “24/7” claims
- Pricing, coupons, financing, warranties, or service-call fees
- Email addresses, contact forms that POST to a server, CRM integrations, or SMS gateways
- Google Maps, Street View, or any third-party embed that issues a network request
- Additional service categories beyond the three grounded offerings
- Multi-page routing, CMS, authentication, or a real estimate-submission backend
- Fabricated social proof such as “trusted by thousands” or “#1 plumber in Pierce County”

## 3. Edge cases

### Viewports
- Mobile: `390x844`. Header, hero, services, form, contact, footer, and the sticky bottom action bar must fit without horizontal overflow. Tap targets remain usable. The bottom bar must not hide the last footer content; the page provides bottom padding equal to the bar height.
- Desktop: `1280x800`. Sticky header shows branding, navigation, and the click-to-call button on one row. The mobile bottom action bar is hidden. Layout uses the wider canvas without sparse, broken columns.

### Form validation
- Empty submit: every required field shows an error; confirmation does not appear; focus moves to the first invalid field.
- Name: required; whitespace-only is invalid; at least 2 characters after trim.
- Phone: required; accepts common US formats such as `(253) 200-4377`, `253-200-4377`, and `2532004377`; rejects letters and too-short numbers.
- Service Needed: required; the placeholder option is not a valid choice.
- Brief Issue Description: required; at least 10 characters after trim.
- Errors appear on submit (and on blur after a field has been edited). Errors clear as the user corrects a field.
- Valid submit: form is replaced or followed by a confirmation that the request was recorded in this preview, and the confirmation displays `(253) 200-4377` as a click-to-call link.
- The form never issues `fetch`, `XMLHttpRequest`, or a native navigation POST.

### External links
- Facebook and Instagram open in a new tab with `rel="noopener noreferrer"`.
- Phone links use `tel:+12532004377`.
- In-page navigation uses hash links (`#services`, `#why`, `#estimate`, `#contact`) and must scroll the target into view below the sticky header.
- No link points at a missing local asset.

### Content honesty
- Rating copy always names BestProsInTown as the source of 4.9 / 5 from 261 reviews.
- Service copy stays within emergency response, water heater work, and general residential plumbing.
- No `TODO`, `FIXME`, lorem ipsum, or placeholder copy anywhere in shipped UI.

## 4. Success criteria

1. `CONSTRAINTS.md` exists in the project root and lists requirements, out-of-scope items, edge cases, success criteria, and a test plan.
2. All numbered requirements in section 1 are implemented on the live page.
3. No fabricated facts from section 2 appear in the UI.
4. `npm run build` and `npm run typecheck` exit 0.
5. `npm test` exits 0 for form-validation unit tests.
6. At `390x844` and `1280x800`, `document.documentElement.scrollWidth` is less than or equal to the viewport width (no horizontal overflow).
7. Clicking each header nav link scrolls to the matching section.
8. Invalid estimate-form submit shows validation errors and does not show confirmation.
9. Valid estimate-form submit shows confirmation that includes `(253) 200-4377`.
10. Browser console reports zero errors during load and the QA click-through.
11. Network log reports zero failed requests (status 4xx/5xx or `net::ERR_*`) during load and the QA click-through.
12. Desktop and mobile screenshots of the finished page are captured as artifacts.
13. Keyboard Tab reaches the skip link first; activating it moves focus to `#main-content`.
14. Invalid fields expose `aria-invalid="true"` and `aria-describedby` pointing at the matching error text. A valid preview submit announces confirmation through `aria-live="polite"`.

## 5. Test plan

1. Write form-validation unit tests first, run them to confirm they fail, then implement validation until they pass.
2. Run `npm run typecheck` and `npm run build`. Both must exit 0.
3. Start the production preview server (or the Vite dev server if preview is unavailable) and open the app in a headless browser.
4. At desktop `1280x800`:
   - Load `/` and confirm hero, rating text, services, why section, form, contact, and footer note.
   - Click Services, Why call, Estimate, and Contact nav links and confirm the matching section is in view. On small screens, open the Menu control first.
   - Submit the empty form and confirm field errors.
   - Submit invalid phone and short description and confirm those errors.
   - Submit a valid request with `Preview estimate request` and confirm the success message and phone number.
   - Confirm Facebook and Instagram `href` values match the verified URLs.
   - Confirm no horizontal overflow.
   - Tab to the skip link, activate it, and confirm focus lands on `#main-content`.
   - Capture a desktop screenshot.
5. At mobile `390x844`:
   - Confirm the sticky bottom action bar is visible with Call and Request Estimate.
   - Confirm the header call control remains reachable.
   - Repeat nav, invalid form, and valid form checks as needed to confirm the layout still works.
   - Confirm no horizontal overflow.
   - Capture a mobile screenshot.
6. During both viewport passes, record console messages and network responses. Fail the run if any console error or failed request appears.
7. Grep shipped source for `TODO`, `FIXME`, placeholder text, invented emails, hours, prices, license numbers, and fake reviewer names. Any hit is a defect.
