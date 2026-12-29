# Phase 7 — Email Marketing Funnel
All emails are ready to paste. Replace `[BRACKETS]`. `{first_name}` is the merge field (MailerLite writes it as `{$name}`).

## Which email platform? [Researched 26 Nov 2026]
| Option | Free plan (from the official pricing page) | Verdict |
|---|---|---|
| **MailerLite** | Up to **250 subscribers**, **2,500 emails/month**, **3 active automations**, 1 landing page, signup forms ([pricing](https://www.mailerlite.com/pricing)) | ✅ **Start here.** Automations are free, which you need for the welcome sequence |
| Kit (ConvertKit) | Up to **10,000 subscribers**, unlimited forms and broadcasts, **but no automated sequences** on the free plan; Creator plan from **$39/mo** ([pricing](https://kit.com/pricing)) | Move here when you outgrow 250 subscribers and need sequences |
| Gumroad workflows | Automated emails on purchase or new follower, with delays ([help](https://gumroad.com/help/article/131-using-workflows-to-send-automated-updates)), **but locked until you've earned $100 after fees and had a payout** ([help](https://gumroad.com/help/article/170-audience)) | Use later for **post-purchase** emails to buyers |

**Set-up order:** MailerLite free account → verify your sending email (use a domain email if you have one; otherwise your Gmail works at first) → create a group "Starter subscribers" → an embedded form → paste the form's action URL into `NEWSLETTER_FORM_URL` in `script.js` **[check: MailerLite's embed code names this field; use the "HTML form" embed type]** → Automation: "When subscriber joins group" → emails below.

**Legal basics for email (see Phase 11):** only email people who opted in; every email needs your name, a postal address (or a business address/PO box) and a one-click unsubscribe. MailerLite adds the unsubscribe link automatically.

---

## 1. Lead magnet idea
**"The 4-Move Plate Starter Kit"**: a free 4-page PDF built **only from content already in your book**:
1. The 4-Move Plate on one page (Ch. 2, p. 87 cheat sheet)
2. The 10-gram protein block swap chart (Ch. 2)
3. "What if my meal is incomplete?" quick fixes (Ch. 2)
4. Three 5-minute rescue meals (Ch. 7) + a link to the full book

It's useful on its own, and it naturally leads to "now I want the full 4-week plan".

## 2. Lead magnet title options
- **The 4-Move Plate Starter Kit** *(recommended)*
- Protein First: the One-Page Plate Guide for Indian Vegetarians
- Fix Your Plate in 5 Minutes

## 3. Content outline (4 pages, A4, made in Canva)
| Page | Content | Source |
|---|---|---|
| 1 | Cover + "Point to the protein on your plate" test + the 4 moves | Ch. 1–2 |
| 2 | The 10-gram block chart (dal, chickpeas, soya, besan, paneer, tofu, hung curd, peanuts) | Ch. 2 |
| 3 | "What's missing? Quick fix" table + 3 five-minute meals (R2 bowl; beans + salad + chutney; keema roll) | Ch. 2, Ch. 7 |
| 4 | "Want the whole month planned?" What's in *Declutter Your Plate* + link. The disclaimer line about estimates | Book |

## 4. Opt-in page copy (use as a MailerLite landing page or the section already on your site)
> **Kicker:** Free for Indian vegetarians
> **Headline:** Put protein first, without changing what you love to eat.
> **Sub:** Get the 4-Move Plate Starter Kit: the one-page plate guide, the 10-gram protein swap chart and three 5-minute rescue meals.
> **Bullets:**
> • A simple way to build any Indian meal: at home, in the canteen, or abroad
> • Swap proteins easily: dal, chana, soya, paneer, tofu, curd
> • Three meals you can make in 5 minutes on your worst day
> **Button:** Send me the starter kit
> **Below button:** Free. One email a week or so about cooking. Unsubscribe any time.

---

## 5. Welcome email (send immediately)
**Subject:** Your 4-Move Plate Starter Kit 🍲
**Preview:** Plus a 30-second test to try at your next meal
> Hi {first_name},
>
> Here's your starter kit: **[DOWNLOAD LINK]**
>
> Before you open it, try this at your next meal. It's the first exercise in my book:
>
> **Point to the food on your plate that's giving you protein.**
>
> If the only answer is "the dal", and the dal is thin, that meal is probably lighter on protein than you think. Nothing wrong with you, and nothing wrong with dal. The plate is just built around the wrong thing: the roti or rice is the centre, and protein is the side dish.
>
> The kit shows you the fix in four moves. No weighing, no apps, no giving up roti.
>
> Over the next week I'll send you a few short emails with the most useful ideas from my kitchen. If they're not for you, the unsubscribe link is at the bottom, no hard feelings.
>
> [YOUR FIRST NAME]
> *The Dal Method*
>
> P.S. Hit reply and tell me: where do you cook, India or abroad? I read every reply.

## 6. Five-email nurture sequence
**Email 1 (Day 1): The order matters**
**Subject:** Why protein goes first
> Hi {first_name},
>
> Most vegetarian plates I've seen are built in this order: grain, then vegetable, then (if there's room) a small katori of dal.
>
> The 4-Move Plate flips it:
> **1. Pick your protein** (a full katori of *thick* dal, a cup of beans, a palm-sized piece of paneer or tofu, or a big bowl of hung curd)
> **2. Pile on vegetables** (about two fistfuls)
> **3. Portion your grain** (one or two rotis, or a fist of rice)
> **4. Finish with flavour** (tadka, chutney, a squeeze of lemon)
>
> Protein goes first because it's the part most vegetarian plates are short of. For the main meals in my book, that order lands at roughly 20 g of protein or more. That's an estimate, and your amounts will differ, but the order is what matters.
>
> Try it at dinner tonight. You don't need to change *what* you cook, just what you put on the plate first.
>
> [NAME]

**Email 2 (Day 3): The 10-gram block**
**Subject:** The easiest way to swap proteins
> Hi {first_name},
>
> Here's the trick I use instead of counting grams: think in **blocks of about 10 g of protein.**
>
> Roughly 10 g each (estimates from Indian and USDA food tables):
> • 1 portion of master dal (50 g dry)
> • 1 portion of chickpeas or rajma (50 g dry)
> • 20 g dry soya chunks
> • 55 g paneer, or 60 g firm tofu
> • 110 g hung curd / Greek yogurt
>
> **Two blocks make the protein for a main meal.** Swap any block for any other. Out of paneer? Use tofu. Bored of dal? Use chana.
>
> It's on page 2 of your starter kit if you want to stick it on the fridge.
>
> [NAME]

**Email 3 (Day 5): The real problem isn't knowledge**
**Subject:** Arjun knew the numbers. He still ate noodles.
> Hi {first_name},
>
> In my book there's a character called Arjun, an engineer who moved to Toronto. (He's a composite of a few people I know, not one real person.) He can tell you exactly how much protein is in a cup of chickpeas. And on a cold Tuesday night after a long commute, he eats instant noodles standing at the counter.
>
> His problem isn't knowledge. It's that every evening asks him to make a decision, and tired people make the easy one.
>
> The fix isn't willpower. It's **deciding once a week instead of every day.**
>
> That's what the two prep sessions in my book do: about two hours on Sunday (around half of it is waiting while the pressure cooker works) and under an hour on Wednesday. On the other evenings you aren't cooking, you're assembling. Most dinners take about fifteen minutes.
>
> Tomorrow I'll show you what goes into that Sunday.
>
> [NAME]

**Email 4 (Day 7): What a Sunday looks like (soft introduction to the book)**
**Subject:** One Sunday, five bases, a week of meals
> Hi {first_name},
>
> Here's what a typical Sunday prep looks like in *Declutter Your Plate*:
>
> • **Saturday night:** soak the beans (5 minutes)
> • **0:00:** beans into the pressure cooker; dal into a second pot
> • **0:10:** chop onion, tomato, ginger and garlic
> • **0:25:** cook the masala or soya keema
> • **0:50:** cool the dal and beans in shallow containers
> • **1:00:** blend the chutney, hang the curd
> • **1:10:** chop sturdy vegetables for Monday to Wednesday
> • **1:30:** portion and label. Fridge for Monday to Wednesday, freezer for Thursday onwards.
>
> From those bases come Monday's dal bowl, Tuesday's chickpea salad, Wednesday's keema roll… each with a different tadka or sauce, so it never tastes like the same meal.
>
> The book gives you this list for **all four weeks**, with exact quantities and a full shopping list for each. If you'd like the whole month planned, it's here: **[LINK TO LANDING PAGE]**
>
> [NAME]

**Email 5 (Day 9): Handling the bad weeks (objection: "I'll fall off")**
**Subject:** What to do when Sunday doesn't happen
> Hi {first_name},
>
> Some Sundays won't happen. Travel, a wedding, a bad week. Most plans quietly assume you'll be perfect. Mine doesn't.
>
> When you miss a prep day: **cook one thing.** A pot of masoor dal takes about 15 minutes. Then use no-prep meals for the rest of the week:
>
> **Protein + Vegetable + Grain + Flavour**
> e.g. masoor dal + onion kachumber + fresh rice + a cumin-garlic tadka.
>
> People who stay with a habit for a long time aren't perfect. They're quick to restart.
>
> There's a whole chapter of these rescue plans in the book: for travel, eating out, empty fridges and small appetites. **[LINK]**
>
> [NAME]

## 7. Product sales email (Day 11)
**Subject:** The whole month, planned ([launch price] until [DATE])
**Preview:** 4 weeks, 31 recipes, every shopping list
> Hi {first_name},
>
> Over the last week and a half I've shared the 4-Move Plate, the 10-gram block and the two-session prep. *Declutter Your Plate* puts it all together into a month you can simply follow:
>
> ✔ **4 fully planned weeks**: Build the Habit, South Indian Comfort, North & West Indian Favourites, Global-Indian Bowls
> ✔ **Daily menus, Sunday prep lists, Wednesday top-ups and gram-level shopping lists** for each week
> ✔ **31 recipes**: pesarattu with paneer, thick sambar plate, chole with bajra roti, a lighter dal makhani, a rajma burrito bowl… Main meals are estimated at 23–29 g protein each
> ✔ **Rescue meals** for the weeks that go wrong
> ✔ **Printable planner, checklists and habit tracker**
>
> **Launch price: [$14 / ₹349] until [DATE]**, then [$19 / ₹499]. As a subscriber, you can use code **PLATE20** for 20% off. *(Pick one offer: either the launch price or the code, not both stacked, unless you choose to.)*
>
> 👉 **[Get Declutter Your Plate]**
>
> It's an instant PDF download, and there's a 14-day refund if it isn't right for you.
>
> [NAME]
>
> P.S. It's vegetarian (with dairy), not vegan, and it's general education rather than medical advice. If you have a health condition, please check with your doctor or dietitian first.

## 8. Follow-up for non-buyers (Day 14; filter: "has not purchased")
**Subject:** Was it the price, the time, or something else?
> Hi {first_name},
>
> I noticed you haven't picked up *Declutter Your Plate*, and that's completely fine. I'd genuinely love to know why, because it helps me make something more useful.
>
> Could you reply with one word?
> • **"Time"**: you're not sure you can do a Sunday prep
> • **"Price"**: not right now
> • **"Fit"**: it's not quite what you need (vegan, family, health condition…)
> • **"Later"**: just not the right moment
>
> Whatever you answer, I'll reply personally. If it's "Time", I'll send you the one-pot fallback plan from the book.
>
> Reminder: the launch price of [$14] ends on [DATE].
> **[LINK]**
>
> [NAME]
*(After this, move them to the regular weekly newsletter: 1 helpful email a week, and a product mention at most once a month.)*

## 9. Post-purchase email (0 h after purchase)
*Same as the "Purchase confirmation email" in Phase 6.* Then:

**Day 2, Subject:** Your first Sunday: a 3-minute checklist
> Hi {first_name},
>
> If you're planning your first prep this weekend, here's all you need:
> 1. Print or screenshot the **Week 1 shopping list** (Chapter 8).
> 2. **Saturday night:** soak 150 g chickpeas.
> 3. **Sunday:** follow the Week 1 prep list, roughly in the book's order. Slowest things first.
> 4. Use **shallow containers** to cool the dal and beans quickly, then refrigerate.
>
> One safety note from the book: rajma must be soaked, the water discarded, and the beans boiled hard or pressure-cooked until completely soft. Tinned beans are already safe.
>
> Reply and tell me how your first Sunday goes!
> [NAME]

## 10. Honest feedback email (Day 10 after purchase)
**Subject:** Can I ask you two quick questions?
> Hi {first_name},
>
> You've had *Declutter Your Plate* for about ten days. I'm a small, independent author, and your honest answers will directly shape the next edition.
>
> Just hit reply:
> 1. **What's one thing that's working for you?**
> 2. **What's one thing that's confusing, missing, or not working?**
>
> Critical feedback is just as welcome as kind words. That's the whole point.
>
> Thank you,
> [NAME]

## 11. Customer review request (Day 21 after purchase)
**Subject:** Would you leave an honest review?
> Hi {first_name},
>
> If *Declutter Your Plate* has been useful (or not!), would you leave an honest rating on the product page? It takes 30 seconds: **[GUMROAD PRODUCT LINK → rating]**
>
> Reviews help other Indian vegetarians decide if the book is right for them, so please be honest, including about anything you didn't like.
>
> If you're happy for me to quote a sentence from your review on my website (first name and country only), reply "yes" and I'll ask before I use anything.
>
> Thank you for cooking with me,
> [NAME]
**Rules for using reviews:** quote only real customers, with their written permission; don't edit the meaning; don't offer anything in exchange for *positive* reviews (only for *honest* ones, and say so if you do). See Phase 11.

---

## Automation map (MailerLite free = up to 3 active automations)
| # | Automation | Trigger | Emails |
|---|---|---|---|
| 1 | Starter sequence | Joins group "Starter subscribers" | Welcome (0 d) → E1 (1 d) → E2 (3 d) → E3 (5 d) → E4 (7 d) → E5 (9 d) → Sales (11 d) → Non-buyer follow-up (14 d, condition: not in group "Customers") |
| 2 | Customer sequence | Added to group "Customers" (add manually from Gumroad's sales export at first; later via Zapier, or switch to Gumroad workflows once unlocked) | Day 2 checklist → Day 10 feedback → Day 21 review |
| 3 | Spare | Keep free for a later test | |

**Send frequency after the sequences:** 1 useful email a week (a recipe from the book's ideas, a prep tip, a reader question). Promote at most once a month.
