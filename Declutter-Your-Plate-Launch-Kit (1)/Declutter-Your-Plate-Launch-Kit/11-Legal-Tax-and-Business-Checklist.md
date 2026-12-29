# Phase 11 — Legal, Tax & Business Basics (India → International)
> **I'm not your lawyer or accountant.** This is a beginner checklist to help you ask the right questions. Items marked **⚖️ VERIFY** need a Chartered Accountant (CA) or lawyer. Budget about ₹2,000–5,000 for a one-time CA consultation **[Assumption: fees vary widely by city]**. It's the best money you'll spend before launch.

## 1. Selling digital products
- [ ] Your product page states clearly: format (PDF), page count, what's included, **vegetarian not vegan**, instant download, refund terms, contact email.
- [ ] Price shown = price charged. Mention that taxes may be added at checkout.
- [ ] **Gumroad is the merchant of record** for your sales ([source](https://gumroad.com/help/article/121-sales-tax-on-gumroad)): legally, Gumroad sells to the customer and handles consumer sales tax and VAT. Keep its payout statements.
- [ ] **No fake urgency or scarcity.** India's Central Consumer Protection Authority (CCPA) has guidelines on **dark patterns** (including false urgency) and on **misleading advertisements**, and other countries have similar rules. The launch price must have a real end date, and the price must really go up. ⚖️ VERIFY current CCPA guidelines at consumeraffairs.nic.in.
- [ ] **No fake "was" prices.** Only show a struck-through price that you actually charged.

## 2. Copyright and recipe ownership
- [ ] **You own the copyright in your own text, layout, photos and illustrations** automatically on creation (India's Copyright Act, 1957). Registration is optional but helps as evidence. ⚖️ VERIFY whether it's worth registering.
- [ ] **Recipes:** a plain list of ingredients is generally treated as unprotectable "facts" in many countries, but **your written method, stories, explanations, tables and design are protected expression.** Don't copy anyone else's wording; your book appears to be original writing.
- [ ] **Images:** your ebook images appear AI-generated **[Assumption]**. Check the generator's terms allow commercial use; some countries don't grant copyright in purely AI-generated images, so others may be able to reuse them. Your own photos are safer.
- [ ] **Fonts:** Crimson and Inter are open-licence (SIL OFL), so they're fine for commercial PDFs.
- [ ] **References:** citing ICMR-NIN, WHO and similar with links is fine. Don't reproduce their tables wholesale.
- [ ] **Licence line** in the PDF and on Gumroad: "Personal use. Do not share or resell."
- [ ] **Piracy:** if you find your PDF shared, send a takedown request to the host. Most platforms have a copyright/DMCA form. Don't panic; some leakage is normal.

## 3. Privacy policy
- [ ] Publish `privacy.html` (draft provided). It must name what you collect (emails, purchase data via Gumroad, analytics cookies), why, who you share it with (Gumroad, MailerLite, Google, Meta, Netlify) and how to contact you.
- [ ] **India: Digital Personal Data Protection Act, 2023** (and its rules) covers personal data you process. Collect only what you need, use a clear consent notice on sign-up forms, and honour deletion requests. ⚖️ VERIFY current obligations with a lawyer, as the rules are being phased in.
- [ ] **EU/UK visitors: GDPR / UK GDPR.** You need a lawful basis (consent for marketing emails and analytics cookies) and must honour access and deletion requests. Add a **cookie consent banner** before loading GA4 or the Meta Pixel if you target the EU/UK.
- [ ] **California and other US states** have privacy laws with revenue/volume thresholds. You're likely below them at launch. ⚖️ VERIFY if you grow.

## 4. Terms and conditions
- [ ] Publish `terms.html` (draft provided): licence, refunds, disclaimer, liability limit, governing law (India). ⚖️ VERIFY the liability and governing-law clauses.

## 5. Refund policy
- [ ] Publish `refund.html` (draft: 14 days, no questions asked).
- [ ] **EU consumers have a 14-day withdrawal right for digital content unless they expressly agree to immediate delivery and acknowledge losing that right.** Offering a voluntary 14-day refund keeps you safely on the generous side. ⚖️ VERIFY how Gumroad's checkout handles this, since it's the merchant of record.
- [ ] Make sure the refund days in `script.js` (`REFUND_DAYS`), the FAQ, the refund page and Gumroad all match.

## 6. Food and nutrition disclaimers
- [ ] Keep the book's existing disclaimer (it's strong) on: the PDF, the landing-page footer (done), the Gumroad description (done) and the sales email P.S. (done).
- [ ] Always label numbers **"estimated"**.
- [ ] **Allergen note:** add one line: "Recipes contain dairy, peanuts and soy; check ingredients for your own allergies."
- [ ] Keep the **rajma food-safety** and **rice storage** guidance; they protect buyers.

## 7. Advertising claims: the do-not-say list
| ❌ Don't say | ✅ Say instead (true to the book) |
|---|---|
| "Lose weight", "burn fat", "get lean" | "Protein-rich, high-fibre meals" |
| "Cures / manages diabetes, PCOS, thyroid" | Nothing; avoid health conditions entirely |
| "Build muscle fast" | "Protein at every meal, from ordinary food" |
| "Nutritionist-approved" or "doctor-approved" (unless true and documented) | "Estimates from IFCT 2017 and USDA data, with sources" |
| "Are you overweight?" or "Struggling with low protein?" (Meta prohibits implying personal attributes) | "Indian vegetarian? Here's a protein-first plate." |
| "50,000 happy customers", invented ratings | Real numbers only, or nothing |
| Fake testimonials or AI-written reviews | Real, permission-based quotes only |
- [ ] **Testimonials and reviews:** the **US FTC** bans fake reviews and testimonials, and requires disclosure of incentives ([FTC: reviews and endorsements](https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers-reviews)); the **UK's** consumer law (DMCC Act 2024) also bans fake reviews; India's **CCPA** has similar misleading-advertising rules. Only use real reviews with permission.
- [ ] **Influencers or affiliates:** they must disclose (#ad / "paid partnership").

## 8. Customer data
- [ ] Use strong passwords plus 2-factor authentication on Gumroad, MailerLite, Google, Meta and your email.
- [ ] Don't download customer lists to random devices; keep them in the platforms.
- [ ] **Marketing emails:** opt-in only; every email has your name, physical address (a business address or PO box is acceptable under US CAN-SPAM, [FTC guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)) and an unsubscribe link. **Canada (CASL)** requires consent before sending, so the sign-up checkbox or form counts as express consent. **EU/UK:** consent required.
- [ ] Never add buyers to your marketing list without consent. Purchase-related emails (delivery, how-to-start) are fine; promotional ones need permission. ⚖️ VERIFY your buyer opt-in wording.

## 9. Indian tax and GST ⚖️ VERIFY ALL WITH A CA
**What I can tell you (from secondary sources; confirm with a CA):**
- **Income tax:** ebook profits are taxable income. Keep records of all Gumroad payouts, ad spend and tools. Ask your CA about presumptive taxation and which ITR form applies.
- **GST registration** for services is generally required when aggregate turnover crosses **₹20 lakh** (₹10 lakh in special-category states). **But** several sources state that suppliers making **exports/zero-rated supplies or certain online (OIDAR) supplies may need to register regardless of turnover** ([Tally](https://tallysolutions.com/gst/export-of-services-vs-export-of-goods-different-gst-treatment/), [Kanakkupillai](https://www.kanakkupillai.com/learn/gst-on-foreign-clients/), [IndiaFilings](https://www.indiafilings.com/gst/cross-border-digital-services-oidar), all secondary sources). **This is the #1 question for your CA.**
- **Export of services:** to be zero-rated, a supply generally needs a recipient outside India, place of supply outside India, and payment in convertible foreign exchange (IGST Act s. 2(6), per [Tally](https://tallysolutions.com/gst/export-of-services-vs-export-of-goods-different-gst-treatment/)). If registered, file a **Letter of Undertaking (LUT)** each financial year to export without paying IGST.
- **The Gumroad question to ask your CA:** "Gumroad, a US company, is merchant of record and sells to the end customers. Is my supply to Gumroad an **export of services** (zero-rated), and does selling to Indian buyers *through* Gumroad change that? Do I need GST registration now, or only above the threshold?"
- **If you add Payhip + Razorpay for Indian buyers (Plan B):** you would be selling directly to Indian consumers, so ask about GST (rate, registration and invoicing) **before** you switch it on.
- **Foreign income receipts:** your bank may issue a **FIRC / e-BRC** for inward remittances; keep them, as they're evidence of export income.
- **Business registration:** not required to start as an individual (sole proprietor). **Udyam (MSME) registration** is free and optional. Consider it once revenue is steady. ⚖️ VERIFY.

## 10. International sales considerations
- [ ] **Sales tax / VAT / GST in buyer countries:** handled by Gumroad as merchant of record ([source](https://gumroad.com/help/article/121-sales-tax-on-gumroad)). If you ever sell directly (own Stripe or Razorpay), **you** become responsible. That's a major reason to stay on a merchant of record.
- [ ] **Currency:** Gumroad converts at mid-market rates at the time of sale ([source](https://gumroad.com/help/article/13-getting-paid)). Your INR payout will vary with exchange rates.
- [ ] **Consumer protection abroad** (EU/UK refund rights, US FTC rules on claims and reviews) applies to how you advertise to those buyers, even from India.

## 11. Payment platform requirements (Gumroad)
- [ ] KYC: government photo ID and proof of residence; an Indian bank account in your name ([source](https://gumroad.com/help/article/13-getting-paid)).
- [ ] $100 minimum balance before payout.
- [ ] Follow Gumroad's terms and prohibited-products list (an ebook is fine).
- [ ] Keep the email and phone on the account secure. Losing access to it means losing access to your payouts.

## Professional-verification shortlist (take this to your CA or lawyer)
1. Do I need GST registration now, given Gumroad is merchant of record? Is my income export of services? Do I need an LUT?
2. How do I report Gumroad income for income tax, and which ITR and presumptive scheme apply?
3. Are my privacy policy and email consent wording adequate for India's DPDP Act and GDPR?
4. Is my liability/governing-law clause sensible?
5. If I add a direct INR checkout (Razorpay), what changes?
