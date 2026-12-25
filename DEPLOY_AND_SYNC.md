# Tasya Trips — Deployment & Optional Cloud Sync Guide

## 1. Zero-Cost Static Deployment
- **Netlify**: Drag & drop this folder onto Netlify Drop, or connect the GitHub repo (`netlify.toml` is pre-configured).
- **Vercel**: Import the GitHub repo (`vercel.json` is pre-configured).
- **GitHub Pages**: Enable Pages on branch `main`, root `/`.

## 2. Search Console Verification
1. Point your domain (`tasyatrips.in`) to your host with HTTPS enabled.
2. Paste your verification token(s) into `index.html` `<meta>` tags (Google, Bing, Yandex, Pinterest).
3. Submit `https://tasyatrips.in/sitemap.xml` inside Google Search Console and Bing Webmaster Tools.

## 3. Optional Supabase Backend Schema (Multi-Device Live Sync)
Run in Supabase SQL Editor when you outgrow `localStorage`:
```sql
create table bookings (
  id text primary key,
  trip_id text not null,
  customer_name text not null,
  phone text not null,
  seats int not null default 1,
  total_paid numeric not null default 0,
  utr text,
  status text not null default 'Pending',
  created_at timestamptz default now()
);
```

## 4. Automated Email / WhatsApp Receipts
Paste a Google Apps Script, Make, or Zapier Webhook URL inside **Admin → UPI Settings → External Integrations & Webhooks** to forward every new booking, custom lead, and private feedback item automatically.

## 5. Special Routes
- Private Admin Portal: `#admin=tc-admin-2027` (demo PIN `1234`)
- Trip Captain Mobile Mode: `#captain`
