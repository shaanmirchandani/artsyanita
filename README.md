# Cards by Aniata

A static, multi-page site for Aniata's handmade Christmas cards, with customer accounts. It's built for GitHub Pages: plain HTML/CSS/JS, no build step, all links relative.

## Edit the content
Everything (email, payment, accounts, prices, cards, reviews, FAQ) lives in **`assets/config.js`**. Fill in every `[bracket]` / `PLACEHOLDER` before launch.

- **Payment:** set `payment.method` to `paypal` or `venmo` (put the username in `handle`), or `link` (put a Stripe/Square payment link in `url`).
- **Orders by email:** create a free form at formspree.io and paste its URL into `formEndpoint`. Without it, checkout opens the buyer's email app with the order filled in.
- **Adding a card:** add an entry to `products`. Its page is created automatically at `card.html?c=card-name`.

## Customer accounts (Supabase, free tier)
Accounts stay hidden until `supabase.url` and `supabase.anonKey` are filled in, so the site works without them.

1. **Create a project** at supabase.com (free).
2. **Create the tables:** SQL Editor → New query → paste all of `supabase/setup.sql` → Run.
3. **Connect the site:** Project Settings → API → copy the *Project URL* and the *anon public* key into `supabase` in `config.js`. The anon key is meant to be public; the rules in `setup.sql` make sure each customer can only see their own data.
4. **Allow your site's address:** Authentication → URL Configuration
   - Site URL: `https://USERNAME.github.io/REPO/`
   - Redirect URLs: add `https://USERNAME.github.io/REPO/**` (and `http://localhost:8000/**` for local testing)
5. **Emails (important):** Supabase's built-in email sender is only for testing. It's heavily rate-limited and may only deliver to your own team's addresses. Before real customers sign up, either:
   - add your own SMTP under Authentication → Emails → SMTP Settings (Resend, Brevo, etc. have free tiers), **or**
   - turn off "Confirm email" under Authentication → Providers → Email. Password-reset emails still need SMTP.
6. **Google sign-in** (optional; set `googleSignIn: false` to hide the button):
   - Google Cloud Console → APIs & Services → Credentials → Create OAuth client ID → *Web application*.
   - Authorized redirect URI: the callback URL shown in Supabase under Authentication → Providers → Google (it looks like `https://PROJECT.supabase.co/auth/v1/callback`).
   - Paste the Client ID and Secret into that Supabase Google provider and enable it.

**For Aniata:** orders from signed-in customers show up in Supabase → Table Editor → `orders`. Change an order's `status` (for example `Making`, `Ready`, `Shipped`, `Delivered`) and the customer sees it on their account page. Guest orders arrive only by email or Formspree.

To test locally, run `python3 -m http.server 8000` in this folder and open `http://localhost:8000`.

## Deploy to GitHub Pages
1. Push this folder's contents to the root of a repo (`index.html` must be at the top level).
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder: `/ (root)` → Save.
3. The site goes live at `https://USERNAME.github.io/REPO/` within a minute or two.
4. Optional custom domain: add it under Settings → Pages, tick **Enforce HTTPS**, and update the URLs from step 4 above in Supabase.

`.nojekyll` tells GitHub Pages to serve the files as-is. `404.html` is shown for any missing page.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `cards.html` | All cards, with filters (`?cat=Classic` links work) |
| `card.html?c=…` | One page per card |
| `about.html` | About Aniata |
| `faq.html` | How ordering works and FAQ |
| `custom.html` | Custom card requests |
| `cart.html` | Cart and checkout (guest or signed in) |
| `login.html` | Sign in, create account, reset password |
| `account.html` | Saved details and order history |
| `404.html` | Not found |
| `supabase/setup.sql` | Database tables + security rules (run once in Supabase) |
