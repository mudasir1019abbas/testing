# Ajrak Impex International

Ajrak Impex International is a full-stack company website for presenting the business, its
products and services, and its global trade activities.

The site includes company and team information, news, blogs, contact details, and
authenticated customer accounts, plus two private panels:

- **Admin panel** (`/admin`): dashboard, products, categories, blogs, news (written with the
  Tiptap editor), customer inquiries and website messages, customers (approve and assign a
  branch), media library and branch offices.
- **Customer panel** (`/account`): account status, inquiries (quote / swatch / catalog
  requests), product browsing, branch offices and blog and news.
- Blogs and news have **like, comment and share** buttons on the cards and article pages.
  Likes and comments need a login.

## Technology

- Next.js 16 App Router and React 19
- JavaScript
- Tailwind CSS 4
- MySQL for accounts, products, blogs, news, inquiries, likes and comments
- Tiptap rich-text editor, `sanitize-html` and `sharp` (image processing)

## Running locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the MySQL details. Tables are created
   automatically and the 12 product categories are filled in from `data/products.js`.
3. `npm run dev`, then open `/signup` and create your account.
4. Put your user ID (the `id` in the `users` table, usually `1` for the first account) in
   `ADMIN_USER_IDS`, restart, and log in. You are sent to `/admin`. Other users go to `/account`.

## How the admin panel works

- **Products and categories** are stored in MySQL. If the database is down, the website falls
  back to the original list in `data/products.js`.
- **Blogs and news** written in the admin panel appear on `/blogs` and `/news` as soon as they
  are published. The original articles in `data/blogs.js` and `data/news.js` are shown in the
  admin lists but are read-only.
- **Images are saved inside the project** in `public/uploads` (converted to WebP, plus a 1200x630
  JPG used for social sharing). On Hostinger keep this folder between deployments, or uploads
  are lost on a fresh deploy.
- New customers wait as "pending" until an admin marks them verified in **Customers**.

## Email and uploads

- **Sign-up code:** after sign-up we email a 6-digit code (valid 10 minutes, one use, locked after 5 wrong tries, stored only as a hash). The email also has a 24-hour link. The user can use either.
- **Email:** sign-up verification, forgot-password links and contact messages are sent with nodemailer over SMTP. Fill in the `SMTP_*` and `MAIL_FROM` values in `.env.local` (see `.env.example`). Without `SMTP_HOST` in development, the email text is printed in the terminal.
- **Uploads:** images go to `public/upload/image/blog`, `banner`, `product` or `menu`. Each upload also gets a thumbnail (`-thumb.webp`) and a share image (`-og.jpg`). Old files in `public/uploads` still work.

## Terms updates and "Remember me"

- **Terms consent:** signing up requires ticking the terms box, and the server saves which edition was accepted (`users.terms_version`, plus one row per acceptance in `terms_acceptances`).
- **When your terms change:** edit the text in `data/legal.js`, then change `TERMS_VERSION` in `lib/terms.js` (for example to `"2027-06"`). Every user is then sent to `/accept-terms` the next time they open their panel, and the new acceptance is saved. Keep a copy of each old edition of the text.
- **Remember me:** ticked = signed in for 30 days. Not ticked = the cookie ends when the browser closes (and the login expires after 1 day at most). Lengths are set in `lib/jwt.js`.

## Social share thumbnails

Facebook, WhatsApp and X cannot open `localhost`. Set `NEXT_PUBLIC_SITE_URL` to your real
`https://` address **before building**; otherwise the `og:image` links are wrong and no
thumbnail shows. Share images are under 300 KB. Test a link with the Facebook Sharing Debugger.

## Deploying on Hostinger

Deploy this project as a **Node.js web app**, not as a static site. The API routes,
authentication, database access, and image optimization require a running Node.js server.

1. Push the project to a GitHub repository and import it in hPanel under **Websites > Add Website > Node.js Apps**.
2. Select Node.js **20.19 or newer**.
3. Configure the app commands:
   - Install: `npm ci`
   - Build: `npm run build`
   - Start: `npm start`
4. Add the production environment variables below in hPanel, then deploy.

The start script uses the `PORT` environment variable provided by Hostinger.

| Variable | Value |
| --- | --- |
| `DB_HOST` | MySQL hostname shown in hPanel |
| `DB_PORT` | MySQL port, usually `3306` |
| `DB_USER` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_NAME` | MySQL database name |
| `JWT_SECRET` | Random secret of at least 32 characters |
| `ADMIN_USER_IDS` | Comma-separated IDs of existing users who can access `/admin` |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, including `https://`; set before building |
| `DB_SSL` | Optional. Set to `false` if your MySQL server does not use SSL |

Use the database hostname provided by Hostinger rather than assuming it is `localhost`.
Do not upload `.env` files or commit production secrets. The app creates its database
tables on first use; the optional schema is in [`sql/schema.sql`](./sql/schema.sql).
