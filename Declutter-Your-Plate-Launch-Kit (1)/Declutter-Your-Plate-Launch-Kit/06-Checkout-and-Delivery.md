# Phase 6 — Checkout & Automatic Delivery
**Verified on 26 November 2026 from each platform's own help pages (linked).** Platforms change their terms, so re-read the linked pages before signing up.

## Platform comparison for an India-based seller
| | **Gumroad** | **Payhip** | Lemon Squeezy | Razorpay / Indian creator stores |
|---|---|---|---|---|
| Fee | **10% + $0.50** per direct sale, plus card processing **2.9% + $0.30** ([source](https://gumroad.com/help/article/66-gumroads-fees)) | Free plan **5%**; Plus $29/mo → 2%; Pro $99/mo → 0%, **plus** Stripe/PayPal/Razorpay processing fees ([source](https://help.payhip.com/article/102-payhip-pricing-plans)) | 5% + 50¢, +1.5% international, +1.5% PayPal ([source](https://docs.lemonsqueezy.com/help/getting-started/fees)) | Razorpay fees "from 2%" per Payhip's help page ([source](https://help.payhip.com/article/368-connect-your-razorpay-account)) |
| Who handles sales tax / VAT? | **Gumroad is merchant of record for all sales and handles sales tax collection and remittance worldwide** ([source](https://gumroad.com/help/article/121-sales-tax-on-gumroad)) | Payhip handles **EU and UK VAT** ([source](https://payhip.com/payhip-vs-gumroad)). US and other taxes: check Payhip's sales-tax help pages | Merchant of record ([source](https://lemonsqueezy.com/pricing)) | You do |
| Payout to India | **Direct to an Indian bank account in INR**, $100 minimum balance, weekly/monthly options, Indian accounts paid on Tuesdays, 2–7 business days ([source](https://gumroad.com/help/article/13-getting-paid)). No Payoneer or Wise ([source](https://gumroad.com/help/article/223-payoneer-and-gumroad)) | Via the processor you connect. Razorpay pays instantly per transaction; Payhip bills its fee monthly to your card ([source](https://help.payhip.com/article/368-connect-your-razorpay-account)) | Bank wire or PayPal ([source](https://lemonsqueezy.com/pricing)) | Indian bank |
| UPI for Indian buyers | Not mentioned in the pages I checked | **Yes, via Razorpay or PayU** (Payhip staff comment, [source](https://payhip.com/blog/new-feature-payhip-integrates-with-11-new-payment-gateways/)) | n/a | Yes |
| Status | Active | Active | **⚠️ "No longer accepting new sign-ups and will shut down on March 31, 2027"** ([source](https://lemonsqueezy.com/pricing)) | Active |
| Beginner ease | Very easy | Easy | n/a | Medium |

## Recommendation: **start with Gumroad**
**Why:** As an India-based beginner selling mostly abroad, the hardest parts are **international sales tax/VAT** and **getting paid in India**. Gumroad does both: it's merchant of record worldwide, and it pays out to an Indian bank in INR. The higher fee (about 17% of a $19 sale, see Phase 4) is the price of not having to register for VAT or US sales tax anywhere. It also has built-in GA4, Meta Pixel and TikTok tracking, email workflows, discount codes and a $0 product option for your lead magnet.

**Plan B for India (add in weeks 3–4 only if Indian buyers ask for UPI):** Payhip free plan + Razorpay for a ₹ product. You'd then be responsible for your own GST on those Indian sales. Talk to a CA first (Phase 11).

**Things to know [Researched]:**
- You need **$100 in earnings before your first payout** ([source](https://gumroad.com/help/article/13-getting-paid)), and you **can't send emails through Gumroad until you've earned $100 after fees and received a payout** ([source](https://gumroad.com/help/article/170-audience)). That's why Phase 7 uses MailerLite for your list at first.
- Sales through Gumroad's own **Discover** marketplace cost **30%** ([source](https://gumroad.com/help/article/66-gumroads-fees)). Your own traffic is charged at 10% + $0.50.
- Payouts need **KYC**: a government photo ID and proof of residence ([source](https://gumroad.com/help/article/13-getting-paid)).

---

## Step-by-step Gumroad setup (about 60–90 minutes)
1. **Sign up** at gumroad.com with the email you'll use for the business.
2. **Settings → Payments:** choose Individual, country **India**, and add your **Indian bank account** (account number and IFSC) and PAN/ID as requested. Complete identity verification.
3. **Settings → Profile:** name "The Dal Method", a profile photo or logo, and a short bio (use the brand bio from Phase 8).
4. **Products → New product → "E-book"**. Name: `Declutter Your Plate: 4-Week High-Protein Indian Vegetarian Meal Plan`. Price: **$14** (launch) → change to **$19** on your launch end date.
5. **Content tab → upload the files:**
   - `Declutter-Your-Plate.pdf` (rename your file to something clean; the current name ends in "-Illustrated-Fixed")
   - `A4-Printable-Pack.pdf`, `Supermarket-Swap-Guide.pdf`, `Fridge-Cheat-Sheet.pdf` (only once created)
6. **Product page:** paste the **product listing copy** (below), upload the cover (1600 × 2400 px) and 3–5 preview images (use the `images/page-*.jpg` files from the landing-page folder).
7. **Receipt / thank-you:** paste the **delivery message** (below) into the product's custom receipt or "Content" page text.
8. **Optional INR product:** duplicate the product, set currency to **INR**, price ₹349 (launch) / ₹499, and paste its link into `CHECKOUT_URL_INR`.
9. **Discounts:** create `PLATE20` (20% off) for email subscribers, and a **100%-off code** for your own test purchase.
10. **Test:** buy with the 100% code, check the email arrives, download each file on your phone, and open the PDF links.
11. **Publish** the product.

### Get your checkout link and connect it to your website
1. Open the product → **Share** → copy the link (looks like `https://yourname.gumroad.com/l/xxxx`).
2. Optional: add `?wanted=true` to the end to skip straight to the payment form ([source](https://gumroad.com/help/article/144-send-customers-directly-to-your-payment-form)).
3. Paste it into `CHECKOUT_URL_USD` in `script.js` (Phase 5, Step 1), re-upload the folder to Netlify, and click a buy button to confirm.
4. **Optional pop-up checkout:** set `GUMROAD_OVERLAY: true`. The page then loads Gumroad's script (`https://gumroad.com/js/gumroad.js`) once, as Gumroad's widget docs require ([source](https://gumroad.com/help/article/44-build-gumroad-into-your-website.html)). Checkout itself always completes on Gumroad.

---

## Product listing copy (Gumroad; paste-ready)
**Title:** Declutter Your Plate: 4-Week High-Protein Indian Vegetarian Meal Plan

**Description:**
> **Cook twice a week. Eat protein-rich Indian vegetarian meals every day.**
>
> *Declutter Your Plate* is a 93-page meal system for busy Indian vegetarians, at home or abroad, who want more protein and fibre from ordinary food: no protein powders, no calorie counting, no giving up roti or rice.
>
> **Inside:**
> • The 4-Move Plate: one way to build any meal, anywhere
> • 4 fully planned weeks: daily menus, Sunday prep lists, Wednesday top-ups and gram-level shopping lists
> • 31 recipes: 5 make-ahead bases, 23 meals and 3 snacks, each with estimated protein, fibre and calories (main meals are about 23–29 g protein, estimated)
> • The 10-staple pantry and a supermarket-swap guide for the UK, US, Canada and Australia
> • Rescue meals for travel, eating out and missed prep days
> • 8 printable tools: planner, grocery checklist, prep checklists, habit tracker
>
> **Format:** PDF with clickable contents. Read on any phone, tablet or computer. Printables fit A4 and US Letter.
>
> **Please note:** vegetarian (uses dairy), not vegan. Nutrition figures are estimates from IFCT 2017 and USDA data. This is general education, not medical advice.
>
> **14-day refund** if it's not right for you. Email [YOUR EMAIL].

**Checkout summary line ("What you'll get"):** 93-page PDF ebook + printable tools · instant download · personal-use licence.

## Product delivery message (receipt / thank-you page)
> **Thank you, and welcome to the Dal Method!**
> Your files are below. Download them now and save them somewhere easy to find (Files on your phone, or Google Drive).
>
> **Start here (10 minutes):** Read *How to Use This Book* (p. 5) and Chapter 2, *The 4-Move Plate*. Then turn to **Week 1** and pick your first Sunday.
> **New to pulses?** Follow the fibre ramp at the start of Week 1.
>
> Can't open a file? Reply to this email or write to [YOUR EMAIL] and I'll sort it out the same day.
> Happy cooking, [YOUR FIRST NAME]

## Purchase confirmation email (if sending from MailerLite / Gumroad workflow, 0 hours after purchase)
**Subject:** Your copy of Declutter Your Plate (+ where to start)
> Hi {first name},
>
> Thank you for buying *Declutter Your Plate*. Your download link is here: **[DOWNLOAD LINK — Gumroad library]**
>
> **Your first three steps:**
> 1. Read Chapter 2, *The 4-Move Plate* (about 10 minutes).
> 2. Print the Week 1 shopping list, or screenshot it.
> 3. Choose your first prep Sunday and put it in your calendar now.
>
> One tip from the book: if you don't usually eat many pulses, follow the Week 1 fibre ramp and go gently for the first few days.
>
> Any problem with the files, just reply. A real person reads every email.
>
> [YOUR FIRST NAME]
> The Dal Method

## Refund policy draft
See `05-landing-page/refund.html` (14 days, no questions asked, refund to the original payment method through Gumroad). Gumroad returns its own fee on refunded sales; only the processing portion is kept ([source](https://gumroad.com/help/article/66-gumroads-fees)).

## Customer support templates
**1. Can't find or open the download**
> Hi {name}, sorry about that! Here's your download link again: [LINK]. On iPhone, tap the link → Download → open it in Books or Files. On Android, open it in Google Drive or any PDF app. If it still doesn't work, tell me your device and I'll send the file another way. [Name]

**2. Refund request**
> Hi {name}, no problem at all. I've processed your refund; it can take 5–10 working days to appear. If you have a minute, I'd love to know what didn't work for you, as it helps me improve the book. Thanks for giving it a try. [Name]

**3. "Is it OK for my condition (diabetes, PCOS, pregnancy, kidney)?"**
> Hi {name}, thanks for asking before you start. The book is general education, not medical advice, and I can't advise on individual health conditions. Please show the meal plan to your doctor or a registered dietitian, who can tell you whether it suits you and adjust portions. [Name]

**4. "Can I get it for my partner too?" / sharing**
> Hi {name}, so glad you're enjoying it! The licence covers your household, so you can both cook from it at home. For a friend in another home, they can get their own copy here: [LINK]. Thank you for spreading the word! [Name]

**5. Vegan / substitution question**
> Hi {name}, great question. Firm tofu replaces paneer 1:1 (the book lists this under each recipe's substitutions), and for curd you can use a thick unsweetened soy yogurt, though protein will differ and the book's estimates won't apply. [Name]
