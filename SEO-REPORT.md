# Nail Tek & Spa: SEO Report

*Data: Google Search Console, last 3 months (to Dec 6, 2026). Report date: Dec 8, 2026.*

## The short version

- **People already find you by name, but not by "nail salon algonquin."** Searches for your name land you in the top 1–6. Generic local searches ("nails algonquin", "nail salon algonquin") put you around **position 9–10, the bottom of page 1**. Those searches got **~90 impressions and 0 clicks**.
- **The site was missing the basics Google relies on.** It had no sitemap, no robots.txt, no business info in a format Google can read, no canonical URLs, and no link-preview image. **All of these are fixed now.**
- **Reserve with Google is working.** People are booking from Google Maps. As a side effect, Google indexed **~95 copies of the booking page** (one per `rwg_token` link), which spread ranking signals across duplicates. **Fixed.**
- **Your biggest lever isn't on this website.** For "near me" searches, the Google Maps listing (Google Business Profile) decides who gets the customer. See *What you need to do*.

## Your numbers

| Metric | Value | What it means |
|---|---|---|
| Clicks | **21** | Visits from Google search (Maps not included) |
| Impressions | **664** | Times the site showed in results (~55/day, flat) |
| Click-through rate | **3.2%** | Low. A local business in the top 3 typically gets 10%+ |
| Average position | **8.5** | Bottom of page 1 |
| Mobile share | **88%** of impressions, **90%** of clicks | Customers search on phones |
| US share | **96%** of impressions | The other countries are noise |
| Rich results | **None** | No stars, hours or prices shown in Google. Now eligible |

### What people searched

| Group | Example searches | Impr. | Clicks | Position |
|---|---|---|---|---|
| **Your name** | nail tek and spa, nail tek algonquin | ~80 | 7 | 1–6 |
| **"Near me"** | nail salon(s) near me, nails near me, pedicure near me | ~110 | 3 | 7–12 |
| **Algonquin + nails** ⭐ biggest gap | nails algonquin, nail salon algonquin (il), algonquin nail salon | ~90 | **0** | 9–17 |
| **Specific needs** | walk-ins, open now / Sunday / early / late, prices, builder gel, Gel-X, lash extensions | ~35 | 0 | 1–35 |
| **Competitors' names** | lemon nails, hd nail spa, unique nails, love nails algonquin | ~10 | 0 | 10–40 |

**Takeaways**
1. **"Algonquin + nails" searches are the prize.** You're already on page 1, so moving from position 9 to the top 3 is realistic, and that's where the clicks go. The site's title and text barely said "nail salon in Algonquin" before. Now they lead with it.
2. **Even your own name sits at position 6.1.** Google seems to rank directories or Maps above your site, and a different "Nail Tek" in Glen Ellyn muddies the name. Clear business data and a custom domain both help here.
3. **Searchers want quick answers:** walk-ins, hours (Sunday!), and prices. The site now answers these in its search snippets and on the services page.

## What I changed on the site

| # | Fix | Why it matters |
|---|---|---|
| 1 | **Sitemap** (`/sitemap.xml`) and **robots.txt** | Google now gets a clean list of the pages that matter. Admin and API pages are blocked from search. |
| 2 | **NailSalon structured data** on every page: name, address, map pin, phone, hours for all 7 days, full price list, booking link, nearby towns served (Lake in the Hills, Crystal Lake, Carpentersville, Huntley, Cary) | Lets Google show hours and prices, connect the site to your Maps listing, and rank you for nearby-town searches. |
| 3 | **Canonical URLs** on every page. All `/book?service=…&rwg_token=…` links point to `/book` | Merges ~95 duplicate booking pages into one stronger page. Reserve with Google still works. |
| 4 | **New titles and descriptions**, written for what people actually search. Home: *"Nail Salon in Algonquin, IL \| Nail Tek & Spa · Walk-ins Welcome"*. Snippets now show prices (pedicures from $25, manicures from $15), "Open 7 days" and the phone number | Your blue link in Google now answers "where, how much, can I walk in." That raises click-through. |
| 5 | **Services page FAQ** ("Good to know"): walk-ins, hours/Sundays, prices, nail art from a photo, location, gift cards. Also marked up as FAQ data | Targets the "walk-ins", "open Sunday" and "prices" searches. AI search tools (Google AI Overviews, ChatGPT) quote this kind of text. |
| 6 | **Link-preview image** (1200×630 branded card) | Links shared on Facebook, Instagram or iMessage now show a proper card instead of a blank one. |
| 7 | **Home page label** "The Lookbook · Randall Road" changed to **"Nail salon · Algonquin, IL"** | Puts the main keyword in the first visible text on the page. |
| 8 | **Admin pages set to `noindex`** | Keeps the login page out of Google. |

Prices, hours and FAQ answers are pulled from `lib/config/salonData.ts`, so search snippets stay accurate when you update that file.

## What you need to do (ordered by impact)

1. **Deploy, then in Search Console:** Sitemaps → submit `sitemap.xml`. Then use URL Inspection → *Request indexing* on `/`, `/services` and `/gallery`.
2. **Google Business Profile** (this drives "near me" and Maps):
   - Primary category **Nail salon**. Add **Waxing hair removal service** and **Eyelash salon**.
   - Fill in every service with its price, matching the website.
   - Post 2–3 nail art photos a week. Fresh photos move Maps rankings.
   - **Reviews:** at checkout, ask happy clients to review, using a QR code to the review link in `salonData.ts`. Reply to every review. You're at 4.4★ from 181 reviews, and getting to 4.6+ is worth a lot.
3. **Get a custom domain** (e.g. `nailtekandspa.com`). A `.vercel.app` address looks temporary to customers and gets weaker brand signals. After connecting it in Vercel:
   - Change `business.url` in `salonData.ts`.
   - Redirect the `vercel.app` address to the new domain.
   - Add the new domain to Search Console.
4. **Make your name, address and phone match everywhere:** Google, Yelp, Facebook, Apple Maps (Apple Business Connect) and Bing Places. Google Maps lists you as "Nail Tek & Spa **INC**", and the site copy says "Randall Road" while the address is W Algonquin Road. Pick one exact version and use it everywhere.
5. **Instagram:** the site links to a location page, not your account. If you have an account, put its link in `socials.instagram`.
6. **Builder gel and Gel-X:** people searched for both. If you offer them, add them to the menu in `salonData.ts` and they'll appear on the site, in the price data and in Google.

## What to watch (check again in 4–6 weeks)

- **Search appearance** in Search Console should start showing results with extras.
- **Position for "nail salon algonquin" / "nails algonquin":** aim for under 5.
- **Click-through rate:** aim for 6%+ overall.
- The `/book?rwg_token=…` rows should collapse into `/book`.

## Not done yet (worth doing next)

- **Separate pages per service** (e.g. Pedicures in Algonquin, Lash Extensions, Waxing). These help rank for "pedicure near me" and "lash extensions". Only worth it with real photos and copy for each, since thin pages don't rank.
- **A small Spanish section.** "uñas cerca de mi" showed up in searches. Low volume, but there's no competition.
