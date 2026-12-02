# THE ROYAL HAVEN — Premium Luxury Hotel & Residences

> An iconic international five-star luxury hotel website built with clean HTML5, CSS3, and Vanilla JavaScript. Designed for editorial sophistication, responsive performance, rich interactivity, and freelance portfolio presentation.

---

## 1. Brand Identity & Overview

- **Brand Name:** THE ROYAL HAVEN
- **Industry:** Ultra-Luxury Hotels, Private Residences, Fine Dining & Wellness
- **Location (Demo):** 14 Royal Palm Way, Victoria Island Waterfront, Lagos, Nigeria
- **Brand Personality:** Elegant, Exclusive, Peaceful, Sophisticated, Premium, Welcoming
- **Aesthetic Direction:** Editorial luxury hospitality inspired by Aman, Belmond, Rosewood, and Cheval Blanc.

### Colour Palette
| Tone | Hex Code | Purpose |
| :--- | :--- | :--- |
| **Deep Forest Green** | `#173B32` | Primary brand canvas, header background, editorial titles |
| **Champagne Gold** | `#C5A46D` | Accent accents, active borders, key CTA buttons, star ratings |
| **Warm Ivory** | `#F7F4ED` | Primary background, high legibility, soft warmth |
| **Soft Beige** | `#E9E2D6` | Secondary surfaces, dividers, card strokes |
| **Charcoal** | `#242622` | Body typography, high-contrast readability |
| **Pure White** | `#FFFFFF` | Card containers, modals, clean surfaces |

### Typography
- **Headings & Display:** `Cormorant Garamond` (Google Fonts, weights 400, 500, 600, 700)
- **Body & Controls:** `Manrope` (Google Fonts, weights 300, 400, 500, 600, 700)

---

## 2. Complete Multi-Page Architecture

This project is a multi-page website featuring 9 distinct HTML pages:

1. **`index.html` — Homepage**
   - Fullscreen cinematic hero with tagline, heading, and dual CTAs.
   - Live booking search bar with check-in, check-out, guests, room type, and quick search.
   - Welcome narrative section introducing the hotel sanctuary.
   - Featured accommodations showcasing 3 signature suites with starting rates in ₦.
   - Two-column brand heritage section with floating award credentials.
   - Dining preview showcasing Michelin-calibre cuisine.
   - Curated leisure & wellness preview (Lotus Spa, Horizon Infinity Pool, Technogym Fitness).
   - 3 realistic demo guest testimonials with star ratings.
   - Call-to-action banner and newsletter subscription.

2. **`rooms.html` — Rooms & Suites Catalogue**
   - Catalogue of all 8 room types:
     1. *Deluxe King Room* (₦420,000 / night)
     2. *Executive Suite* (₦750,000 / night)
     3. *Presidential Suite* (₦2,200,000 / night)
     4. *Ocean View Room* (₦580,000 / night)
     5. *Royal Penthouse* (₦3,500,000 / night)
     6. *Garden View Suite* (₦490,000 / night)
     7. *Honeymoon Suite* (₦850,000 / night)
     8. *Family Residence* (₦1,250,000 / night)
   - Real-time client-side filtering by:
     - Collection Category (All, Deluxe, Executive Suites, Penthouses, Residences)
     - Price Range (Under ₦500k, ₦500k - ₦1m, Above ₦1m)
     - Guest Capacity (1-2 Guests, 3-4 Guests, 5+ Guests)
   - Dynamic counter badge and empty state fallback.

3. **`room-details.html` — Dynamic Room Details**
   - Reads URL parameter `?id=deluxe-king` (or fallback).
   - Large interactive image gallery with clickable thumbnails and smooth cross-fade.
   - Specification grid: suite dimensions, bed type, guest capacity, primary view, floor level.
   - In-depth architectural narrative.
   - Complete amenities checklist with luxury check icons.
   - Hotel policies & check-in/out protocols.
   - Sticky quick reservation sidebar calculating stay parameters and linking directly to booking.
   - Similar accommodations recommendation cards.

