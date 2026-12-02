/**
 * THE ROYAL HAVEN — LUXURY HOTEL & RESIDENCES
 * Shared Client-Side Persistence & Demo Operations Store (localStorage)
 */

(function () {
  const STORAGE_KEY = "trh_admin_store_v1";

  function offsetDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
  }

  function offsetTimestamp(hoursAgo) {
    const d = new Date(Date.now() - hoursAgo * 3600 * 1000);
    return d.toISOString();
  }

  function formatNaira(amount) {
    return "₦" + Math.round(Number(amount) || 0).toLocaleString("en-NG");
  }

  function calculateStayPricing(nightlyRate, nights, addons = []) {
    const safeNights = Math.max(1, parseInt(nights, 10) || 1);
    const rate = Number(nightlyRate) || 0;
    const roomSubtotal = rate * safeNights;
    const addonsTotal = addons.reduce((sum, item) => sum + (Number(item.cost) || 0), 0);
    const vat = Math.round(roomSubtotal * 0.075);
    const serviceCharge = Math.round(roomSubtotal * 0.05);
    const grandTotal = roomSubtotal + vat + serviceCharge + addonsTotal;

    return {
      nights: safeNights,
      nightlyRate: rate,
      roomSubtotal,
      addonsTotal,
      vat,
      serviceCharge,
      grandTotal,
      grandTotalFormatted: formatNaira(grandTotal)
    };
  }

  const DEFAULT_ROOM_INVENTORY = {
    "deluxe-king": { units: 28, status: "Available" },
    "executive-suite": { units: 18, status: "Available" },
    "presidential-suite": { units: 4, status: "Available" },
    "ocean-view-room": { units: 20, status: "Available" },
    "royal-penthouse": { units: 2, status: "Limited" },
    "garden-view-suite": { units: 12, status: "Available" },
    "honeymoon-suite": { units: 8, status: "Available" },
    "family-residence": { units: 6, status: "Available" }
  };

  function createSeedState() {
    const reservations = [
      {
        id: "res-1",
        referenceCode: "TRH-2026-84K2M",
        guestName: "Chief Adebayo & Mrs. Folake Ogunleye",
        guestEmail: "a.ogunleye@ogunleyeholdings.ng",
        guestPhone: "+234 803 412 8890",
        country: "Ikoyi, Lagos",
        roomId: "royal-penthouse",
        roomName: "Royal Penthouse",
        roomCategory: "Signature Royal Collection",
        checkin: offsetDate(-1),
        checkout: offsetDate(3),
        nights: 4,
        adults: 4,
        children: 0,
        nightlyRate: 3500000,
        addons: [
          { name: "Chauffeured Airport Limousine (One-Way)", cost: 85000 },
          { name: "Vintage Champagne & Caviar Welcome", cost: 120000 }
        ],
        addonsTotal: 205000,
        roomSubtotal: 14000000,
        vat: 1050000,
        serviceCharge: 700000,
        grandTotalValue: 15955000,
        grandTotal: "₦15,955,000",
        status: "Checked-In",
        specialRequests: "Private elevator PIN configured; Dom Pérignon chilled for 6:00 PM terrace reception.",
        createdAt: offsetTimestamp(36)
      },
      {
        id: "res-2",
        referenceCode: "TRH-2026-91V7P",
        guestName: "Dr. Chidi Nwosu",
        guestEmail: "chidi.nwosu@imperialmed.co.uk",
        guestPhone: "+44 7700 900412",
        country: "London, UK",
        roomId: "executive-suite",
        roomName: "Executive Suite",
        roomCategory: "Executive Suites",
        checkin: offsetDate(0),
        checkout: offsetDate(4),
        nights: 4,
        adults: 1,
        children: 0,
        nightlyRate: 750000,
        addons: [
          { name: "Daily Artisanal Gourmet Breakfast", cost: 180000 }
        ],
        addonsTotal: 180000,
        roomSubtotal: 3000000,
        vat: 225000,
        serviceCharge: 150000,
        grandTotalValue: 3555000,
        grandTotal: "₦3,555,000",
        status: "Confirmed",
        specialRequests: "Arriving via BA75; high floor quiet suite with solid walnut desk setup.",
        createdAt: offsetTimestamp(18)
      },
      {
        id: "res-3",
        referenceCode: "TRH-2026-39C4L",
        guestName: "Amara & Julian Vance",
        guestEmail: "amara.vance@ateliervance.com",
        guestPhone: "+1 212 555 0194",
        country: "New York, USA",
        roomId: "honeymoon-suite",
        roomName: "Honeymoon Suite",
        roomCategory: "Signature Royal Collection",
        checkin: offsetDate(0),
        checkout: offsetDate(3),
        nights: 3,
        adults: 2,
        children: 0,
        nightlyRate: 850000,
        addons: [
          { name: "Haven Lotus Spa Couple's Treatment", cost: 150000 },
          { name: "Vintage Champagne & Caviar Welcome", cost: 120000 }
        ],
        addonsTotal: 270000,
        roomSubtotal: 2550000,
        vat: 191250,
        serviceCharge: 127500,
        grandTotalValue: 3138750,
        grandTotal: "₦3,138,750",
        status: "Confirmed",
        specialRequests: "Anniversary celebration — rose petal turndown and sunset jacuzzi prepared.",
        createdAt: offsetTimestamp(12)
      },
      {
        id: "res-4",
        referenceCode: "TRH-2026-62R8N",
        guestName: "Ambassador Jean-Luc Moreau",
        guestEmail: "jl.moreau@diplomatie.fr",
        guestPhone: "+33 6 12 45 78 90",
        country: "Paris, France",
        roomId: "presidential-suite",
        roomName: "Presidential Suite",
        roomCategory: "Signature Royal Collection",
        checkin: offsetDate(2),
        checkout: offsetDate(5),
        nights: 3,
        adults: 2,
        children: 0,
        nightlyRate: 2200000,
        addons: [
          { name: "Chauffeured Airport Limousine (One-Way)", cost: 85000 }
        ],
        addonsTotal: 85000,
        roomSubtotal: 6600000,
        vat: 495000,
        serviceCharge: 330000,
        grandTotalValue: 7510000,
        grandTotal: "₦7,510,000",
        status: "Pending",
        specialRequests: "Diplomatic protocol briefing requested with Head of Security 24 hours prior.",
        createdAt: offsetTimestamp(5)
      },
      {
        id: "res-5",
        referenceCode: "TRH-2026-17T5W",
        guestName: "Tunde & Zainab Bakare",
        guestEmail: "zainab.bakare@zenithventures.ng",
        guestPhone: "+234 809 771 2345",
        country: "Abuja, Nigeria",
        roomId: "family-residence",
        roomName: "Family Residence",
        roomCategory: "Family & Residences",
        checkin: offsetDate(-2),
        checkout: offsetDate(0),
        nights: 2,
        adults: 2,
        children: 3,
        nightlyRate: 1250000,
        addons: [
          { name: "Daily Artisanal Gourmet Breakfast", cost: 90000 }
        ],
        addonsTotal: 90000,
        roomSubtotal: 2500000,
        vat: 187500,
        serviceCharge: 125000,
        grandTotalValue: 2902500,
        grandTotal: "₦2,902,500",
        status: "Checked-In",
        specialRequests: "Late 2:00 PM checkout requested; Kids' Discovery Club pass active.",
        createdAt: offsetTimestamp(52)
      },
      {
        id: "res-6",
        referenceCode: "TRH-2026-45D1Q",
        guestName: "Elena Rostova",
        guestEmail: "elena.rostova@zurichcapital.ch",
        guestPhone: "+41 79 345 67 89",
        country: "Zurich, Switzerland",
        roomId: "ocean-view-room",
        roomName: "Ocean View Room",
        roomCategory: "Deluxe Collection",
        checkin: offsetDate(-4),
        checkout: offsetDate(-1),
        nights: 3,
        adults: 1,
        children: 0,
        nightlyRate: 580000,
        addons: [],
        addonsTotal: 0,
        roomSubtotal: 1740000,
        vat: 130500,
        serviceCharge: 87000,
        grandTotalValue: 1957500,
        grandTotal: "₦1,957,500",
        status: "Checked-Out",
        specialRequests: "Hypoallergenic pillows; expressed delight with coastal sunrise views.",
        createdAt: offsetTimestamp(110)
      },
      {
        id: "res-7",
        referenceCode: "TRH-2026-53M9X",
        guestName: "Kemi & Seyi Adeyemo",
        guestEmail: "seyi.adeyemo@lagosdesign.ng",
        guestPhone: "+234 812 300 4411",
        country: "Victoria Island, Lagos",
        roomId: "deluxe-king",
        roomName: "Deluxe King Room",
        roomCategory: "Deluxe Collection",
        checkin: offsetDate(4),
        checkout: offsetDate(6),
        nights: 2,
        adults: 2,
        children: 0,
        nightlyRate: 420000,
        addons: [],
        addonsTotal: 0,
        roomSubtotal: 840000,
        vat: 63000,
        serviceCharge: 42000,
        grandTotalValue: 945000,
        grandTotal: "₦945,000",
        status: "Cancelled",
        specialRequests: "Rescheduling for next month's art fair weekend.",
        createdAt: offsetTimestamp(74)
      }
    ];

    const diningReservations = [
      {
        id: "din-1",
        guestName: "Chief Adebayo Ogunleye",
        venue: "The Grand Pavilion",
        date: offsetDate(0),
        time: "8:00 PM",
        guests: 6,
        notes: "Private corner booth; Sommelier pairing menu.",
        status: "Confirmed",
        createdAt: offsetTimestamp(6)
      },
      {
        id: "din-2",
        guestName: "Nadia Al-Mansoor",
        venue: "Celestia Sky Lounge & Bar",
        date: offsetDate(0),
        time: "6:30 PM",
        guests: 4,
        notes: "Sunset deck seating; non-alcoholic botanical cocktails.",
        status: "Pending",
        createdAt: offsetTimestamp(3)
      },
      {
        id: "din-3",
        guestName: "Amara & Julian Vance",
        venue: "The Sommelier's Cellar & Private Banquets",
        date: offsetDate(1),
        time: "8:30 PM",
        guests: 2,
        notes: "Anniversary 7-course tasting with Grand Cru flight.",
        status: "Confirmed",
        createdAt: offsetTimestamp(9)
      },
      {
        id: "din-4",
        guestName: "Lady Beatrice Okonkwo",
        venue: "The Garden Courtyard & Tea Room",
        date: offsetDate(1),
        time: "3:30 PM",
        guests: 5,
        notes: "Royal Afternoon Tea; gluten-free scones for one guest.",
        status: "Seated",
        createdAt: offsetTimestamp(20)
      }
    ];

    const experienceInquiries = [
      {
        id: "exp-1",
        guestName: "Chief Adebayo Ogunleye",
        email: "a.ogunleye@ogunleyeholdings.ng",
        experience: "Private Sunseeker Yacht Coastal Charters",
        date: offsetDate(1),
        guests: 8,
        notes: "4-hour Atlantic sunset cruise with onboard chef.",
        status: "Confirmed",
        createdAt: offsetTimestamp(8)
      },
      {
        id: "exp-2",
        guestName: "Amara Vance",
        email: "amara.vance@ateliervance.com",
        experience: "Haven Lotus Spa & Wellness Sanctuary",
        date: offsetDate(1),
        guests: 2,
        notes: "Couple's 90-minute aromatherapy & hydrotherapy suite.",
        status: "Scheduled",
        createdAt: offsetTimestamp(5)
      },
      {
        id: "exp-3",
        guestName: "Meridian Capital Partners",
        email: "events@meridiancapital.ng",
        experience: "Executive Boardroom & Telepresence Facilities",
        date: offsetDate(3),
        guests: 14,
        notes: "Full-day private summit with working Michelin lunch.",
        status: "Pending",
        createdAt: offsetTimestamp(2)
      },
      {
        id: "exp-4",
        guestName: "Dr. Chidi Nwosu",
        email: "chidi.nwosu@imperialmed.co.uk",
        experience: "Clefs d'Or Concierge & Rolls-Royce Chauffeur Fleet",
        date: offsetDate(0),
        guests: 1,
        notes: "Murtala Muhammed International tarmac transfer at 4:15 PM.",
        status: "Confirmed",
        createdAt: offsetTimestamp(14)
      }
    ];

    const contactMessages = [
      {
        id: "msg-1",
        name: "Soraia Mendes",
        email: "soraia@vogueeditorial.pt",
        phone: "+351 912 345 678",
        subject: "Press & Editorial Feature Inquiry",
        message: "We would love to feature The Royal Haven's waterfront architecture and Royal Penthouse in our Autumn Luxury Travel issue.",
        status: "Unread",
        conciergeNote: "",
        createdAt: offsetTimestamp(1.5)
      },
      {
        id: "msg-2",
        name: "Engr. Ibrahim Danjuma",
        email: "idanjuma@northernenergy.ng",
        phone: "+234 802 998 1122",
        subject: "Royal Grand Ballroom Gala Booking",
        message: "Inquiring about full ballroom buyout availability for a 220-guest philanthropic gala dinner in December.",
        status: "Unread",
        conciergeNote: "",
        createdAt: offsetTimestamp(4)
      },
      {
        id: "msg-3",
        name: "Claire Beaumont",
        email: "c.beaumont@genevafamilyoffice.ch",
        phone: "+41 22 819 0010",
        subject: "Long-Stay Family Residence Request",
        message: "Requesting bespoke 21-night residency terms for the Family Residence including private nanny and chauffeur.",
        status: "Replied",
        conciergeNote: "Sent bespoke 21-night residential proposal and VIP concierge dossier.",
        createdAt: offsetTimestamp(26)
      }
    ];

    const subscribers = [
      { id: "sub-1", email: "a.ogunleye@ogunleyeholdings.ng", subscribedAt: offsetTimestamp(48) },
      { id: "sub-2", email: "amara.vance@ateliervance.com", subscribedAt: offsetTimestamp(30) },
      { id: "sub-3", email: "elena.rostova@zurichcapital.ch", subscribedAt: offsetTimestamp(25) },
      { id: "sub-4", email: "folashade.williams@ikoyiclub.ng", subscribedAt: offsetTimestamp(11) },
      { id: "sub-5", email: "henrik.lindqvist@nordicart.se", subscribedAt: offsetTimestamp(4) }
    ];

    const roomOverrides = {};
    Object.keys(DEFAULT_ROOM_INVENTORY).forEach(id => {
      roomOverrides[id] = {
        units: DEFAULT_ROOM_INVENTORY[id].units,
        status: DEFAULT_ROOM_INVENTORY[id].status
      };
    });

    const activityLog = [
      {
        id: "act-1",
        type: "reservation",
        title: "Diplomatic stay TRH-2026-62R8N awaiting protocol approval",
        actor: "Booking Engine",
        timestamp: offsetTimestamp(5)
      },
      {
        id: "act-2",
        type: "dining",
        title: "Sunset deck request logged at Celestia Sky Lounge",
        actor: "Dining Concierge",
        timestamp: offsetTimestamp(3)
      },
      {
        id: "act-3",
        type: "inbox",
        title: "New Press & Editorial inquiry from Vogue Portugal",
        actor: "Concierge Desk",
        timestamp: offsetTimestamp(1.5)
      }
    ];

    return {
      version: 1,
      reservations,
      diningReservations,
      experienceInquiries,
      contactMessages,
      subscribers,
      roomOverrides,
      activityLog
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        saveState(seed);
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.reservations)) {
        const seed = createSeedState();
        saveState(seed);
        return seed;
      }
      return parsed;
    } catch (e) {
      return createSeedState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function logActivity(state, type, title, actor = "Admin Console") {
    if (!Array.isArray(state.activityLog)) state.activityLog = [];
    state.activityLog.unshift({
      id: "act-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      type,
      title,
      actor,
      timestamp: new Date().toISOString()
    });
    state.activityLog = state.activityLog.slice(0, 30);
  }

  function getMergedRooms(baseRooms) {
    const rooms = Array.isArray(baseRooms) ? baseRooms : (window.ROOMS_DATA || []);
    const state = loadState();
    const overrides = state.roomOverrides || {};

    return rooms.map(room => {
      const ov = overrides[room.id] || {};
      const price = typeof ov.price === "number" && ov.price > 0 ? ov.price : room.price;
      const featured = typeof ov.featured === "boolean" ? ov.featured : room.featured;
      const units = typeof ov.units === "number" && ov.units > 0
        ? ov.units
        : (DEFAULT_ROOM_INVENTORY[room.id]?.units || 8);
      const status = ov.status || DEFAULT_ROOM_INVENTORY[room.id]?.status || "Available";

      return {
        ...room,
        price,
        priceFormatted: formatNaira(price),
        featured,
        units,
        status
      };
    });
  }

  function addReservation(payload, actor = "Guest Website") {
    const state = loadState();
    const id = "res-" + Date.now();
    const nights = Math.max(1, parseInt(payload.nights, 10) || 1);
    const rate = Number(payload.nightlyRate) || 0;
    const addons = Array.isArray(payload.addons) ? payload.addons : [];
    const calc = calculateStayPricing(rate, nights, addons);

    const record = {
      id,
      referenceCode: payload.referenceCode || ("TRH-2026-" + Math.random().toString(36).substring(2, 7).toUpperCase()),
      guestName: payload.guestName || "VIP Guest",
      guestEmail: payload.guestEmail || "",
      guestPhone: payload.guestPhone || "",
      country: payload.country || "Lagos, Nigeria",
      roomId: payload.roomId || "deluxe-king",
      roomName: payload.roomName || "Deluxe King Room",
      roomCategory: payload.roomCategory || "Deluxe Collection",
      checkin: payload.checkin || offsetDate(2),
      checkout: payload.checkout || offsetDate(5),
      nights: calc.nights,
      adults: parseInt(payload.adults, 10) || 2,
      children: parseInt(payload.children, 10) || 0,
      nightlyRate: calc.nightlyRate,
      addons,
      addonsTotal: calc.addonsTotal,
      roomSubtotal: calc.roomSubtotal,
      vat: calc.vat,
      serviceCharge: calc.serviceCharge,
      grandTotalValue: payload.grandTotalValue || calc.grandTotal,
      grandTotal: payload.grandTotal || calc.grandTotalFormatted,
      status: payload.status || "Confirmed",
      specialRequests: payload.specialRequests || "None specified",
      createdAt: new Date().toISOString()
    };

    state.reservations.unshift(record);
    logActivity(state, "reservation", `New booking ${record.referenceCode} for ${record.guestName} (${record.roomName})`, actor);
    saveState(state);
    return record;
  }

  function updateReservation(id, updates, actor = "Admin Console") {
    const state = loadState();
    const idx = state.reservations.findIndex(r => r.id === id);
    if (idx === -1) return null;
    const prev = state.reservations[idx];
    const next = { ...prev, ...updates };
    state.reservations[idx] = next;
    if (updates.status && updates.status !== prev.status) {
      logActivity(state, "reservation", `${prev.referenceCode} status changed to ${updates.status}`, actor);
    } else {
      logActivity(state, "reservation", `Updated reservation ${prev.referenceCode}`, actor);
    }
    saveState(state);
    return next;
  }

  function deleteReservation(id, actor = "Admin Console") {
    const state = loadState();
    const target = state.reservations.find(r => r.id === id);
    state.reservations = state.reservations.filter(r => r.id !== id);
    if (target) {
      logActivity(state, "reservation", `Removed reservation ${target.referenceCode}`, actor);
    }
    saveState(state);
  }

  function addDiningReservation(payload, actor = "Dining Page") {
    const state = loadState();
    const record = {
      id: "din-" + Date.now(),
      guestName: payload.guestName || "Guest",
      venue: payload.venue || "The Grand Pavilion",
      date: payload.date || offsetDate(1),
      time: payload.time || "7:30 PM",
      guests: parseInt(payload.guests, 10) || 2,
      notes: payload.notes || "",
      status: payload.status || "Confirmed",
      createdAt: new Date().toISOString()
    };
    state.diningReservations.unshift(record);
    logActivity(state, "dining", `Table reservation at ${record.venue} for ${record.guestName}`, actor);
    saveState(state);
    return record;
  }

  function updateDiningReservation(id, updates) {
    const state = loadState();
    const idx = state.diningReservations.findIndex(d => d.id === id);
    if (idx === -1) return null;
    state.diningReservations[idx] = { ...state.diningReservations[idx], ...updates };
    logActivity(state, "dining", `Dining booking for ${state.diningReservations[idx].guestName} marked ${state.diningReservations[idx].status}`);
    saveState(state);
    return state.diningReservations[idx];
  }

  function deleteDiningReservation(id) {
    const state = loadState();
    state.diningReservations = state.diningReservations.filter(d => d.id !== id);
    saveState(state);
  }

  function addExperienceInquiry(payload, actor = "Experiences Page") {
    const state = loadState();
    const record = {
      id: "exp-" + Date.now(),
      guestName: payload.guestName || "Guest",
      email: payload.email || "",
      experience: payload.experience || "Curated Experience",
      date: payload.date || offsetDate(1),
      guests: parseInt(payload.guests, 10) || 2,
      notes: payload.notes || "",
      status: payload.status || "Pending",
      createdAt: new Date().toISOString()
    };
    state.experienceInquiries.unshift(record);
    logActivity(state, "experience", `Experience inquiry: ${record.experience} by ${record.guestName}`, actor);
    saveState(state);
    return record;
  }

  function updateExperienceInquiry(id, updates) {
    const state = loadState();
    const idx = state.experienceInquiries.findIndex(x => x.id === id);
    if (idx === -1) return null;
    state.experienceInquiries[idx] = { ...state.experienceInquiries[idx], ...updates };
    logActivity(state, "experience", `Experience inquiry for ${state.experienceInquiries[idx].guestName} marked ${state.experienceInquiries[idx].status}`);
    saveState(state);
    return state.experienceInquiries[idx];
  }

  function deleteExperienceInquiry(id) {
    const state = loadState();
    state.experienceInquiries = state.experienceInquiries.filter(x => x.id !== id);
    saveState(state);
  }

  function addContactMessage(payload, actor = "Contact Page") {
    const state = loadState();
    const record = {
      id: "msg-" + Date.now(),
      name: payload.name || "Guest",
      email: payload.email || "",
      phone: payload.phone || "",
      subject: payload.subject || "General Concierge Inquiry",
      message: payload.message || "",
      status: "Unread",
      conciergeNote: "",
      createdAt: new Date().toISOString()
    };
    state.contactMessages.unshift(record);
    logActivity(state, "inbox", `New inquiry "${record.subject}" from ${record.name}`, actor);
    saveState(state);
    return record;
  }

  function updateContactMessage(id, updates) {
    const state = loadState();
    const idx = state.contactMessages.findIndex(m => m.id === id);
    if (idx === -1) return null;
    state.contactMessages[idx] = { ...state.contactMessages[idx], ...updates };
    logActivity(state, "inbox", `Updated inquiry from ${state.contactMessages[idx].name} (${state.contactMessages[idx].status})`);
    saveState(state);
    return state.contactMessages[idx];
  }

  function deleteContactMessage(id) {
    const state = loadState();
    state.contactMessages = state.contactMessages.filter(m => m.id !== id);
    saveState(state);
  }

  function addSubscriber(email, actor = "Newsletter") {
    const clean = (email || "").trim().toLowerCase();
    if (!clean) return null;
    const state = loadState();
    const existing = state.subscribers.find(s => s.email.toLowerCase() === clean);
    if (existing) return existing;
    const record = {
      id: "sub-" + Date.now(),
      email: clean,
      subscribedAt: new Date().toISOString()
    };
    state.subscribers.unshift(record);
    logActivity(state, "inbox", `New Gazette subscriber: ${clean}`, actor);
    saveState(state);
    return record;
  }

  function deleteSubscriber(id) {
    const state = loadState();
    state.subscribers = state.subscribers.filter(s => s.id !== id);
    saveState(state);
  }

  function updateRoomOverride(roomId, updates) {
    const state = loadState();
    if (!state.roomOverrides) state.roomOverrides = {};
    const prev = state.roomOverrides[roomId] || {};
    state.roomOverrides[roomId] = { ...prev, ...updates };
    logActivity(state, "room", `Updated suite settings for "${roomId}"`);
    saveState(state);
    return state.roomOverrides[roomId];
  }

  function resetRoomOverrides() {
    const state = loadState();
    state.roomOverrides = {};
    Object.keys(DEFAULT_ROOM_INVENTORY).forEach(id => {
      state.roomOverrides[id] = {
        units: DEFAULT_ROOM_INVENTORY[id].units,
        status: DEFAULT_ROOM_INVENTORY[id].status
      };
    });
    logActivity(state, "room", "Restored default suite catalog pricing and availability");
    saveState(state);
  }

  function resetDemoData() {
    const seed = createSeedState();
    saveState(seed);
    return seed;
  }

  window.TRHStore = {
    STORAGE_KEY,
    DEFAULT_ROOM_INVENTORY,
    formatNaira,
    calculateStayPricing,
    getState: loadState,
    saveState,
    getMergedRooms,
    addReservation,
    updateReservation,
    deleteReservation,
    addDiningReservation,
    updateDiningReservation,
    deleteDiningReservation,
    addExperienceInquiry,
    updateExperienceInquiry,
    deleteExperienceInquiry,
    addContactMessage,
    updateContactMessage,
    deleteContactMessage,
    addSubscriber,
    deleteSubscriber,
    updateRoomOverride,
    resetRoomOverrides,
    resetDemoData
  };
})();
