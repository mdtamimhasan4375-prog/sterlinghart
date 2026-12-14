# Sterling & Hart

A complete law firm website — original fictional brand — built as part of MD Tamim Hasan's professional websites pipeline.

## Pages
- `index.html` — hero with practice search, animated firm stats, practice areas, why-us, 4-step process, featured attorneys, recent results, testimonials, insights
- `practice.html` — 10 practice areas with search, category chips (Business/Personal/Disputes) and 5 sort orders
- `practice-detail.html?id=…` — services checklist, step-by-step process, fees, lead attorneys, related areas
- `attorneys.html` — 8 attorneys with search, practice-area and language filters, sorting, save-to-dashboard
- `attorney.html?id=…` — biography, credentials, practice chips, highlight result, client reviews, direct booking
- `consultation.html` — full booking flow: practice/attorney selection, in-person/video/phone, date + live time slots, 30/60-minute durations, FIRST10 promo, live summary, conflict-check notice, confirmation modal with reference
- `results.html` — 9 case results with search, practice filter and sorting, plus advertising disclaimer
- `insights.html` / `article.html?id=…` — 9 attorney-written articles with search/filter/sort, bookmarks, copy-link sharing, author cards
- `fees.html` — consultation/fixed/hourly/no-win-no-fee fee cards, interactive fee estimator with complexity, seniority and instalment plan, full fee table
- `about.html`, `contact.html`, `faq.html` — firm history timeline, partners, three offices, enquiry form, searchable FAQ accordion
- `login.html`, `signup.html`, `forgot.html` — account system (password stored only as a salted-style hash in the browser, never sent anywhere)
- `dashboard.html` — client dashboard: consultation list with cancellation, saved attorneys/areas/articles, enquiries, profile & password settings

All data persists in `localStorage`. Dark/light theme, phone-responsive, no dead links.

Photography: Pexels (free license), downloaded into `images/` — see `images/SOURCES.md`.