4. **`dining.html` — Restaurants & Dining**
   - Detailed showcase of four venues:
     - *The Grand Pavilion* (Main fine dining restaurant)
     - *Celestia Sky Lounge & Bar* (Rooftop sunset mixology)
     - *The Garden Courtyard & Tea Room* (Afternoon tea & garden lounge)
     - *The Sommelier’s Cellar & Private Banquets* (Subterranean private tastings)
   - Operating hours, dress codes, culinary philosophies, and sample menus with prices in ₦.
   - Interactive table reservation modal with validation and instant toast confirmation.

5. **`experiences.html` — Experiences & Activities**
   - Eight luxury facilities & experiences:
     - Haven Lotus Spa & Wellness Sanctuary
     - Horizon Heated Infinity Edge Pool
     - Technogym Fitness & Wellness Atelier
     - Private Sunseeker Yacht Coastal Charters
     - The Royal Grand Ballroom (Galas & Banquets)
     - Fairytale Wedding Celebrations
     - Executive Boardroom & Telepresence Facilities
     - Clefs d'Or Concierge & Rolls-Royce Chauffeur Fleet
   - Interactive experience booking/inquiry modal with concierge feedback.

6. **`gallery.html` — Visual Gallery**
   - 18 high-resolution luxury hospitality photographs.
   - Instant category filtering tabs: *All, Rooms, Suites, Dining, Pool, Spa, Architecture*.
   - Lightbox modal with next/previous navigation, keyboard support (Left, Right, Esc), close button, and image captions.

7. **`about.html` — About The Royal Haven**
   - Brand origins and architectural narrative.
   - Statistics banner (98 Suites, 4 Michelin Venues, 15+ Awards, 99.4% Satisfaction).
   - Core philosophy: "The Art of Thoughtful Sanctuary".
   - Four founding pillars: Uncompromising Quality, Discretion, Cultural Warmth, Eco Stewardship.
   - Why guests choose us: Prime Waterfront Location, Clefs d'Or Concierge, Gastronomy, Acoustic Seclusion.
   - Executive leadership spotlight: General Manager, Executive Chef, Head Concierge.

8. **`contact.html` — Contact & Concierge**
   - Contact details, telephone numbers, and 24/7 operating hours.
   - Interactive contact form with input validation and feedback toast.
   - Styled luxury location map card showing Victoria Island waterfront coordinates and airport transfer guidance.
   - Interactive 6-item FAQ accordion with smooth open/collapse animations.

9. **`booking.html` — Reservation Engine**
   - Stepped reservation interface (Stay Dates, Room Selection, Guest Profile, Add-ons).
   - Real-time live billing summary sidebar:
     - Auto-calculates stay nights (`check-out - check-in`).
     - Nightly rate × nights subtotal in Nigerian Naira (₦).
     - 7.5% Nigerian VAT and 5% Luxury Hospitality Fee.
     - Add-ons (Chauffeur transfer, Moët & Chandon champagne welcome, daily breakfast, Lotus Spa).
     - Real-time grand total in ₦.
   - Form validation with inline error messaging.
   - Generates unique reference code (`TRH-2026-XXXXX`).
   - Opens printable luxury Confirmation Voucher modal (`window.print()`).

10. **`admin.html` — Executive Operations & Concierge Console**
    - Matches the Deep Forest Green & Champagne Gold editorial design system.
    - Executive Overview with live revenue KPIs, occupancy rate, collection revenue chart, and operations audit feed.
    - Full Suite Reservations ledger (`TRH-2026-XXXXX`) with status workflow (`Pending`, `Confirmed`, `Checked-In`, `Checked-Out`, `Cancelled`), walk-in booking creation, printable itinerary vouchers, and CSV export.
    - Suites & Rates editor allowing live nightly rate, key inventory, availability status, and featured-suite updates synced across `rooms.html`, `room-details.html`, and `booking.html` via `localStorage`.
    - Dining & Experiences management synced with `dining.html` and `experiences.html`.
    - Concierge Inbox & Royal Haven Gazette subscriber management synced with `contact.html` and newsletter forms.
    - Optional Console Lock Screen (demo passcode `2026`) and JSON/CSV data export & reset tools.

