# THE ROYAL HAVEN — Premium Luxury Hotel & Residences

A complete multi-page five-star luxury hotel website built with clean HTML5, CSS3, and Vanilla JavaScript, now featuring a **Luxury Animated Splash Screen**, an **Executive Admin Login Portal**, and an **Admin Operations Dashboard**.

## Key Features Implemented

### 1. Website Splash Screen (`index.html`, `css/styles.css`, `js/main.js`)
- Full-viewport deep forest green (`#173B32`) and champagne gold (`#C5A46D`) architectural curtain reveal.
- Bespoke geometric SVG crest, display serif typography (`Cormorant Garamond`), hairline divider, live loading progress indicator, and an immediate **Enter Sanctuary** skip button (`Escape` key also dismisses).
- Uses `sessionStorage` so it plays once per session on initial entry and can be replayed anytime via the footer **Replay Welcome Intro** button or `index.html?splash=1`.

### 2. Admin Dashboard Login (`admin-login.html`, `js/admin.js`)
- Split-screen luxury editorial layout matching The Royal Haven's identity.
- Staff division selector tabs: **Executive**, **Concierge**, and **Reservations**.
- Form validation, password show/hide toggle, **Remember this terminal** persistence, and an interactive **Forgot Passcode** recovery modal.
- Includes one-click **Fill Demo Credentials** for quick portfolio testing:
  - Executive: `admin@theroyalhaven.com` / `RoyalHaven2026!`
  - Concierge: `concierge.lead@theroyalhaven.com` / `ClefsDor2026!`
  - Reservations: `reservations@theroyalhaven.com` / `SuitesAdmin2026!`

### 3. Executive Admin Dashboard (`admin-dashboard.html`, `js/admin.js`)
- Protected by client-side demo session check (`trh_admin_session`), redirecting unauthenticated visits back to `admin-login.html`.
- Displays property occupancy KPIs, sample VIP reservations, live suite inventory synced from `js/rooms.js`, and a **Sign Out** button.

### 4. Complete Public Multi-Page Website
- `index.html` — Homepage with Splash Screen, Hero, Quick Search, Featured Suites, Heritage, Dining, Experiences, Testimonials, CTA & Newsletter
- `rooms.html` — Interactive 8-suite catalogue with category, Naira price range, and capacity filters
- `room-details.html` — Dynamic suite gallery, specifications, amenities, and quick reservation sidebar
- `dining.html` — Culinary venues and table reservation modal
- `experiences.html` — Leisure & facilities showcase with concierge inquiry modal
- `gallery.html` — Filterable photography grid with keyboard-accessible lightbox
- `about.html` — Heritage story & property statistics
- `contact.html` — Contact details, validated inquiry form, and FAQ accordion
- `booking.html` — Real-time Naira reservation calculator and printable confirmation voucher

## Running Locally in VS Code
1. Open `/home/bukola/Downloads/THE ROYAL HAVEN` in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (or run `python3 -m http.server 8000` in the folder).
3. Open `index.html` to experience the splash screen, or navigate directly to `admin-login.html` via the **Admin Portal** link in the top bar or footer.

> **Disclaimer:** This is a frontend portfolio demonstration. Authentication, reservations, and metrics are simulated client-side with no live backend or payment processing.
