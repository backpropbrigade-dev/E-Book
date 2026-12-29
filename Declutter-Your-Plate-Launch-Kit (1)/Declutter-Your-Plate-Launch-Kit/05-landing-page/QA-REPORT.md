# Landing Page QA Report
**Tested:** 26 November 2026 · **How:** the real code, run in headless Chromium (Playwright) on a local server, with axe-core 4.10 (accessibility) and Lighthouse 12.2 (performance, SEO, best practices). Every viewport and behaviour below was actually run, not just read.

## Result in one line
After the fixes: **no layout overflow at any of 8 screen sizes, 0 accessibility violations, 0 console errors, 0 broken links, Lighthouse 99–100 in every category, and 60 of 60 behaviour tests passing.** The page is ready to deploy once you paste your checkout link.

| Lighthouse | Before | After (mobile) | After (desktop) |
|---|---|---|---|
| Performance | 83 | **99** | **99** |
| Accessibility | 95 | **100** | **100** |
| Best practices | 96 | **100** | **100** |
| SEO | 100 | **100** | **100** |
| Largest paint (LCP) | 2.5 s | **1.7 s** | 0.5 s |
| Layout shift (CLS) | 0.275 (poor) | **0.031** (good) | 0.074 (good) |

---

## What I checked and what I fixed
| # | Area | What I found | What I changed |
|---|---|---|---|
| 1 | Pages and sections | All sections rendered. The bonus section always showed, though two of the three bonus files don't exist yet. No "About the author" section existed. | Bonuses now show only when you switch them on in `BONUSES_READY`. Added an author section that stays hidden until you write a bio. Added `404.html`. |
| 2 | Mobile (320, 375, 390 px) | No sideways scrolling. The nav links disappeared on phones with no menu to replace them. Week grid wrapped "1 h" onto its own line. | Added a mobile Menu button (opens and closes, closes on link tap or Esc). Kept hour labels together. |
| 3 | Tablet and desktop (768–1920 px) | No overflow. The 7-day grid was cramped at 861–1000 px. | Grid switches to 4 columns in that range. |
| 4 | Navigation | Anchor links landed under the sticky header. | Every section now stops just below the header. |
| 5 | CTA buttons | All 5 buy buttons worked. Header nav links were smaller than the recommended 44 px tap size. | All tap targets are now at least 44 px. |
| 6 | Checkout placeholder | Placeholder worked, but the banner pushed the page down when it appeared, causing layout shift. | Preview mode now shows a floating notice (no shift). Tested with a fake real link: all 5 buttons switch to it, the notice disappears. |
| 7 | Typography | Fonts swapped visibly as they loaded. | Added size-matched fallback fonts, so text barely moves when Inter and Crimson Pro arrive. |
| 8 | Layout | The launch-price line appearing after load shifted the hero. | Space for it is reserved. |
| 9 | Images | JPG only (about 78 KB could be saved); a 622 px photo shown at 400 px; favicon missing (404 error). | Added WebP versions plus smaller sizes chosen by screen width, the hero image is preloaded, added favicon, home-screen icon and a 1200×630 link-preview image. |
| 10 | Accessibility | Orange text and the orange button failed contrast (3.6:1); yellow kickers on green failed (3.3:1); grey text on the sand panels failed (4.4:1); footer headings skipped levels; notice sat outside landmarks; no skip link; recipe numbers not announced as labelled values. | New colours all pass WCAG AA (button 5.3:1, kickers 4.8:1, grey 5.5:1). Skip link, proper heading order, table caption and row headers, recipe figures as labelled lists, filter results announced to screen readers, form errors announced and marked invalid. axe: 0 violations. |
| 11 | SEO basics | No canonical link, link-preview image used a relative path (WhatsApp and Facebook ignore those), meta description too long, no structured data. | Added canonical, full Open Graph and X card tags, a Book structured-data block (no fake ratings or offers), `robots.txt` and `sitemap.xml`. You replace `YOUR-SITE.netlify.app` once (see `DEPLOY-AND-EDIT.md`). |
| 12 | Performance | See the table above. Recipe cards were built by JavaScript, so they were invisible to search engines and to visitors without JS. | Recipe cards are now plain HTML. Added `_headers` for Netlify caching. |
| 13 | Broken links | None on the page. Favicon request failed. | Fixed. All 9 supporting files load (policies, 404, robots, sitemap, icons, preview image). |
| 14 | Placeholder content | The free-kit form would appear on your live site even with no email platform connected, and its field names didn't match MailerLite's, so sign-ups would have failed. | Form hides itself on the live site until connected. Field names are now settings, preset to MailerLite's, and the form submits without leaving your page. |
| 15 | Privacy, disclaimer, footer | Disclaimer present. Analytics loaded with no consent step, which is a problem for EU and UK visitors. Contact email wasn't clickable. | Cookie consent banner: nothing loads until a visitor clicks Accept, and "Cookie settings" in the footer lets them change their mind. Contact email is now a mailto link. |
| 16 | Technical errors | No JavaScript errors. Meta would have counted every checkout twice (once from your page, once from Gumroad). An invalid `LAUNCH_ENDS` date would fail silently. | Your page now sends a separate "BuyButtonClick" event to Meta. A bad date shows a console warning and falls back to the regular price. |
| 17 | Premium look | Calm, consistent and on-brand. The weak points were the jumpy load and the missing author. | Both fixed. A real author photo and your own food photos are the biggest remaining upgrade. |
| 18 | Persuasive but honest | No fake reviews, ratings, timers, scarcity or "was" prices. All nutrition figures say "estimated". The launch price states its real end date and what it rises to. | Kept as is. Added an allergen FAQ and a currency and tax FAQ, which reduce checkout surprises. |

## Behaviour tests (60 of 60 passed)
- **Preview mode:** notice shows and closes; buy clicks stay on the page and reopen the notice; launch price $14 with "until 14 December, then $19".
- **Live settings** (tested with a fake Gumroad link): all buttons use it; expired launch date shows $19 and hides the launch text; INR switch changes price to ₹499 and the link to the INR product; India time zone defaults to INR; bonuses, author and "plus 3 bonuses" line appear; consent appears before analytics and GA4 loads only after Accept.
- **Interactions:** recipe filters (4 breakfasts, 8 mains, 5 quick, 12 all); email validation; mobile menu; Escape key; sticky buy bar shows mid-page and hides at pricing; first Tab reaches the skip link.
- **Without JavaScript:** all 12 recipes show and buy buttons fall back to the pricing section.

## What I could not test
- **Real Gumroad checkout and pop-up overlay.** That needs your live product. Do a test purchase with a 100%-off code.
- **Real MailerLite or Kit sign-up.** Tested the form's address and field names, not a real subscription. Kit forms may also need a captcha.
- **GA4 and Meta actually receiving data.** I confirmed the scripts load after consent; check GA4 Realtime and Meta Test Events yourself.
- **Real iPhones and Android phones.** I used Chromium emulation, not Safari or real devices. Open the live link on an iPhone and an Android phone before sharing.
- **Screen readers.** Checked with axe and by reviewing labels, not with VoiceOver or TalkBack.
- **Netlify hosting.** Compression and the `_headers` caching apply only once deployed; Lighthouse's remaining notes about compression and caching come from my local test server.
- **Older browsers** (Safari before 16.2): a solid colour fallback is in place for the header, but it wasn't run.
