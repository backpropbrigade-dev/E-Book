# Phase 5: Your Landing Page. How to Edit and Deploy

**Files in this folder**
| File | What it is |
|---|---|
| `index.html` | The sales page |
| `styles.css` | Design: colours, fonts, layout (matches your ebook) |
| `script.js` | **The settings you edit** (top of the file), plus the code that makes things work |
| `privacy.html`, `terms.html`, `refund.html` | Policy drafts. Replace the yellow-highlighted placeholders |
| `404.html` | "Page not found" page (Netlify uses it automatically) |
| `robots.txt`, `sitemap.xml` | Help Google find the page |
| `_headers` | Netlify caching and security settings. Leave it as it is |
| `favicon.svg`, `apple-touch-icon.png` | The browser-tab and home-screen icons |
| `images/` | Photos and page renders from your ebook, in JPG and smaller WebP versions, plus `og-image.jpg` for link previews |
| `QA-REPORT.md` | What was tested, what was fixed, and what still needs a real-device check |

> There are no testimonials, ratings, countdown timers or sales numbers. Add real reviews later, with permission (Phase 7 shows how to collect them).

---

## Step 1: edit your settings (10 minutes)
Open `script.js` in a plain-text editor (Notepad, TextEdit in plain-text mode, or the free VS Code). Everything you change is in the `SETTINGS` block at the top:

| Setting | What to put there |
|---|---|
| `CHECKOUT_URL_USD` | **Your Gumroad product link.** Every buy button uses it, so you paste it once |
| `CHECKOUT_URL_INR` | Optional second Gumroad product priced in rupees. Leave `""` to hide the currency switch |
| `PRICE_USD`, `PRICE_INR` | Regular prices. **Must match Gumroad** |
| `LAUNCH_PRICE_USD`, `LAUNCH_PRICE_INR`, `LAUNCH_ENDS` | Launch price and its last day (`YYYY-MM-DD`). The page switches to the regular price by itself after that day. **You must change the price in Gumroad yourself on the same day.** `""` turns the launch price off |
| `CONTACT_EMAIL`, `OWNER_NAME`, `REFUND_DAYS` | Your details. Refund days must match the refund page and Gumroad |
| `AUTHOR_NAME`, `AUTHOR_BIO`, `AUTHOR_PHOTO` | Optional "About the author" section. It stays hidden until `AUTHOR_BIO` is filled in. True facts only |
| `BONUSES_READY` | Switch a bonus to `true` **only once the file exists and is attached in Gumroad**. While all are `false`, the bonus section stays hidden |
| `NEWSLETTER_FORM_URL` and the three `NEWSLETTER_…` lines | Your email platform's form (Step 2) |
| `GA4_ID`, `META_PIXEL_ID` | Analytics IDs (Phase 10). Visitors are asked for consent before anything loads |
| `GUMROAD_OVERLAY` | `true` opens Gumroad as a pop-up on your page. Gumroad's script adds its own button style, so test it first |

**Preview mode.** While `CHECKOUT_URL_USD` still says `PASTE…`, a yellow notice appears and the buy buttons don't go anywhere. As soon as you paste a real link, the notice disappears and every button goes to your checkout.

## Step 2: connect the free starter-kit form
1. In MailerLite: Forms → Embedded forms → create a form → **HTML code**. Find the `<form action="…">` address. Paste it into `NEWSLETTER_FORM_URL`.
2. In the same embed code, check the input names. MailerLite normally uses `fields[email]` and `fields[name]` plus hidden `ml-submit` and `anticsrf` fields; the settings already match that. **If your embed code shows different names, copy them into the settings.**
3. Using **Kit** instead: set `NEWSLETTER_EMAIL_FIELD: "email_address"`, `NEWSLETTER_NAME_FIELD: "first_name"` and `NEWSLETTER_EXTRA_FIELDS: {}`.
4. Test it with your own email address and check the subscriber appears.

> Once your checkout link is live, the free-kit section hides itself if `NEWSLETTER_FORM_URL` is empty, so visitors never see a form that does nothing.

## Step 3: replace `YOUR-SITE.netlify.app`
After your first deploy (Step 4) you'll know your address. Search and replace `https://YOUR-SITE.netlify.app` with it in `index.html` (6 places), `robots.txt` and `sitemap.xml`, then upload again. This makes link previews on WhatsApp, Facebook and X show the right image.

## Step 4: put it online free with Netlify Drop (about 5 minutes)
1. Go to **app.netlify.com/drop** and create a free account.
2. Drag the **whole `05-landing-page` folder** onto the page.
3. In about 30 seconds you get a live link like `random-name-123.netlify.app`.
4. Site settings → **Change site name** → e.g. `declutteryourplate.netlify.app`.
5. **To update later:** Deploys → drag the folder again.

Netlify compresses files and serves HTTPS for you. Alternatives: Cloudflare Pages (free, drag-and-drop) or GitHub Pages.

## Step 5 (optional, about ₹800–1,500/year): your own domain
Buy `declutteryourplate.com` (or `.in`) from any registrar. In Netlify: Domain management → Add domain → follow the DNS instructions. **Prices vary by registrar; check before buying.** Not needed for launch week.

## Step 6: final checks before sharing
- [ ] Every buy button opens your real Gumroad product, at the same price as the page
- [ ] The yellow preview notice is gone
- [ ] A test purchase works (100%-off discount code in Gumroad)
- [ ] The three policy pages have no yellow placeholders left
- [ ] Contact email and your name show in the footer
- [ ] `YOUR-SITE` replaced everywhere
- [ ] On a real phone: the menu opens, the buy bar appears after you scroll past the top, the form works
- [ ] Bonus cards are showing only for files that exist
- [ ] Paste your link into WhatsApp or the Facebook Sharing Debugger to check the preview image

## Editing text, recipes and photos
- **Text:** find the sentence in `index.html` and type over it. Don't delete the `<` `>` tags around it.
- **Recipe cards** are in `index.html` (search for `R1`). Only use numbers from your book. Keep `data-type` (`breakfast` or `main`) and `data-mins` correct, because the filter buttons use them.
- **Photos:** save your own in `images/` with the same file name, about 1200 × 1200 px and under 250 KB. Also make a `.webp` copy with the same name (free at squoosh.app), or delete the matching `<source … .webp>` line so the browser uses your JPG.
