# ChSa Escapes

Self-contained, mobile-first travel event booking, UPI checkout, and trip management web app (`index.html` / `wanderpay.html`).

## Features
- **Public Customer Storefront (`Trips | Blogs`)**: 12 India weekend trips (including Feb & Mar 2027), 4 International trips (Bali, Vietnam, Thailand, Dubai), live Bengaluru-default Weather sidebar (12 major Indian cities) with AQI, UV index & sunrise/sunset, flight/hotel booking links, and India-first RSS travel blogs.
- **Checkout & Engagement**: Direct UPI deep link & QR code, UTR verification, optional tip selector, squad tier discounts, referral codes (`CHSA250`, `CREW250`), token deposit (`₹999/seat`), 3-stamp loyalty pass, verified reviews, waitlist, boarding pass QR, Tempo Traveller visual seat map, Custom Trip Lead Form, Fuel Splitter, Feedback/NPS Router, and WhatsApp sharing.
- **Private Admin Portal**: Separated from public navigation and accessible only via the special link `#admin=tc-admin-2027` (demo PIN: `1234`). Includes link regeneration, booking verification queue, trip CRUD + clone batch, P&L analytics (`Chart.js`), campus ambassadors, external webhooks/integrations, vendor payouts, printable manifest, and CSV/JSON backup export & import.

## Local Usage
Open `index.html` (or `wanderpay.html`) directly in any browser—no backend or build step required. All data persists locally in `localStorage`.

## Private Admin Access
Append `#admin=tc-admin-2027` to the URL and unlock with PIN `1234`. You can regenerate the private admin link key anytime inside **UPI Settings**.
