/**
 * THE ROYAL HAVEN — LUXURY HOTEL & RESIDENCES
 * Central Rooms & Suites Data Catalog & Page Controllers
 */

const ROOMS_DATA = [
  {
    id: "deluxe-king",
    name: "Deluxe King Room",
    category: "deluxe",
    categoryLabel: "Deluxe Collection",
    price: 420000,
    priceFormatted: "₦420,000",
    capacity: 2,
    capacityLabel: "2 Guests",
    bed: "1 Super King Bed",
    size: "52 m² / 560 sq ft",
    view: "Private Botanical Garden",
    floor: "Floors 2 – 5",
    shortDesc: "A serene sanctuary dressed in warm ivory linens, bespoke teak millwork, and an expansive spa-inspired bathroom with a freestanding soaking tub.",
    longDesc: "The Deluxe King Room embodies timeless understated luxury. Framed by floor-to-ceiling soundproof French windows overlooking the hotel's tranquil botanical courtyard, this room offers a deeply calming retreat. Guests enjoy an artisanal custom-crafted king mattress draped in 600-thread-count Egyptian sateen cotton, a dedicated reading alcove with hand-loomed textiles, and an Italian Calacatta marble en-suite bathroom featuring a rainfall cascade shower, deep soaking tub, and bespoke botanical bath amenities created exclusively for The Royal Haven.",
    featured: true,
    rating: 4.95,
    reviewsCount: 48,
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "600-Thread-Count Egyptian Cotton Bedding",
      "Freestanding Deep Marble Soaking Tub",
      "Rainfall Shower & Dual Vanity Mirrors",
      "Bespoke Diptyque / Royal Haven Amenities",
      "Nespresso Vertuo & Artisan Tea Selection",
      "Bang & Olufsen Bluetooth Audio System",
      "65-inch 4K OLED Smart TV with Streaming",
      "High-Speed Wi-Fi 6 Dedicated Bandwidth",
      "Smart Temperature & Mood Lighting Control",
      "Personal Butler Service on Request",
      "Twice-Daily Housekeeping & Turndown Ritual",
      "Complimentary Mineral Water & Fruit Basket"
    ],
    specifications: {
      checkIn: "3:00 PM",
      checkOut: "12:00 PM",
      smoking: "Non-Smoking throughout",
      extraBed: "Crib available on request",
      voltage: "220V / 240V Multi-plug & USB-C ports"
    }
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    category: "suite",
    categoryLabel: "Executive Suites",
    price: 750000,
    priceFormatted: "₦750,000",
    capacity: 3,
    capacityLabel: "3 Guests",
    bed: "1 Super King Bed + Optional Chaise Lounge",
    size: "86 m² / 925 sq ft",
    view: "Skyline & Private Promenade",
    floor: "Floors 6 – 10",
    shortDesc: "A generous one-bedroom suite featuring a separate living salon, executive work atelier, and marble guest powder room.",
    longDesc: "Designed for distinguished executives and leisure travelers seeking expansive luxury, the Executive Suite balances residential comfort with refined business appointments. The suite comprises an elegant reception salon with plush custom upholstery, a bespoke solid walnut executive workstation equipped with integrated international connectivity, and an intimate dining table for four. The master bedroom offers absolute privacy, complemented by an opulent walk-in dressing wardrobe and a heated marble bathroom with a double cascade shower.",
    featured: true,
    rating: 4.98,
    reviewsCount: 62,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Separate Living Salon & Dining Area",
      "Executive Solid Walnut Work Desk & Ergonomic Chair",
      "Master Marble Bathroom & Separate Guest Powder Room",
      "Walk-in Custom Dressing Wardrobe",
      "Dedicated 24-Hour Clefs d'Or Concierge Access",
      "Complimentary Evening Canapés & Cocktail Hour",
      "Bespoke In-Suite Bar & Sommelier Wine Selection",
      "High-Speed Wi-Fi 6 & Wireless Charging Stations",
      "Bang & Olufsen Premium Acoustic Soundscape",
      "Custom Monogrammed Bathrobes and Slippers",
      "Express In-Suite Check-in and Check-out",
      "Garment Pressing & Shoe Shine Service"
    ],
    specifications: {
      checkIn: "2:00 PM (Priority Early Access)",
      checkOut: "1:00 PM (Late Check-Out Included)",
      smoking: "Non-Smoking",
      extraBed: "Rollaway bed accommodated upon request",
      voltage: "220V / 240V Multi-plug & USB-C ports"
    }
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    category: "penthouse",
    categoryLabel: "Signature Royal Collection",
    price: 2200000,
    priceFormatted: "₦2,200,000",
    capacity: 4,
    capacityLabel: "4 Guests",
    bed: "1 Grand Emperor Bed + 1 King Bed (2 Bedrooms)",
    size: "240 m² / 2,580 sq ft",
    view: "Panoramic Waterfront & City Horizon",
    floor: "Floor 14 (Private Elevator Access)",
    shortDesc: "The pinnacle of grand hospitality, boasting two master suites, private butler kitchen, baby grand piano, and wraparound terrace.",
    longDesc: "The Presidential Suite at The Royal Haven is an architectural masterpiece reserved for heads of state, global luminaries, and connoisseurs of ultra-luxury. Accessed via an encrypted private express elevator, this 240-square-meter residence showcases soaring 4-meter ceilings, hand-picked contemporary art, and an expansive salon appointed with a handcrafted Steinway baby grand piano. The residence includes a banquet dining salon seating eight, a fully fitted discreet service pantry for your personal private chef, two majestic master bedrooms, private sauna, and a panoramic wraparound terrace delivering unbroken sunset views over the water.",
    featured: true,
    rating: 5.0,
    reviewsCount: 34,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Dedicated 24/7 Personal Royal Butler",
      "Private High-Speed Direct Access Elevator",
      "Wraparound Panoramic Sunset Terrace with Daybeds",
      "Steinway & Sons Baby Grand Piano",
      "Private In-Suite Wellness Sauna & Steam Shower",
      "Banquet Dining Room with Butler Pantry",
      "Complimentary Rolls-Royce Chauffeur Airport Transfer",
      "Vintage Champagne & Caviar Welcome Ceremony",
      "Hermès Paris Imperial Bath and Fragrance Collection",
      "Unrestricted 24-Hour In-Suite Chef Service",
      "Full Security Protocol & In-Suite Biometric Safe",
      "Custom Monogrammed Frette Linens & Silk Robes"
    ],
    specifications: {
      checkIn: "Flexible 24-Hour VIP Check-in",
      checkOut: "Flexible Late Check-out upon request",
      smoking: "Allowed on private outdoor terrace only",
      extraBed: "Configurable with adjacent royal connector",
      voltage: "220V / 240V Universal with in-room power conditioning"
    }
  },
  {
    id: "ocean-view-room",
    name: "Ocean View Room",
    category: "deluxe",
    categoryLabel: "Deluxe Collection",
    price: 580000,
    priceFormatted: "₦580,000",
    capacity: 2,
    capacityLabel: "2 Guests",
    bed: "1 King Bed",
    size: "60 m² / 645 sq ft",
    view: "Unobstructed Atlantic Ocean & Coastline",
    floor: "Floors 7 – 12",
    shortDesc: "Sun-drenched haven featuring expansive glass balcony overlooking the gentle rolling waves of the turquoise coastline.",
    longDesc: "Awaken to the soothing melody of Atlantic waves and morning coastal breezes. The Ocean View Room maximizes natural sunlight with full-height floor-to-ceiling glass sliding doors opening onto a private furnished loggia. Inside, cool travertine stone, natural oak, and subtle champagne gold trims reflect the coastal atmosphere. Indulge in an elevated king bed positioned for direct ocean views from the pillow, along with an open-concept stone bath with ocean-facing soaking tub and privacy smart glass.",
    featured: false,
    rating: 4.93,
    reviewsCount: 51,
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Furnished Private Oceanfront Balcony Loggia",
      "Ocean-Facing Deep Travertine Soaking Tub",
      "Smart Switchable Privacy Glass in Bath",
      "Fresh Coastal Breakfast Served In-Room Daily",
      "Telescope for Coastal Stargazing and Marine Views",
      "Bespoke Diptyque Artisan Toiletries",
      "High-Definition 65\" Smart Entertainment Centre",
      "Artisan Beach Tote, Towels & Sun Protection Kit",
      "Bespoke Refreshment Bar with Fine Mineral Waters",
      "High-Speed Wi-Fi 6 Throughout Room & Balcony",
      "Twice-Daily Dedicated Housekeeping Care",
      "Aromatherapy Pillow Mist Sleep Ritual"
    ],
    specifications: {
      checkIn: "3:00 PM",
      checkOut: "12:00 PM",
      smoking: "Non-Smoking",
      extraBed: "Baby cot available",
      voltage: "220V / 240V Multi-plug & USB-C ports"
    }
  },
  {
    id: "royal-penthouse",
    name: "Royal Penthouse",
    category: "penthouse",
    categoryLabel: "Signature Royal Collection",
    price: 3500000,
    priceFormatted: "₦3,500,000",
    capacity: 6,
    capacityLabel: "6 Guests",
    bed: "3 King Bedrooms (En-suite)",
    size: "380 m² / 4,090 sq ft",
    view: "360-Degree Ocean, Lagoon & Cityscape",
    floor: "Top Floor (Floor 16 Penthouse Deck)",
    shortDesc: "The crown jewel of The Royal Haven. A multi-room duplex crowned by a private rooftop plunge pool, sky garden, and personal sommelier.",
    longDesc: "Commanding the entire summit of the hotel, the Royal Penthouse is an unmatched sanctuary of contemporary splendour. Spanning two architectural levels connected by a sculptural floating glass staircase, this crown jewel features three palatial bedroom retreats, a formal dining salon for twelve, a private wine vault curated by our master sommelier, a cinema lounge, and a rooftop sky terrace with heated rim-flow plunge pool, open-air fire table, and sunken cabana lounge.",
    featured: false,
    rating: 5.0,
    reviewsCount: 22,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private Heated Rooftop Plunge Pool & Sky Sunken Lounge",
      "Private Dual-Level Duplex with Floating Staircase",
      "Dedicated Full Staff: Butler, Private Chef & Sommelier",
      "Private In-Penthouse Temperature-Controlled Wine Vault",
      "Bespoke Home Cinema with Dolby Atmos Acoustics",
      "Private Fitness Studio with Peloton & Free Weights",
      "Roundtrip Airport Helicopter or Limousine Transfer",
      "Unlimited In-Suite Spa Therapies & Wellness Treatments",
      "Exclusive Rooftop Dining & Sunset Cocktail Gatherings",
      "Unrestricted VIP Concierge Reservation Privileges",
      "Tailored Monogrammed Robes, Towels & Luggage Tags",
      "Private Biometric Entry & Secure Diplomatic Annex"
    ],
    specifications: {
      checkIn: "Immediate VIP Arrival at Any Hour",
      checkOut: "Guaranteed Late Check-Out (Until 6:00 PM)",
      smoking: "Outdoor Terrace Lounge Only",
      extraBed: "Dedicated staff quarters included",
      voltage: "Global Universal Voltage & Inverter Support"
    }
  },
  {
    id: "garden-view-suite",
    name: "Garden View Suite",
    category: "suite",
    categoryLabel: "Executive Suites",
    price: 490000,
    priceFormatted: "₦490,000",
    capacity: 2,
    capacityLabel: "2 Guests",
    bed: "1 King Bed",
    size: "68 m² / 730 sq ft",
    view: "Lush Tropical Haven Sanctuary & Fountains",
    floor: "Ground & 1st Floor (Direct Garden Path)",
    shortDesc: "A peaceful garden retreat surrounded by exotic flora, private stone patio, outdoor daybed, and fragrant jasmine verandas.",
    longDesc: "Immerse yourself in tranquil green stillness. Nestled amid our meticulously curated botanical sanctuary, the Garden View Suite offers ground-level seclusion with direct private access to stone pathways, reflecting lily ponds, and whispering palm groves. Featuring natural linen textures, bleached teak wood, and a private sheltered flagstone patio with a daybed, this suite is an oasis of calm ideal for mindful relaxation, deep reading, and restorative sleep.",
    featured: false,
    rating: 4.91,
    reviewsCount: 39,
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Private Sheltered Patio with Sunken Daybed",
      "Direct Gated Walkway to Botanical Gardens & Pool",
      "Spacious Living Alcove with Reading Library",
      "Free-Standing Stone Bathtub with Garden Views",
      "Organic Herbal Tea Blends & French Press Bar",
      "Acoustic Sound Insulation & Forest Soundscapes",
      "Bespoke Lavender & Cedarwood Bath Products",
      "Twice-Daily Housekeeping with Evening Turndown",
      "Complimentary Morning Botanical Yoga Session",
      "High-Speed Wi-Fi 6 throughout Suite & Patio",
      "Plush Waffle Robes & Eco-Cotton Slippers",
      "In-Room Smart Climate & Fresh Air Circulation"
    ],
    specifications: {
      checkIn: "3:00 PM",
      checkOut: "12:00 PM",
      smoking: "Non-Smoking",
      extraBed: "Daybed convertible for 1 additional child",
      voltage: "220V / 240V Multi-plug & USB-C ports"
    }
  },
  {
    id: "honeymoon-suite",
    name: "Honeymoon Suite",
    category: "suite",
    categoryLabel: "Signature Royal Collection",
    price: 850000,
    priceFormatted: "₦850,000",
    capacity: 2,
    capacityLabel: "2 Guests",
    bed: "1 Four-Poster King Canopy Bed",
    size: "95 m² / 1,020 sq ft",
    view: "Romantic Oceanfront Sunset Horizon",
    floor: "Floors 11 – 12",
    shortDesc: "Pure romantic indulgence with four-poster canopy bed, champagne welcome ritual, couple's jacuzzi bath, and private sunset veranda.",
    longDesc: "Crafted specifically for celebrating love and intimacy, the Honeymoon Suite delivers an enchanting romantic atmosphere. Centered around a hand-carved four-poster canopy king bed draped in airy gossamer sheer linen, the suite opens onto an expansive private balcony equipped with a heated double whirlpool jacuzzi and plush double daybeds. Enjoy sunset champagne service, scented candlelight turndown, and a bespoke couple's spa treatment voucher included with every stay.",
    featured: false,
    rating: 4.99,
    reviewsCount: 76,
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Four-Poster Canopy King Bed with Silk Drapery",
      "Outdoor Heated Double Jacuzzi on Private Veranda",
      "Complimentary Moët & Chandon Vintage Champagne on Arrival",
      "Daily Decadent Champagne Breakfast in Bed",
      "Included 90-Minute Couple's Sanctuary Massage",
      "Double Rainforest Shower with Steam Function",
      "Custom Monogrammed 'His & Hers' Cashmere Robes",
      "Curated Romantic Vinyl Record Player & Sound System",
      "Rose Petal & Scented Candlelight Turndown Ritual",
      "Late Check-Out Guaranteed until 3:00 PM",
      "Gourmet In-Room Chocolates by Master Chocolatier",
      "Dedicated Private Romance Concierge"
    ],
    specifications: {
      checkIn: "2:00 PM (Guaranteed Early Check-in)",
      checkOut: "3:00 PM (Guaranteed Late Check-out)",
      smoking: "Non-Smoking",
      extraBed: "Not applicable (Couple's Sanctuary)",
      voltage: "220V / 240V Multi-plug & USB-C ports"
    }
  },
  {
    id: "family-residence",
    name: "Family Residence",
    category: "residence",
    categoryLabel: "Family & Residences",
    price: 1250000,
    priceFormatted: "₦1,250,000",
    capacity: 6,
    capacityLabel: "Up to 6 Guests",
    bed: "2 King Beds + 2 Twin Beds (2 Connected Suites)",
    size: "165 m² / 1,775 sq ft",
    view: "Coastal Panorama & Lagoon Garden",
    floor: "Floors 4 – 8",
    shortDesc: "Expansive two-suite interconnected sanctuary designed for family luxury, with private dining lounge, kitchenette, and dedicated children’s amenities.",
    longDesc: "The Family Residence offers effortless luxury for families traveling together, blending supreme comfort with intelligent design. Featuring two expansive master suites with connecting soundproof vestibule doors, a shared residential salon, an interactive dining room with wet bar and pantry kitchenette, and three marble bathrooms. Young guests are warmly pampered with custom welcome gift bags, children's bathrobes, organic bath amenities, and access to the Haven Kids' Discovery Club.",
    featured: false,
    rating: 4.94,
    reviewsCount: 43,
    images: [
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: [
      "Two Interconnecting En-Suite Bedrooms (3 Bathrooms)",
      "Spacious Family Living Room with 75\" 4K Entertainment",
      "Pantry Kitchenette with Sub-Zero Fridge & Microwave",
      "Dedicated Children's Concierge & Baby-Proofing Pack",
      "PlayStation 5 Gaming Station with Board Games Library",
      "Complimentary Access to Haven Kids' Discovery Sanctuary",
      "Family Breakfast Buffet Included Daily",
      "Child-Sized Monogrammed Bathrobes and Slippers",
      "Stroller and Highchair Provided Upon Arrival",
      "Personalized Family Excursion Planning by Concierge",
      "Twice-Daily Housekeeping with Children's Toy Tidy",
      "Complimentary 3-Hour Professional Babysitting Voucher"
    ],
    specifications: {
      checkIn: "3:00 PM",
      checkOut: "1:00 PM",
      smoking: "Non-Smoking",
      extraBed: "Complimentary cots & extra bedding ready",
      voltage: "220V / 240V Multi-plug with safety child covers"
    }
  }
];

