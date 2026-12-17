# Hotel Order System (GitHub Pages + Firebase)
No server needed. Hosted free on GitHub Pages; data & live updates by Firebase Firestore.

## 1. Firebase setup (once)
1. firebase.google.com > Add project (free Spark plan).
2. Build > **Firestore Database** > Create (production mode).
3. Build > **Authentication** > Get started > enable **Email/Password**. Add users: your admin and kitchen emails.
4. Firestore > **Rules** > paste `firestore.rules` (change the emails to yours) > Publish.
5. Project settings > Your apps > **Web (</>)** > copy the config into `firebase-config.js`. Also set HOTEL_NAME.

## 2. GitHub Pages
Upload all files to a repo > Settings > Pages > Deploy from branch `main` / root.
Your site: `https://USERNAME.github.io/REPO/`

## 3. Pages
- Customer / attender: `.../index.html?table=5` (make one QR per table). Without `?table`, it asks the table number.
- Kitchen tablet: `.../kitchen.html` — log in, tap **Turn on sound**. Rings until Accept.
- Admin: `.../admin.html` — add items (photo auto-shrunk), change price, hide, print bill & close.

## 4. Android app
Use Capacitor with `"server": {"url": "https://USERNAME.github.io/REPO/index.html"}` (see Capacitor docs), or just open the link in Chrome > Add to Home screen.

Note: order totals are calculated in the customer's browser; fine for a dining-room setup, as staff see the items on the bill.

## v2 additions
Categories + search, order notes, live status on customer phone, Malayalam/English switch, daily report, table move,
WhatsApp bill, QR generator, decimal prices (2.25), currency selector (admin header, applies to whole site).
**Re-publish `firestore.rules`** after updating (new `settings` rule and order status read).

## v3 additions
Order cancel (customer while "new"; kitchen/admin any time), out-of-stock toggle in kitchen, call waiter / need water
(shown on `waiter.html` with sound, plus "ready to serve" list), history by date range + CSV download (opens in Excel),
kitchen KOT print, installable app (PWA: open site in Chrome > Add to Home screen), customer rating & comments (shown in admin).
**Re-publish `firestore.rules`** (new `calls` and `feedback` rules). Add the waiters' login emails to the rules list too.