---

## 3. Project File Structure

```
THE-ROYAL-HAVEN/
│
├── index.html              # Homepage
├── rooms.html              # Rooms & Suites Catalogue
├── room-details.html       # Individual Room Details
├── dining.html             # Restaurants & Dining
├── experiences.html        # Hotel Experiences & Facilities
├── gallery.html            # Visual Gallery with Lightbox
├── about.html              # Brand Story & Heritage
├── contact.html            # Contact & FAQ Accordion
├── booking.html            # Reservation Engine & Voucher
├── admin.html              # Executive Admin & Concierge Console
│
├── css/
│   ├── styles.css          # Master Luxury Design System
│   └── admin.css           # Executive Admin Console Stylesheet
│
├── js/
│   ├── main.js             # Navigation, Lightbox, Modals, Accordions, Toasts
│   ├── rooms.js            # Rooms Catalog Data, Dynamic Rendering, Currency
│   ├── booking.js          # Booking Engine, Real-Time Calculations, Voucher
│   ├── store.js            # Shared Client-Side localStorage Operations Store
│   └── admin.js            # Admin Console Dashboard & CRUD Controllers
│
├── assets/
│   ├── images/             # Local images directory
│   └── icons/              # Local icons directory
│
└── README.md               # Documentation & Portfolio Guide
```

---

## 4. How to Run Locally in VS Code

This website runs with zero build steps or external dependencies.

### Option A: Using VS Code Live Server (Recommended)
1. Open the project folder in VS Code:
   ```bash
   code "/path/to/THE ROYAL HAVEN"
   ```
2. Install the **Live Server** extension by Ritwick Dey from the VS Code Extensions Marketplace (`Ctrl+Shift+X` -> search `Live Server`).
3. Right-click on `index.html` in the file explorer and click **"Open with Live Server"**.
4. The website will automatically launch in your default web browser at `http://127.0.0.1:5500/index.html`.

### Option B: Using Python (Built-in Web Server)
In your terminal, navigate to the project directory and run:
```bash
# Python 3
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in any modern web browser.

### Option C: Using Node.js (npx serve)
```bash
npx serve .
```

---

## 5. Key Interactive Features & Technical Polish

- **Clean Vanilla JavaScript:** Zero dependencies or heavy libraries. Fast, responsive, lightweight.
- **Glassmorphic Sticky Header:** Transitions with subtle backdrop blur upon scrolling.
- **Mobile Drawer Menu:** Smooth slide-out mobile drawer with backdrop overlay and scroll lock.
- **Dynamic URL Parameters:**
  - `rooms.html` links directly to `room-details.html?id=<room-slug>`.
  - `room-details.html` pre-fills `booking.html?room=<room-slug>`.
  - Hero search bar passes query parameters to `booking.html`.
- **Dynamic Live Pricing Engine:**
  - Real-time calculation of nights, rates in Nigerian Naira (₦), taxes (7.5% VAT + 5% service), and selected luxury add-ons.
- **Voucher Modal & Printing:**
  - Complete confirmation voucher with unique reference (`TRH-2026-XXXXX`), date breakdown, guest info, and `@media print` layout.
- **Lightbox Image Viewer:**
  - Keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`), prev/next arrow buttons, image zoom icons, and captions.
- **Form Validation & Toast Notification System:**
  - Live feedback for newsletter subscriptions, table reservations, experience inquiries, contact forms, and suite bookings.
- **Accessibility & SEO:**
  - Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<aside>`).
  - Meaningful `alt` attributes, ARIA attributes, form labels, and meta descriptions.

---

## 6. Disclaimer

*This website is a fictional front-end web development portfolio demonstration for **THE ROYAL HAVEN**. All hotel information, room rates in Nigerian Naira (₦), and booking confirmation codes are created solely for presentation and demonstration purposes. No live credit card transactions or actual room reservations are processed.*

---

**Crafted with excellence for luxury hospitality web presentation.**