// Apply any admin rate/availability/featured overrides persisted in localStorage
function applyAdminRoomOverrides() {
  try {
    const raw = localStorage.getItem("trh_admin_store_v1");
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const overrides = parsed && parsed.roomOverrides;
    if (!overrides) return;
    ROOMS_DATA.forEach(room => {
      const ov = overrides[room.id];
      if (!ov) return;
      if (typeof ov.price === "number" && ov.price > 0) {
        room.price = ov.price;
        room.priceFormatted = formatNaira(ov.price);
      }
      if (typeof ov.featured === "boolean") {
        room.featured = ov.featured;
      }
      if (typeof ov.status === "string") {
        room.status = ov.status;
      }
    });
  } catch (e) {
    // Ignore storage access errors
  }
}

// Helper functions for rooms
function getRoomById(id) {
  if (!id) return ROOMS_DATA[0];
  const found = ROOMS_DATA.find(r => r.id.toLowerCase() === id.toLowerCase().trim());
  return found || ROOMS_DATA[0];
}

function getFeaturedRooms() {
  return ROOMS_DATA.filter(r => r.featured);
}

function formatNaira(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

applyAdminRoomOverrides();

/* --------------------------------------------------------------------------
   ROOM CARD HTML GENERATOR
   -------------------------------------------------------------------------- */
function generateRoomCardHTML(room) {
  return `
    <article class="room-card" data-category="${room.category}" data-price="${room.price}" data-capacity="${room.capacity}">
      <div class="room-card-media">
        <img src="${room.images[0]}" alt="${room.name} at The Royal Haven" loading="lazy">
        <div class="room-card-badge">${room.categoryLabel}</div>
      </div>
      <div class="room-card-body">
        <h3 class="room-card-title">
          <a href="room-details.html?id=${room.id}">${room.name}</a>
        </h3>
        
        <div class="room-specs-list">
          <span class="room-spec-item" title="Room Size">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3H3v18h18V3z"/><path d="M9 3v18"/><path d="M15 3v18"/><path d="M3 9h18"/><path d="M3 15h18"/></svg>
            ${room.size}
          </span>
          <span class="room-spec-item" title="Guest Capacity">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            ${room.capacityLabel}
          </span>
          <span class="room-spec-item" title="Bed Type">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
            ${room.bed}
          </span>
        </div>

        <p class="room-card-desc">${room.shortDesc}</p>

        <div class="room-card-footer">
          <div class="room-price-wrap">
            <span class="price-prefix">From</span>
            <div class="room-price-val">${room.priceFormatted}</div>
            <span class="room-price-unit">per night (demo)</span>
          </div>

          <div class="room-card-actions">
            <a href="room-details.html?id=${room.id}" class="btn btn-outline-forest btn-sm">Details</a>
            <a href="booking.html?room=${room.id}" class="btn btn-primary btn-sm">Book</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

/* --------------------------------------------------------------------------
   CATALOGUE FILTERING & RENDERER (ROOMS.HTML)
   -------------------------------------------------------------------------- */
function initRoomsCatalogue() {
  const gridContainer = document.getElementById("rooms-catalogue-grid");
  const categoryFilter = document.getElementById("filter-category");
  const priceFilter = document.getElementById("filter-price");
  const capacityFilter = document.getElementById("filter-capacity");
  const resetBtn = document.getElementById("filter-reset-btn");
  const countBadge = document.getElementById("rooms-count-badge");

  if (!gridContainer) return;

  function renderRooms() {
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";
    const selectedPrice = priceFilter ? priceFilter.value : "all";
    const selectedCapacity = capacityFilter ? capacityFilter.value : "all";

    const filtered = ROOMS_DATA.filter(room => {
      // Category match
      if (selectedCategory !== "all" && room.category !== selectedCategory) {
        return false;
      }

      // Price match
      if (selectedPrice === "under-500k" && room.price >= 500000) return false;
      if (selectedPrice === "500k-1m" && (room.price < 500000 || room.price > 1000000)) return false;
      if (selectedPrice === "above-1m" && room.price <= 1000000) return false;

      // Capacity match
      if (selectedCapacity === "1-2" && room.capacity > 2) return false;
      if (selectedCapacity === "3-4" && (room.capacity < 3 || room.capacity > 4)) return false;
      if (selectedCapacity === "5-plus" && room.capacity < 5) return false;

      return true;
    });

    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} of ${ROOMS_DATA.length} Accommodations`;
    }

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; background-color: var(--color-white); border: 1px dashed var(--color-gold); border-radius: var(--radius-sm);">
          <h3 style="color: var(--color-primary); margin-bottom: 0.5rem;">No Accommodations Found</h3>
          <p style="color: var(--color-charcoal-muted); margin-bottom: 1.5rem;">No suites currently match your selected filters. Please adjust your criteria.</p>
          <button type="button" class="btn btn-outline-forest btn-sm" id="empty-reset-btn">Reset All Filters</button>
        </div>
      `;
      document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
        if (categoryFilter) categoryFilter.value = "all";
        if (priceFilter) priceFilter.value = "all";
        if (capacityFilter) capacityFilter.value = "all";
        renderRooms();
      });
      return;
    }

    gridContainer.innerHTML = filtered.map(generateRoomCardHTML).join("");
  }

  categoryFilter?.addEventListener("change", renderRooms);
  priceFilter?.addEventListener("change", renderRooms);
  capacityFilter?.addEventListener("change", renderRooms);

  resetBtn?.addEventListener("click", () => {
    if (categoryFilter) categoryFilter.value = "all";
    if (priceFilter) priceFilter.value = "all";
    if (capacityFilter) capacityFilter.value = "all";
    renderRooms();
  });

  // Initial render
  renderRooms();
}

/* --------------------------------------------------------------------------
   DYNAMIC ROOM DETAILS PAGE (ROOM-DETAILS.HTML)
   -------------------------------------------------------------------------- */
function initRoomDetails() {
  const container = document.getElementById("room-details-container");
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const roomId = urlParams.get("id") || "deluxe-king";
  const room = getRoomById(roomId);

  // Update Page Title
  document.title = `${room.name} | The Royal Haven Luxury Hotel`;

  // Update Breadcrumb & Header
  const breadcrumbCurrent = document.getElementById("details-breadcrumb-current");
  const bannerTitle = document.getElementById("details-banner-title");
  const bannerCategory = document.getElementById("details-banner-category");

  if (breadcrumbCurrent) breadcrumbCurrent.textContent = room.name;
  if (bannerTitle) bannerTitle.textContent = room.name;
  if (bannerCategory) bannerCategory.textContent = room.categoryLabel;

  // Build Image Gallery
  const mainImageEl = document.getElementById("details-main-image");
  const thumbsContainer = document.getElementById("details-thumbs-container");

  if (mainImageEl) {
    mainImageEl.src = room.images[0];
    mainImageEl.alt = `${room.name} Master View`;
  }

  if (thumbsContainer) {
    thumbsContainer.innerHTML = room.images.slice(1, 4).map((imgUrl, idx) => `
      <div class="gallery-thumb-item ${idx === 0 ? 'active' : ''}" data-full="${imgUrl}">
        <img src="${imgUrl}" alt="${room.name} Detail view ${idx + 2}" loading="lazy">
      </div>
    `).join("");

    const thumbs = thumbsContainer.querySelectorAll(".gallery-thumb-item");
    thumbs.forEach(thumb => {
      thumb.addEventListener("click", () => {
        thumbs.forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
        const newSrc = thumb.dataset.full;
        if (mainImageEl && newSrc) {
          mainImageEl.style.opacity = "0.4";
          setTimeout(() => {
            mainImageEl.src = newSrc;
            mainImageEl.style.opacity = "1";
          }, 150);
        }
      });
    });
  }

  // Populate Key Specifications Strip
  const sizeVal = document.getElementById("spec-size-val");
  const bedVal = document.getElementById("spec-bed-val");
  const capVal = document.getElementById("spec-cap-val");
  const viewVal = document.getElementById("spec-view-val");

  if (sizeVal) sizeVal.textContent = room.size;
  if (bedVal) bedVal.textContent = room.bed;
  if (capVal) capVal.textContent = room.capacityLabel;
  if (viewVal) viewVal.textContent = room.view;

  // Populate Description
  const longDescEl = document.getElementById("details-long-desc");
  if (longDescEl) longDescEl.textContent = room.longDesc;

  // Populate Amenities Grid
  const amenitiesContainer = document.getElementById("details-amenities-container");
  if (amenitiesContainer) {
    amenitiesContainer.innerHTML = room.amenities.map(amenity => `
      <div class="amenity-card-item">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C5A46D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${amenity}</span>
      </div>
    `).join("");
  }

  // Populate Policies / Specifications List
  const checkinVal = document.getElementById("policy-checkin");
  const checkoutVal = document.getElementById("policy-checkout");
  const smokingVal = document.getElementById("policy-smoking");
  const extraBedVal = document.getElementById("policy-extrabed");
  const voltageVal = document.getElementById("policy-voltage");

  if (checkinVal) checkinVal.textContent = room.specifications.checkIn;
  if (checkoutVal) checkoutVal.textContent = room.specifications.checkOut;
  if (smokingVal) smokingVal.textContent = room.specifications.smoking;
  if (extraBedVal) extraBedVal.textContent = room.specifications.extraBed;
  if (voltageVal) voltageVal.textContent = room.specifications.voltage;

  // Populate Quick Booking Sidebar
  const sidebarPriceVal = document.getElementById("sidebar-price-val");
  const quickBookingForm = document.getElementById("quick-booking-form");
  const reserveNowBtn = document.getElementById("sidebar-reserve-btn");

  if (sidebarPriceVal) sidebarPriceVal.textContent = room.priceFormatted;
  if (quickBookingForm) quickBookingForm.dataset.roomId = room.id;
  if (reserveNowBtn) {
    reserveNowBtn.href = `booking.html?room=${room.id}`;
  }

  // Populate Similar Rooms Section
  const similarContainer = document.getElementById("similar-rooms-grid");
  if (similarContainer) {
    const similarRooms = ROOMS_DATA.filter(r => r.id !== room.id).slice(0, 3);
    similarContainer.innerHTML = similarRooms.map(generateRoomCardHTML).join("");
  }
}

function initHomeFeaturedRooms() {
  const homeGrid = document.getElementById("home-featured-rooms");
  if (!homeGrid) return;
  const featured = getFeaturedRooms();
  const displayRooms = (featured.length > 0 ? featured : ROOMS_DATA).slice(0, 3);
  homeGrid.innerHTML = displayRooms.map(generateRoomCardHTML).join("");
}

// Auto-run on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("home-featured-rooms")) {
    initHomeFeaturedRooms();
  }
  if (document.getElementById("rooms-catalogue-grid")) {
    initRoomsCatalogue();
  }
  if (document.getElementById("room-details-container")) {
    initRoomDetails();
  }
});

// Expose globally
if (typeof window !== "undefined") {
  window.ROOMS_DATA = ROOMS_DATA;
  window.getRoomById = getRoomById;
  window.getFeaturedRooms = getFeaturedRooms;
  window.formatNaira = formatNaira;
  window.generateRoomCardHTML = generateRoomCardHTML;
}
