# Phase 10 — Analytics & Conversion Tracking

## The funnel you're measuring
```
Ad / post / email ──► Landing page view ──► Buy-button click ──► Gumroad product page ──► "I want this!" ──► Purchase ──► (Refund?)
                              └──► Free kit sign-up (email list) ──► Nurture emails ──► Purchase
```

## Tools (all free to start)
| Tool | Measures | Where it lives |
|---|---|---|
| **Google Analytics 4 (GA4)** | Visitors, sources, CTA clicks, checkout, purchases | Your site (`GA4_ID` in `script.js`) **and** Gumroad (Settings → Third-party analytics) |
| **Gumroad Analytics** | Views, sales, revenue, refunds, by product and referrer. **Gumroad says to trust its numbers over Google's** ([source](https://gumroad.com/help/article/174-third-party-analytics)) | Gumroad dashboard |
| **Meta Pixel** (only once you run Meta ads) | Page views, checkout starts, purchases, for ad optimisation | Your site (`META_PIXEL_ID`) **and** Gumroad settings |
| **MailerLite reports** | Sign-ups, open rate, click rate, unsubscribes | MailerLite |
| **Microsoft Clarity** (optional, free) | Heatmaps and session recordings: where people stop scrolling | Add its snippet to `index.html` |
| **Google Sheet / Excel** | The weekly dashboard (`12-Launch-Dashboard.xlsx`) | Your drive |

## What Gumroad tracks for you [Researched]
From Gumroad's [third-party analytics page](https://gumroad.com/help/article/174-third-party-analytics):
- **GA4 events:** `view_item` (product page), `add_to_cart` ("I want this!" click) and `purchase` (with value).
- **Meta Pixel events:** `ViewContent`, `InitiateCheckout` and `Purchase`.
- **TikTok Pixel:** `ViewContent`, `AddToCart`, `CompletePayment`.
- ⚠️ Gumroad **does not support Meta's Conversions API (server-side)**. If your Meta pixel uses "traffic permissions", add **gumroad.com** (and your gumroad subdomain) to the allow-list, because the Purchase event fires on gumroad.com's receipt page; otherwise **Meta silently drops Purchase events**.
- Ad blockers and privacy settings drop some browser events, so expect GA and Meta to show **fewer** sales than Gumroad.

## What your landing page tracks (already coded in `script.js`)
| Event | When | Sent to |
|---|---|---|
| `page_view` / `PageView` | Page loads | GA4 / Meta |
| `begin_checkout` / `InitiateCheckout` | Any buy button clicked; includes `cta_location` (header, hero, pricing, final, sticky), currency and price | GA4 / Meta |
| `generate_lead` / `Lead` | Free-kit form submitted | GA4 / Meta |
| `select_currency` | USD/INR switch | GA4 |
> The `cta_location` parameter tells you **which button** people click most, which is useful for page improvements.

## Step-by-step setup (about 45 minutes)
1. **Create GA4:** analytics.google.com → Admin → Create account → Property "Declutter Your Plate" → Web data stream → enter your Netlify URL → copy the **Measurement ID** (`G-XXXXXXX`).
2. Paste it into `GA4_ID` in `script.js`, then re-deploy to Netlify.
3. **Gumroad → Settings → Third-party analytics** → paste the **same** GA4 ID, so all purchase data lands in one property.
4. In GA4: Admin → Events → mark **`purchase`** and **`generate_lead`** as **key events** (conversions).
5. **Custom dimension** (Admin → Custom definitions → Create): `cta_location` (event-scoped), so you can report button clicks by location.
6. **Meta (when ads start):** business.facebook.com → Events Manager → Connect data → Web → Pixel → copy the Pixel ID → paste into `META_PIXEL_ID` **and** Gumroad's settings. Use **Test events** in Events Manager to see PageView, InitiateCheckout and Purchase arrive (use your 100% test discount code).
7. **UTM links:** tag every link you share so GA4 knows where buyers came from. Use Google's free Campaign URL Builder:
   - Instagram bio: `?utm_source=instagram&utm_medium=bio&utm_campaign=launch`
   - Email: `?utm_source=mailerlite&utm_medium=email&utm_campaign=sales_email_1`
   - Pinterest: `?utm_source=pinterest&utm_medium=pin&utm_campaign=moong_chilla`
   - Meta ads: `?utm_source=meta&utm_medium=paid&utm_campaign=test1&utm_content={{ad.name}}`
8. **Cookie consent:** if you target EU/UK visitors, show a consent banner before loading GA4 or the Meta Pixel (see Phase 11). A free option is a Consent Mode-compatible banner such as CookieYes' free tier **[check their current free limits]**.
9. **Weekly:** copy the numbers into the dashboard every Monday (15 minutes).

## The metrics and how to calculate them
| Metric | Formula | Where to get it | Healthy early benchmark **[Assumption: rules of thumb, not guarantees]** |
|---|---|---|---|
| Visitors | — | GA4 → Reports → Acquisition | — |
| Landing page views | — | GA4 → Pages and screens | — |
| CTA click rate | Buy clicks ÷ landing views | GA4 `begin_checkout` ÷ page views | 5–15% |
| Checkout visits | — | Gumroad product views / GA4 `view_item` | — |
| Checkout → purchase | Purchases ÷ checkout visits | Gumroad | 20–40% |
| **Landing conversion rate** | Purchases ÷ landing views | Gumroad sales ÷ GA4 views | 1–3% for cold traffic |
| Revenue | Sum of sales | Gumroad | — |
| **Net revenue** | Revenue − Gumroad fees − refunds | Gumroad payouts | — |
| Refund rate | Refunds ÷ purchases | Gumroad | <5% |
| Email opt-in rate | Sign-ups ÷ landing views | MailerLite ÷ GA4 | 10–25% for a free kit |
| Email → purchase | Buyers from email ÷ subscribers | UTM `utm_source=mailerlite` purchases | 1–5% within 30 days |
| **Cost per purchase (CPA)** | Ad spend ÷ purchases from ads | Meta Ads Manager + Gumroad | Must be **< your net per sale** (≈ $11.40 at $14; ≈ $15.75 at $19) |
| **ROAS** | Ad revenue ÷ ad spend | Meta + Gumroad | Break-even ≈ 1.2 at $19 (because about 17% goes to fees) |
| Revenue per visitor | Revenue ÷ landing views | Dashboard | Use this to compare prices |
> **Break-even ROAS** = price ÷ net per sale. At $19: 19 ÷ 15.75 ≈ 1.21. Anything below that loses money **before** counting your time.

## Reading the numbers: what to fix first
| Symptom | Likely problem | Fix |
|---|---|---|
| Lots of views, few buy clicks (<3%) | Headline, offer or audience mismatch | Test a new headline or hero; check traffic is Indian vegetarian |
| Lots of clicks, few purchases | Price shock, checkout friction, tax surprise | Make sure the page price matches Gumroad; mention "taxes may be added"; test the launch price |
| Good sign-ups, no email sales | The nurture isn't building desire | Add a recipe demo email; send the sales email to a segment |
| Refunds >10% | Expectation gap | Re-read refund reasons; clarify "vegetarian, not vegan" and the format |
