# Tasya Trips

Self-contained, mobile-first travel event booking, UPI checkout, and trip management web app (`index.html` / `wanderpay.html`).

## Features
- **Public Customer Storefront (`Trips | Blogs`)**: 12 India weekend trips (including Feb & Mar 2027), 4 International trips (Bali, Vietnam, Thailand, Dubai), live Bengaluru-default Weather sidebar (12 major Indian cities) with AQI, UV index & sunrise/sunset, flight/hotel booking links, and India-first RSS travel blogs.
- **Checkout & Engagement**: Direct UPI deep link & QR code, UTR verification, optional tip selector, squad tier discounts, referral codes (`TASYA250`, `CREW250`), token deposit (`₹999/seat`), 3-stamp loyalty pass, verified reviews, waitlist, boarding pass QR, Tempo Traveller visual seat map, Custom Trip Lead Form, Fuel Splitter, Feedback/NPS Router, and WhatsApp sharing.
- **Search Console & Multi-Engine SEO**: Pre-populated `robots`, `googlebot`, `canonical`, Open Graph, Twitter Card, and `JSON-LD` (`TravelAgency`, `WebSite`, `ItemList` of `TouristTrip`) metadata, plus verification tag slots for **Google Search Console**, **Bing Webmaster Tools** (`msvalidate.01`), **Yandex Webmaster**, and **Pinterest** (`p:domain_verify`), companion `robots.txt`, `sitemap.xml`, and `site.webmanifest`.
- **Private Admin Portal**: Separated from public navigation and accessible only via the special link `#admin=tc-admin-2027` (demo PIN: `1234`). Includes link regeneration, booking verification queue, trip CRUD + clone batch, P&L analytics (`Chart.js`), campus ambassadors, external webhooks/integrations, Search Console settings + one-click `sitemap.xml` / `robots.txt` export, vendor payouts, printable manifest, and CSV/JSON backup export & import.

## Search Console Setup
1. Host `index.html`, `robots.txt`, `sitemap.xml`, and `site.webmanifest` at your domain root.
2. Replace `https://tasyatrips.in` with your live domain inside `robots.txt`, `sitemap.xml`, and `<link rel="canonical">` (or update **Canonical Site URL** in Admin → External Integrations & SEO and click **Download sitemap.xml** / **Download robots.txt**).
3. Paste your verification token(s) into the `<meta>` tags in `index.html` for static crawler verification (recommended for Google Search Console, Bing Webmaster Tools, Yandex, and Pinterest), or store them in Admin → External Integrations & SEO.
4. Submit `https://your-domain/sitemap.xml` inside Google Search Console and Bing Webmaster Tools.

## Private Admin Access
Append `#admin=tc-admin-2027` to the URL and unlock with PIN `1234`. You can regenerate the private admin link key anytime inside **UPI Settings**.
