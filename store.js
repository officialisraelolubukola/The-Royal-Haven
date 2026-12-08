/**
 * THE ROYAL HAVEN — CENTRAL CLIENT-SIDE STORE (TRHStore)
 * Manages suites/houses, reservations, dining, experiences, inbox,
 * Gazette subscribers, admin accounts/profiles, and audit activity in localStorage.
 */
(function (window) {
  "use strict";

  const STORAGE_KEY = "trh_hotel_store_v2";
  const SESSION_KEY = "trh_admin_session";
  const REMEMBER_SESSION_KEY = "trh_admin_persistent_session";

  const DEFAULT_ROOM_IMAGE =
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80";

  const CATEGORY_LABELS = {
    deluxe: "Deluxe Collection",
    suite: "Executive Suites",
    penthouse: "Signature Royal Collection",
    residence: "Family & Residences",
    villa: "Private Villas & Houses"
  };

  function makeId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `suite-${Date.now().toString(36)}`;
  }

  function formatNaira(amount) {
    const num = Number(amount) || 0;
    return "₦" + num.toLocaleString("en-NG");
  }

  function calculateStayPricing(nightlyRate, nights, addons = []) {
    const validNights = Math.max(1, parseInt(nights, 10) || 1);
    const rate = Math.max(0, Number(nightlyRate) || 0);
    const roomSubtotal = rate * validNights;
    const vat = Math.round(roomSubtotal * 0.075);
    const serviceCharge = Math.round(roomSubtotal * 0.05);
    const addonsTotal = Array.isArray(addons)
      ? addons.reduce((sum, a) => sum + (Number(a.cost) || 0), 0)
      : 0;
    const grandTotal = roomSubtotal + vat + serviceCharge + addonsTotal;

    return {
      nights: validNights,
      roomSubtotal,
      vat,
      serviceCharge,
      addonsTotal,
      grandTotal,
      grandTotalFormatted: formatNaira(grandTotal)
    };
  }

  function getDefaultAdminUsers() {
    const now = new Date().toISOString();
    return [
      {
        id: "adm_exec_1",
        name: "Sir Edward Sterling",
        email: "admin@theroyalhaven.com",
        passcode: "RoyalHaven2026!",
        role: "executive",
        title: "General Manager",
        phone: "+234 800 100 2026",
        location: "Victoria Island, Lagos",
        bio: "Executive oversight across suites, residences, revenue governance, and VIP protocol.",
        status: "Active",
        isPrimary: true,
        createdAt: now,
        updatedAt: now,
        createdBy: "System"
      },
      {
        id: "adm_concierge_2",
        name: "Amina Bello-Cole",
        email: "concierge.lead@theroyalhaven.com",
        passcode: "ClefsDor2026!",
        role: "concierge",
        title: "Head Concierge (Clefs d'Or)",
        phone: "+234 800 100 2027",
        location: "Victoria Island, Lagos",
        bio: "Leads Clefs d'Or concierge desk, yacht charters, and private dining requests.",
        status: "Active",
        isPrimary: false,
        createdAt: now,
        updatedAt: now,
        createdBy: "System"
      },
      {
        id: "adm_res_3",
        name: "Tunde Adeyemi",
        email: "reservations@theroyalhaven.com",
        passcode: "SuitesAdmin2026!",
        role: "reservations",
        title: "Director of Reservations",
        phone: "+234 800 100 2028",
        location: "Victoria Island, Lagos",
        bio: "Manages suite inventory, dynamic nightly rates, and VIP arrival ledgers.",
        status: "Active",
        isPrimary: false,
        createdAt: now,
        updatedAt: now,
        createdBy: "System"
      }
    ];
  }

  function createInitialState() {
    const now = Date.now();
    const day = 86400000;
    const isoDate = (offsetDays) => new Date(now + offsetDays * day).toISOString().split("T")[0];

    return {
      reservations: [
        {
          id: "res_seed_1",
          referenceCode: "TRH-2026-8841A",
          guestName: "Chief Folorunsho Okonkwo",
          guestEmail: "f.okonkwo@lagosholdings.ng",
          guestPhone: "+234 803 555 0192",
          roomId: "presidential-suite",
          roomName: "Presidential Suite",
          roomCategory: "Signature Royal Collection",
          checkin: isoDate(-1),
          checkout: isoDate(3),
          nights: 4,
          adults: 2,
          children: 0,
          nightlyRate: 2200000,
          addons: [{ name: "Chauffeured Airport Limousine (One-Way)", cost: 85000 }],
          grandTotalValue: 9985000,
          grandTotal: formatNaira(9985000),
          status: "Checked-In",
          specialRequests: "Rolls-Royce airport pickup confirmed; vintage Dom Pérignon chilled on arrival.",
          createdAt: new Date(now - 2 * day).toISOString()
        },
        {
          id: "res_seed_2",
          referenceCode: "TRH-2026-4910C",
          guestName: "Lady Beatrice Vance",
          guestEmail: "beatrice.vance@mayfaircapital.co.uk",
          guestPhone: "+44 7700 900112",
          roomId: "royal-penthouse",
          roomName: "Royal Penthouse",
          roomCategory: "Signature Royal Collection",
          checkin: isoDate(2),
          checkout: isoDate(6),
          nights: 4,
          adults: 4,
          children: 0,
          nightlyRate: 3500000,
          addons: [{ name: "Vintage Champagne & Caviar Welcome", cost: 120000 }],
          grandTotalValue: 15870000,
          grandTotal: formatNaira(15870000),
          status: "Confirmed",
          specialRequests: "Private sommelier tasting requested on evening of arrival.",
          createdAt: new Date(now - day).toISOString()
        },
        {
          id: "res_seed_3",
          referenceCode: "TRH-2026-2219K",
          guestName: "Dr. Ibrahim Danjuma",
          guestEmail: "i.danjuma@abujamed.org",
          guestPhone: "+234 809 221 7741",
          roomId: "executive-suite",
          roomName: "Executive Suite",
          roomCategory: "Executive Suites",
          checkin: isoDate(4),
          checkout: isoDate(7),
          nights: 3,
          adults: 1,
          children: 0,
          nightlyRate: 750000,
          addons: [],
          grandTotalValue: 2531250,
          grandTotal: formatNaira(2531250),
          status: "Pending",
          specialRequests: "Quiet upper-floor suite away from elevator.",
          createdAt: new Date(now - 6 * 3600000).toISOString()
        },
        {
          id: "res_seed_4",
          referenceCode: "TRH-2026-1074M",
          guestName: "The Martins-Cole Family",
          guestEmail: "amara.martins@gmail.com",
          guestPhone: "+234 802 441 8890",
          roomId: "family-residence",
          roomName: "Family Residence",
          roomCategory: "Family & Residences",
          checkin: isoDate(-4),
          checkout: isoDate(-1),
          nights: 3,
          adults: 2,
          children: 3,
          nightlyRate: 1250000,
          addons: [{ name: "Daily Artisanal Gourmet Breakfast", cost: 135000 }],
          grandTotalValue: 4353750,
          grandTotal: formatNaira(4353750),
          status: "Checked-Out",
          specialRequests: "Children's welcome pack and connecting nursery setup.",
          createdAt: new Date(now - 5 * day).toISOString()
        }
      ],
      diningReservations: [
        {
          id: "din_seed_1",
          guestName: "Chief Folorunsho Okonkwo",
          venue: "The Grand Pavilion",
          date: isoDate(1),
          time: "8:00 PM",
          guests: 4,
          notes: "Corner waterfront table; seafood allergy for 1 guest.",
          status: "Confirmed",
          createdAt: new Date(now - 5 * 3600000).toISOString()
        },
        {
          id: "din_seed_2",
          guestName: "Chioma Nwosu",
          venue: "Celestia Sky Lounge & Bar",
          date: isoDate(2),
          time: "9:30 PM",
          guests: 2,
          notes: "Anniversary toast on rooftop terrace.",
          status: "Pending",
          createdAt: new Date(now - 2 * 3600000).toISOString()
        }
      ],
      experienceInquiries: [
        {
          id: "exp_seed_1",
          guestName: "Lady Beatrice Vance",
          email: "beatrice.vance@mayfaircapital.co.uk",
          experience: "Private Sunseeker Yacht Coastal Charters",
          date: isoDate(3),
          guests: 4,
          notes: "Sunset Atlantic cruise with chilled champagne & canapés.",
          status: "Pending",
          createdAt: new Date(now - 4 * 3600000).toISOString()
        }
      ],
      contactMessages: [
        {
          id: "msg_seed_1",
          name: "Ambassador K.Mensah",
          email: "kmensah@diplomaticmission.org",
          phone: "+233 24 555 0144",
          subject: "Diplomatic Delegation — 4 Executive Suites",
          message: "Kindly confirm availability for four adjoining Executive Suites and private boardroom telepresence next month.",
          status: "Unread",
          conciergeNote: "",
          createdAt: new Date(now - 3 * 3600000).toISOString()
        }
      ],
      subscribers: [
        {
          id: "sub_seed_1",
          email: "vip.patron@theroyalhaven.com",
          subscribedAt: new Date(now - 3 * day).toISOString()
        }
      ],
      roomOverrides: {},
      customRooms: [],
      deletedRoomIds: [],
      adminUsers: getDefaultAdminUsers(),
      consolePin: "2026",
      mailConfig: {
        webhookUrl: "",
        senderName: "The Royal Haven Concierge",
        replyTo: "reservations@theroyalhaven.com"
      },
      receiptLog: [],
      activityLog: [
        {
          id: "act_seed_1",
          title: "Executive Console initialized with live hotel ledger",
          actor: "System",
          timestamp: new Date(now - 3600000).toISOString()
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createInitialState();
        saveState(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const defaults = createInitialState();
      const merged = {
        ...defaults,
        ...parsed,
        roomOverrides: parsed.roomOverrides || {},
        customRooms: Array.isArray(parsed.customRooms) ? parsed.customRooms : [],
        deletedRoomIds: Array.isArray(parsed.deletedRoomIds) ? parsed.deletedRoomIds : [],
        adminUsers: Array.isArray(parsed.adminUsers) && parsed.adminUsers.length > 0
          ? parsed.adminUsers
          : defaults.adminUsers,
        consolePin: parsed.consolePin || "2026",
        mailConfig: { ...defaults.mailConfig, ...(parsed.mailConfig || {}) },
        receiptLog: Array.isArray(parsed.receiptLog) ? parsed.receiptLog : [],
        activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : defaults.activityLog
      };
      return merged;
    } catch {
      const fresh = createInitialState();
      saveState(fresh);
      return fresh;
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("TRHStore: unable to persist to localStorage", err);
    }
  }

  function logActivity(state, title, actor = "Admin Console") {
    state.activityLog = [
      {
        id: makeId("act"),
        title,
        actor,
        timestamp: new Date().toISOString()
      },
      ...(state.activityLog || [])
    ].slice(0, 40);
  }

  function normalizeRoom(room, override = {}) {
    const merged = { ...room, ...override };
    const price = Math.max(1000, Number(merged.price) || 420000);
    const capacity = Math.max(1, parseInt(merged.capacity, 10) || 2);
    const units = Math.max(1, parseInt(merged.units, 10) || 12);
    const category = merged.category || "suite";
    const categoryLabel =
      merged.categoryLabel || CATEGORY_LABELS[category] || "Signature Collection";
    const images = Array.isArray(merged.images) && merged.images.length > 0
      ? merged.images.filter(Boolean)
      : [DEFAULT_ROOM_IMAGE];

    return {
      ...merged,
      price,
      priceFormatted: formatNaira(price),
      capacity,
      capacityLabel: merged.capacityLabel || `${capacity} Guest${capacity > 1 ? "s" : ""}`,
      units,
      status: merged.status || "Available",
      featured: Boolean(merged.featured),
      category,
      categoryLabel,
      bed: merged.bed || "1 King Bed",
      size: merged.size || "65 m² / 700 sq ft",
      view: merged.view || "Waterfront & Botanical Gardens",
      floor: merged.floor || "Floors 2 – 10",
      shortDesc: merged.shortDesc || "Bespoke luxury accommodation at The Royal Haven.",
      longDesc: merged.longDesc || merged.shortDesc || "Bespoke luxury accommodation at The Royal Haven.",
      images,
      amenities: Array.isArray(merged.amenities) && merged.amenities.length > 0
        ? merged.amenities
        : [
            "600-Thread-Count Egyptian Cotton Bedding",
            "24-Hour Personal Butler & Clefs d'Or Concierge",
            "High-Speed Wi-Fi 6 & Smart Climate Control",
            "Bespoke Marble Bath & Artisanal Amenities"
          ],
      specifications: {
        checkIn: merged.specifications?.checkIn || "3:00 PM",
        checkOut: merged.specifications?.checkOut || "12:00 PM",
        smoking: merged.specifications?.smoking || "Non-Smoking",
        extraBed: merged.specifications?.extraBed || "Available upon request",
        voltage: merged.specifications?.voltage || "220V / 240V Multi-plug & USB-C ports"
      }
    };
  }

  function getMergedRooms(baseRooms = []) {
    const state = loadState();
    const deleted = new Set(state.deletedRoomIds || []);
    const overrides = state.roomOverrides || {};

    const defaultList = (Array.isArray(baseRooms) ? baseRooms : [])
      .filter((r) => !deleted.has(r.id))
      .map((r) => normalizeRoom({ units: 12, status: "Available", ...r }, overrides[r.id] || {}));

    const customList = (state.customRooms || [])
      .filter((r) => !deleted.has(r.id))
      .map((r) => normalizeRoom({ isCustom: true, units: 4, status: "Available", ...r }, overrides[r.id] || {}));

    return [...defaultList, ...customList];
  }

  function getRoomById(id, baseRooms = []) {
    const rooms = getMergedRooms(baseRooms.length ? baseRooms : (window.ROOMS_DATA || []));
    if (!id) return rooms[0] || null;
    const found = rooms.find((r) => r.id.toLowerCase() === String(id).toLowerCase().trim());
    return found || rooms[0] || null;
  }

  const TRHStore = {
    CATEGORY_LABELS,
    DEFAULT_ROOM_IMAGE,
    formatNaira,
    calculateStayPricing,

    getState() {
      return loadState();
    },

    getMergedRooms,
    getRoomById,

    addRoom(roomData, actor = "Admin Console") {
      const state = loadState();
      const existingIds = new Set([
        ...(window.ROOMS_DATA || []).map((r) => r.id),
        ...(state.customRooms || []).map((r) => r.id)
      ]);

      let id = slugify(roomData.id || roomData.name);
      if (existingIds.has(id)) {
        id = `${id}-${Date.now().toString(36).slice(-4)}`;
      }

      const category = roomData.category || "villa";
      const price = Math.max(1000, Number(roomData.price) || 500000);
      const capacity = Math.max(1, parseInt(roomData.capacity, 10) || 2);
      const units = Math.max(1, parseInt(roomData.units, 10) || 1);

      const images = Array.isArray(roomData.images) && roomData.images.length > 0
        ? roomData.images.filter(Boolean)
        : [roomData.imageUrl || DEFAULT_ROOM_IMAGE];

      const amenities = Array.isArray(roomData.amenities)
        ? roomData.amenities.filter(Boolean)
        : String(roomData.amenitiesText || "")
            .split(/[\n,]/)
            .map((s) => s.trim())
            .filter(Boolean);

      const newRoom = normalizeRoom({
        id,
        isCustom: true,
        name: String(roomData.name || "New Royal Residence").trim(),
        category,
        categoryLabel: roomData.categoryLabel || CATEGORY_LABELS[category] || "Private Villas & Houses",
        price,
        capacity,
        capacityLabel: `${capacity} Guest${capacity > 1 ? "s" : ""}`,
        units,
        status: roomData.status || "Available",
        featured: Boolean(roomData.featured),
        bed: roomData.bed || "2 King Beds",
        size: roomData.size || "180 m² / 1,935 sq ft",
        view: roomData.view || "Waterfront & Private Courtyard",
        floor: roomData.floor || "Private Wing",
        shortDesc: roomData.shortDesc || "Newly curated luxury residence at The Royal Haven.",
        longDesc: roomData.longDesc || roomData.shortDesc || "Newly curated luxury residence at The Royal Haven.",
        images,
        amenities: amenities.length > 0 ? amenities : undefined,
        rating: 5.0,
        reviewsCount: 1,
        createdAt: new Date().toISOString()
      });

      state.customRooms = [...(state.customRooms || []), newRoom];
      logActivity(state, `Added new property "${newRoom.name}" (${newRoom.priceFormatted}/night)`, actor);
      saveState(state);
      return newRoom;
    },

    updateRoom(roomId, updates, actor = "Admin Console") {
      const state = loadState();
      const customIdx = (state.customRooms || []).findIndex((r) => r.id === roomId);

      const cleanUpdates = { ...updates };
      if (cleanUpdates.price !== undefined) {
        cleanUpdates.price = Math.max(1000, Number(cleanUpdates.price) || 50000);
        cleanUpdates.priceFormatted = formatNaira(cleanUpdates.price);
      }
      if (cleanUpdates.capacity !== undefined) {
        const cap = Math.max(1, parseInt(cleanUpdates.capacity, 10) || 2);
        cleanUpdates.capacity = cap;
        cleanUpdates.capacityLabel = `${cap} Guest${cap > 1 ? "s" : ""}`;
      }
      if (cleanUpdates.category !== undefined && !cleanUpdates.categoryLabel) {
        cleanUpdates.categoryLabel = CATEGORY_LABELS[cleanUpdates.category] || "Signature Collection";
      }
      if (cleanUpdates.imageUrl !== undefined) {
        const url = String(cleanUpdates.imageUrl || "").trim();
        if (url) {
          const existing = getRoomById(roomId);
          const rest = (existing?.images || []).slice(1);
          cleanUpdates.images = [url, ...rest];
        }
        delete cleanUpdates.imageUrl;
      }

      if (customIdx !== -1) {
        state.customRooms[customIdx] = normalizeRoom(state.customRooms[customIdx], cleanUpdates);
        if (state.roomOverrides && state.roomOverrides[roomId]) {
          delete state.roomOverrides[roomId];
        }
      } else {
        state.roomOverrides[roomId] = {
          ...(state.roomOverrides[roomId] || {}),
          ...cleanUpdates
        };
      }

      const targetName = cleanUpdates.name || getRoomById(roomId)?.name || roomId;
      logActivity(state, `Updated suite/house "${targetName}"`, actor);
      saveState(state);
      return getRoomById(roomId);
    },

    updateRoomOverride(roomId, updates, actor = "Admin Console") {
      return this.updateRoom(roomId, updates, actor);
    },

    deleteRoom(roomId, actor = "Admin Console") {
      const state = loadState();
      const target = getRoomById(roomId);
      const customIdx = (state.customRooms || []).findIndex((r) => r.id === roomId);
      if (customIdx !== -1) {
        state.customRooms.splice(customIdx, 1);
      } else {
        state.deletedRoomIds = Array.from(new Set([...(state.deletedRoomIds || []), roomId]));
      }
      if (state.roomOverrides && state.roomOverrides[roomId]) {
        delete state.roomOverrides[roomId];
      }
      logActivity(state, `Removed property "${target?.name || roomId}" from catalogue`, actor);
      saveState(state);
    },

    resetRoomOverrides(actor = "Admin Console") {
      const state = loadState();
      state.roomOverrides = {};
      state.customRooms = [];
      state.deletedRoomIds = [];
      logActivity(state, "Restored default room & residence catalog", actor);
      saveState(state);
    },

    // Reservations
    addReservation(data, actor = "Guest Website") {
      const state = loadState();
      const suffix = Math.random().toString(36).substring(2, 7).toUpperCase();
      const grandTotalValue = Number(data.grandTotalValue) || 0;
      const entry = {
        id: makeId("res"),
        referenceCode: data.referenceCode || `TRH-2026-${suffix}`,
        guestName: data.guestName || "VIP Guest",
        guestEmail: data.guestEmail || "",
        guestPhone: data.guestPhone || "",
        roomId: data.roomId || "deluxe-king",
        roomName: data.roomName || "Deluxe King Room",
        roomCategory: data.roomCategory || "Deluxe Collection",
        checkin: data.checkin || "",
        checkout: data.checkout || "",
        nights: Math.max(1, parseInt(data.nights, 10) || 1),
        adults: parseInt(data.adults, 10) || 2,
        children: parseInt(data.children, 10) || 0,
        nightlyRate: Number(data.nightlyRate) || 0,
        addons: Array.isArray(data.addons) ? data.addons : [],
        grandTotalValue,
        grandTotal: data.grandTotal || formatNaira(grandTotalValue),
        status: data.status || "Confirmed",
        specialRequests: data.specialRequests || "None specified",
        createdAt: new Date().toISOString()
      };
      state.reservations = [entry, ...(state.reservations || [])];
      logActivity(state, `Reservation ${entry.referenceCode} created for ${entry.guestName}`, actor);
      saveState(state);
      return entry;
    },

    updateReservation(id, updates, actor = "Admin Console") {
      const state = loadState();
      const idx = (state.reservations || []).findIndex((r) => r.id === id);
      if (idx === -1) return null;
      state.reservations[idx] = { ...state.reservations[idx], ...updates };
      logActivity(
        state,
        `Updated reservation ${state.reservations[idx].referenceCode} (${state.reservations[idx].status})`,
        actor
      );
      saveState(state);
      return state.reservations[idx];
    },

    deleteReservation(id, actor = "Admin Console") {
      const state = loadState();
      const target = (state.reservations || []).find((r) => r.id === id);
      state.reservations = (state.reservations || []).filter((r) => r.id !== id);
      if (target) {
        logActivity(state, `Deleted reservation ${target.referenceCode}`, actor);
      }
      saveState(state);
    },

    // Dining
    addDiningReservation(data, actor = "Guest Website") {
      const state = loadState();
      const entry = {
        id: makeId("din"),
        guestName: data.guestName || "Guest",
        venue: data.venue || "The Grand Pavilion",
        date: data.date || "",
        time: data.time || "7:30 PM",
        guests: parseInt(data.guests, 10) || 2,
        notes: data.notes || "",
        status: data.status || "Pending",
        createdAt: new Date().toISOString()
      };
      state.diningReservations = [entry, ...(state.diningReservations || [])];
      logActivity(state, `Dining reservation at ${entry.venue} for ${entry.guestName}`, actor);
      saveState(state);
      return entry;
    },

    updateDiningReservation(id, updates, actor = "Admin Console") {
      const state = loadState();
      const idx = (state.diningReservations || []).findIndex((d) => d.id === id);
      if (idx === -1) return null;
      state.diningReservations[idx] = { ...state.diningReservations[idx], ...updates };
      logActivity(state, `Updated dining reservation for ${state.diningReservations[idx].guestName}`, actor);
      saveState(state);
      return state.diningReservations[idx];
    },

    deleteDiningReservation(id, actor = "Admin Console") {
      const state = loadState();
      state.diningReservations = (state.diningReservations || []).filter((d) => d.id !== id);
      logActivity(state, "Removed dining reservation", actor);
      saveState(state);
    },

    // Experiences
    addExperienceInquiry(data, actor = "Guest Website") {
      const state = loadState();
      const entry = {
        id: makeId("exp"),
        guestName: data.guestName || "Guest",
        email: data.email || "",
        experience: data.experience || "Curated Experience",
        date: data.date || "",
        guests: parseInt(data.guests, 10) || 2,
        notes: data.notes || "",
        status: data.status || "Pending",
        createdAt: new Date().toISOString()
      };
      state.experienceInquiries = [entry, ...(state.experienceInquiries || [])];
      logActivity(state, `Experience inquiry: ${entry.experience} (${entry.guestName})`, actor);
      saveState(state);
      return entry;
    },

    updateExperienceInquiry(id, updates, actor = "Admin Console") {
      const state = loadState();
      const idx = (state.experienceInquiries || []).findIndex((x) => x.id === id);
      if (idx === -1) return null;
      state.experienceInquiries[idx] = { ...state.experienceInquiries[idx], ...updates };
      logActivity(state, `Updated experience inquiry for ${state.experienceInquiries[idx].guestName}`, actor);
      saveState(state);
      return state.experienceInquiries[idx];
    },

    deleteExperienceInquiry(id, actor = "Admin Console") {
      const state = loadState();
      state.experienceInquiries = (state.experienceInquiries || []).filter((x) => x.id !== id);
      logActivity(state, "Removed experience inquiry", actor);
      saveState(state);
    },

    // Contact Messages
    addContactMessage(data, actor = "Guest Website") {
      const state = loadState();
      const entry = {
        id: makeId("msg"),
        name: data.name || "Guest",
        email: data.email || "",
        phone: data.phone || "",
        subject: data.subject || "General Inquiry",
        message: data.message || "",
        status: "Unread",
        conciergeNote: "",
        createdAt: new Date().toISOString()
      };
      state.contactMessages = [entry, ...(state.contactMessages || [])];
      logActivity(state, `New concierge message from ${entry.name}`, actor);
      saveState(state);
      return entry;
    },

    updateContactMessage(id, updates, actor = "Admin Console") {
      const state = loadState();
      const idx = (state.contactMessages || []).findIndex((m) => m.id === id);
      if (idx === -1) return null;
      state.contactMessages[idx] = { ...state.contactMessages[idx], ...updates };
      logActivity(state, `Updated inquiry from ${state.contactMessages[idx].name}`, actor);
      saveState(state);
      return state.contactMessages[idx];
    },

    deleteContactMessage(id, actor = "Admin Console") {
      const state = loadState();
      state.contactMessages = (state.contactMessages || []).filter((m) => m.id !== id);
      logActivity(state, "Deleted concierge message", actor);
      saveState(state);
    },

    // Subscribers
    addSubscriber(email, actor = "Website") {
      const state = loadState();
      const clean = String(email || "").trim().toLowerCase();
      if (!clean) return null;
      const existing = (state.subscribers || []).find((s) => s.email.toLowerCase() === clean);
      if (existing) return existing;
      const entry = {
        id: makeId("sub"),
        email: clean,
        subscribedAt: new Date().toISOString()
      };
      state.subscribers = [entry, ...(state.subscribers || [])];
      logActivity(state, `Gazette subscription added: ${clean}`, actor);
      saveState(state);
      return entry;
    },

    deleteSubscriber(id, actor = "Admin Console") {
      const state = loadState();
      state.subscribers = (state.subscribers || []).filter((s) => s.id !== id);
      logActivity(state, "Removed Gazette subscriber", actor);
      saveState(state);
    },

    // Admin Users & Profile Management
    getAdminUsers() {
      return loadState().adminUsers || [];
    },

    getAdminById(id) {
      return this.getAdminUsers().find((u) => u.id === id) || null;
    },

    getAdminByEmail(email) {
      const clean = String(email || "").trim().toLowerCase();
      return this.getAdminUsers().find((u) => u.email.toLowerCase() === clean) || null;
    },

    authenticateAdmin(email, passcode) {
      const cleanEmail = String(email || "").trim().toLowerCase();
      const users = this.getAdminUsers();
      const user = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!user) return { ok: false, reason: "invalid" };
      if (user.passcode !== passcode) return { ok: false, reason: "invalid" };
      if (user.status === "Suspended") {
        return { ok: false, reason: "suspended" };
      }
      return { ok: true, user };
    },

    createAdminUser(data, actor = "Admin Console") {
      const state = loadState();
      const email = String(data.email || "").trim().toLowerCase();
      const name = String(data.name || "").trim();
      const passcode = String(data.passcode || "");

      if (!name) return { ok: false, error: "Full name is required." };
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, error: "Please enter a valid email / Gmail address." };
      }
      if (passcode.length < 6) {
        return { ok: false, error: "Passcode must be at least 6 characters." };
      }
      if ((state.adminUsers || []).some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: `An admin account with ${email} already exists.` };
      }

      const now = new Date().toISOString();
      const newUser = {
        id: makeId("adm"),
        name,
        email,
        passcode,
        role: data.role || "executive",
        title: String(data.title || "Property Administrator").trim(),
        phone: String(data.phone || "").trim(),
        location: String(data.location || "Victoria Island, Lagos").trim(),
        bio: String(data.bio || "Authorized Royal Haven Admin Console operator.").trim(),
        status: "Active",
        isPrimary: false,
        createdAt: now,
        updatedAt: now,
        createdBy: actor
      };

      state.adminUsers = [...(state.adminUsers || []), newUser];
      logActivity(state, `Created admin profile for ${newUser.name} (${newUser.email})`, actor);
      saveState(state);
      return { ok: true, user: newUser };
    },

    updateAdminUser(id, updates, actor = "Admin Console") {
      const state = loadState();
      const idx = (state.adminUsers || []).findIndex((u) => u.id === id);
      if (idx === -1) return { ok: false, error: "Admin account not found." };

      const current = state.adminUsers[idx];
      const nextEmail = updates.email !== undefined
        ? String(updates.email).trim().toLowerCase()
        : current.email;

      if (!nextEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
        return { ok: false, error: "Please provide a valid email / Gmail address." };
      }

      const duplicate = state.adminUsers.some(
        (u) => u.id !== id && u.email.toLowerCase() === nextEmail
      );
      if (duplicate) {
        return { ok: false, error: `Another admin account already uses ${nextEmail}.` };
      }

      if (updates.passcode !== undefined && updates.passcode !== "") {
        if (String(updates.passcode).length < 6) {
          return { ok: false, error: "Passcode must be at least 6 characters." };
        }
      }

      if (updates.status === "Suspended") {
        const activeCount = state.adminUsers.filter((u) => u.status !== "Suspended").length;
        if (current.status !== "Suspended" && activeCount <= 1) {
          return { ok: false, error: "Cannot suspend the last active admin account." };
        }
      }

      const updatedUser = {
        ...current,
        name: updates.name !== undefined ? String(updates.name).trim() || current.name : current.name,
        email: nextEmail,
        passcode: updates.passcode ? String(updates.passcode) : current.passcode,
        role: updates.role !== undefined ? updates.role : current.role,
        title: updates.title !== undefined ? String(updates.title).trim() || current.title : current.title,
        phone: updates.phone !== undefined ? String(updates.phone).trim() : current.phone,
        location: updates.location !== undefined ? String(updates.location).trim() : current.location,
        bio: updates.bio !== undefined ? String(updates.bio).trim() : current.bio,
        status: updates.status !== undefined ? updates.status : current.status,
        updatedAt: new Date().toISOString()
      };

      state.adminUsers[idx] = updatedUser;
      logActivity(state, `Updated admin profile for ${updatedUser.name}`, actor);
      saveState(state);

      // Keep active session in sync if this is the logged-in user
      const session = this.getSession();
      if (session && session.id === updatedUser.id) {
        this.setSession(updatedUser, Boolean(window.localStorage.getItem(REMEMBER_SESSION_KEY)));
      }

      return { ok: true, user: updatedUser };
    },

    deleteAdminUser(id, actor = "Admin Console") {
      const state = loadState();
      const target = (state.adminUsers || []).find((u) => u.id === id);
      if (!target) return { ok: false, error: "Admin account not found." };
      const activeOthers = (state.adminUsers || []).filter((u) => u.id !== id && u.status !== "Suspended");
      if (activeOthers.length === 0) {
        return { ok: false, error: "Cannot remove the last active admin account." };
      }
      state.adminUsers = state.adminUsers.filter((u) => u.id !== id);
      logActivity(state, `Removed admin account ${target.name} (${target.email})`, actor);
      saveState(state);
      return { ok: true };
    },

    getConsolePin() {
      return loadState().consolePin || "2026";
    },

    setConsolePin(pin, actor = "Admin Console") {
      const clean = String(pin || "").trim();
      if (clean.length < 4) return { ok: false, error: "PIN must be at least 4 characters." };
      const state = loadState();
      state.consolePin = clean;
      logActivity(state, "Updated console lock PIN", actor);
      saveState(state);
      return { ok: true, pin: clean };
    },

    // Session Management
    setSession(user, remember = false) {
      const sessionObj = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        title: user.title,
        phone: user.phone || "",
        location: user.location || "Victoria Island, Lagos",
        bio: user.bio || "",
        signedInAt: new Date().toISOString()
      };
      try {
        const serialized = JSON.stringify(sessionObj);
        window.sessionStorage.setItem(SESSION_KEY, serialized);
        if (remember) {
          window.localStorage.setItem(REMEMBER_SESSION_KEY, serialized);
        }
      } catch (err) {
        console.warn("TRHStore: unable to store session", err);
      }
      return sessionObj;
    },

    getSession() {
      try {
        const raw =
          window.sessionStorage.getItem(SESSION_KEY) ||
          window.localStorage.getItem(REMEMBER_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.email) return null;
        // Hydrate from adminUsers so profile edits immediately reflect
        const liveUser = parsed.id
          ? this.getAdminById(parsed.id)
          : this.getAdminByEmail(parsed.email);
        if (liveUser) {
          if (liveUser.status === "Suspended") {
            this.clearSession();
            return null;
          }
          return {
            ...parsed,
            id: liveUser.id,
            name: liveUser.name,
            email: liveUser.email,
            role: liveUser.role,
            title: liveUser.title,
            phone: liveUser.phone || "",
            location: liveUser.location || "Victoria Island, Lagos",
            bio: liveUser.bio || ""
          };
        }
        return parsed;
      } catch {
        return null;
      }
    },

    clearSession() {
      try {
        window.sessionStorage.removeItem(SESSION_KEY);
        window.localStorage.removeItem(REMEMBER_SESSION_KEY);
      } catch {
        // ignore
      }
    },

    getMailConfig() {
      return loadState().mailConfig || {
        webhookUrl: "",
        senderName: "The Royal Haven Concierge",
        replyTo: "reservations@theroyalhaven.com"
      };
    },

    setMailConfig(config, actor = "Admin Console") {
      const state = loadState();
      state.mailConfig = {
        webhookUrl: String(config.webhookUrl || "").trim(),
        senderName: String(config.senderName || "The Royal Haven Concierge").trim(),
        replyTo: String(config.replyTo || "reservations@theroyalhaven.com").trim()
      };
      logActivity(state, "Updated email receipt delivery settings", actor);
      saveState(state);
      return state.mailConfig;
    },

    buildReceiptBreakdown(res) {
      const nights = Math.max(1, parseInt(res.nights, 10) || 1);
      const addons = Array.isArray(res.addons) ? res.addons : [];
      const addonsTotal = addons.reduce((s, a) => s + (Number(a.cost) || 0), 0);
      let roomSubtotal = 0;
      let vat = 0;
      let serviceCharge = 0;
      let grandTotalValue = Number(res.grandTotalValue) || 0;

      if (Number(res.nightlyRate) > 0) {
        const calc = calculateStayPricing(res.nightlyRate, nights, addons);
        roomSubtotal = calc.roomSubtotal;
        vat = calc.vat;
        serviceCharge = calc.serviceCharge;
        if (!grandTotalValue) grandTotalValue = calc.grandTotal;
      } else {
        const base = Math.max(0, grandTotalValue - addonsTotal);
        roomSubtotal = Math.round(base / 1.125);
        vat = Math.round(roomSubtotal * 0.075);
        serviceCharge = Math.max(0, base - roomSubtotal - vat);
      }

      return {
        nights,
        nightlyRate: Number(res.nightlyRate) || Math.round(roomSubtotal / nights),
        roomSubtotal,
        vat,
        serviceCharge,
        addons,
        addonsTotal,
        grandTotalValue,
        grandTotalFormatted: res.grandTotal || formatNaira(grandTotalValue)
      };
    },

    buildReceiptEmailHTML(res) {
      const esc = (v) =>
        String(v ?? "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");

      const b = this.buildReceiptBreakdown(res);
      const issuedDate = new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });

      const addonsRows = b.addons.length > 0
        ? b.addons.map((a) => `
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#595D56;">Enhancement: ${esc(a.name)}</td>
              <td align="right" style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#242622;font-weight:600;white-space:nowrap;">${esc(formatNaira(a.cost))}</td>
            </tr>`).join("")
        : "";

      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Official Receipt ${esc(res.referenceCode)} | The Royal Haven</title>
  <style>
    body { margin: 0; padding: 0; background-color: #F7F4ED; font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #242622; -webkit-text-size-adjust: 100%; }
    table { border-collapse: collapse; }
    .wrapper { width: 100%; background-color: #F7F4ED; padding: 24px 12px; }
    .card { width: 100%; max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #C5A46D; border-radius: 4px; overflow: hidden; }
    .stack-col { width: 50%; vertical-align: top; }
    @media only screen and (max-width: 600px) {
      .wrapper { padding: 12px 6px !important; }
      .pad-mobile { padding: 20px 16px !important; }
      .stack-col { display: block !important; width: 100% !important; padding-bottom: 12px !important; }
      .hero-title { font-size: 22px !important; }
      .ref-pill { font-size: 14px !important; padding: 8px 14px !important; }
    }
  </style>
</head>
<body>
  <table role="presentation" width="100%" class="wrapper" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table role="presentation" width="600" class="card" cellpadding="0" cellspacing="0">
          <!-- Luxury Forest & Gold Header -->
          <tr>
            <td align="center" style="background-color:#173B32;padding:32px 24px;border-bottom:3px solid #C5A46D;">
              <div style="display:inline-block;width:44px;height:44px;line-height:44px;border-radius:10px;border:1px solid #C5A46D;color:#DFC99E;font-family:Georgia,serif;font-size:18px;font-weight:700;letter-spacing:1px;margin-bottom:12px;">RH</div>
              <div style="font-family:Georgia,serif;font-size:24px;letter-spacing:4px;color:#F7F4ED;text-transform:uppercase;">THE ROYAL HAVEN</div>
              <div style="font-size:11px;letter-spacing:3px;color:#C5A46D;text-transform:uppercase;margin-top:4px;">Hotel &amp; Residences &bull; Victoria Island</div>
            </td>
          </tr>

          <!-- Receipt Title & Ref -->
          <tr>
            <td align="center" class="pad-mobile" style="padding:28px 32px 18px 32px;border-bottom:1px solid #E9E2D6;">
              <div style="font-size:11px;letter-spacing:2.5px;text-transform:uppercase;color:#9F7D46;font-weight:700;margin-bottom:6px;">Official Reservation Receipt</div>
              <h1 class="hero-title" style="margin:0 0 12px 0;font-family:Georgia,serif;font-size:26px;font-weight:500;color:#173B32;">Thank You, ${esc(res.guestName)}</h1>
              <div class="ref-pill" style="display:inline-block;padding:9px 18px;background-color:#F7F4ED;border:1px dashed #C5A46D;font-family:monospace;font-size:16px;font-weight:700;letter-spacing:2px;color:#173B32;">${esc(res.referenceCode)}</div>
              <div style="margin-top:10px;font-size:12px;color:#595D56;">Status: <strong style="color:#173B32;">${esc(res.status || "Confirmed")}</strong> &bull; Issued ${esc(issuedDate)}</div>
            </td>
          </tr>

          <!-- Guest & Stay Grid -->
          <tr>
            <td class="pad-mobile" style="padding:22px 32px;background-color:#F7F4ED;border-bottom:1px solid #E9E2D6;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="stack-col" style="padding-right:10px;padding-bottom:12px;">
                    <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.4px;color:#8E928A;font-weight:700;">Accommodation</div>
                    <div style="font-size:14px;font-weight:700;color:#173B32;margin-top:2px;">${esc(res.roomName)}</div>
                    <div style="font-size:12px;color:#595D56;">${esc(res.roomCategory || "Signature Collection")}</div>
                  </td>
                  <td class="stack-col" style="padding-bottom:12px;">
                    <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.4px;color:#8E928A;font-weight:700;">Lead Guest Contact</div>
                    <div style="font-size:14px;font-weight:700;color:#173B32;margin-top:2px;">${esc(res.guestEmail)}</div>
                    <div style="font-size:12px;color:#595D56;">${esc(res.guestPhone || "—")}</div>
                  </td>
                </tr>
                <tr>
                  <td class="stack-col" style="padding-right:10px;">
                    <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.4px;color:#8E928A;font-weight:700;">Check-In &amp; Check-Out</div>
                    <div style="font-size:14px;font-weight:700;color:#173B32;margin-top:2px;">${esc(res.checkin)} &rarr; ${esc(res.checkout)}</div>
                  </td>
                  <td class="stack-col">
                    <div style="font-size:10px;text-transform:uppercase;letter-spacing:1.4px;color:#8E928A;font-weight:700;">Duration &amp; Occupancy</div>
                    <div style="font-size:14px;font-weight:700;color:#173B32;margin-top:2px;">${b.nights} Night${b.nights > 1 ? "s" : ""} &bull; ${esc(res.adults)} Adult${Number(res.adults) > 1 ? "s" : ""}${Number(res.children) > 0 ? `, ${esc(res.children)} Child` : ""}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Itemized Folio -->
          <tr>
            <td class="pad-mobile" style="padding:24px 32px;">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9F7D46;font-weight:700;margin-bottom:10px;">Itemized Stay Folio</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#595D56;">Suite Rate (${esc(formatNaira(b.nightlyRate))} &times; ${b.nights} night${b.nights > 1 ? "s" : ""})</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#242622;font-weight:600;white-space:nowrap;">${esc(formatNaira(b.roomSubtotal))}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#595D56;">Nigerian Value Added Tax (7.5%)</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#242622;font-weight:600;white-space:nowrap;">${esc(formatNaira(b.vat))}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#595D56;">Luxury Hospitality Fee (5.0%)</td>
                  <td align="right" style="padding:10px 0;border-bottom:1px solid #E9E2D6;font-size:14px;color:#242622;font-weight:600;white-space:nowrap;">${esc(formatNaira(b.serviceCharge))}</td>
                </tr>
                ${addonsRows}
                <tr>
                  <td style="padding:16px 0 4px 0;font-family:Georgia,serif;font-size:18px;font-weight:700;color:#173B32;">Total Folio</td>
                  <td align="right" style="padding:16px 0 4px 0;font-family:Georgia,serif;font-size:22px;font-weight:700;color:#9F7D46;white-space:nowrap;">${esc(b.grandTotalFormatted)}</td>
                </tr>
              </table>

              <div style="margin-top:18px;padding:12px 14px;background-color:#F7F4ED;border-left:3px solid #C5A46D;font-size:13px;color:#595D56;">
                <strong style="color:#173B32;">Concierge Notes:</strong> ${esc(res.specialRequests || "Standard VIP welcome protocol")}
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color:#0E241F;padding:22px 24px;color:#DFC99E;font-size:12px;line-height:1.6;">
              <strong style="color:#FFFFFF;letter-spacing:1px;">THE ROYAL HAVEN HOTEL &amp; RESIDENCES</strong><br>
              14 Royal Palm Way, Victoria Island Waterfront, Lagos, Nigeria<br>
              Concierge: +234 (0) 1 892 4000 &bull; reservations@theroyalhaven.com
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
    },

    buildReceiptPlainText(res) {
      const b = this.buildReceiptBreakdown(res);
      const addonLines = b.addons.length > 0
        ? b.addons.map((a) => `  - ${a.name}: ${formatNaira(a.cost)}`).join("\n")
        : "  - None";

      return [
        "THE ROYAL HAVEN HOTEL & RESIDENCES",
        "Official Reservation Receipt",
        "==========================================",
        `Reference Code: ${res.referenceCode}`,
        `Status:         ${res.status || "Confirmed"}`,
        `Lead Guest:     ${res.guestName}`,
        `Accommodation:  ${res.roomName} (${res.roomCategory || "Signature Collection"})`,
        `Check-In:       ${res.checkin} (from 3:00 PM)`,
        `Check-Out:      ${res.checkout} (until 12:00 PM)`,
        `Occupancy:      ${res.adults} Adult(s), ${res.children || 0} Child(ren) • ${b.nights} Night(s)`,
        "",
        "Itemized Folio:",
        `  - Suite Rate (${formatNaira(b.nightlyRate)} x ${b.nights}): ${formatNaira(b.roomSubtotal)}`,
        `  - VAT (7.5%): ${formatNaira(b.vat)}`,
        `  - Luxury Hospitality Fee (5.0%): ${formatNaira(b.serviceCharge)}`,
        "  - Enhancements:",
        addonLines,
        `TOTAL: ${b.grandTotalFormatted}`,
        "",
        "14 Royal Palm Way, Victoria Island Waterfront, Lagos",
        "Concierge: +234 (0) 1 892 4000 | reservations@theroyalhaven.com"
      ].join("\n");
    },

    buildReceiptMailtoUrl(res, recipientEmail) {
      const to = encodeURIComponent(String(recipientEmail || res.guestEmail || "").trim());
      const subject = encodeURIComponent(`Your Official Receipt — The Royal Haven (${res.referenceCode})`);
      const body = encodeURIComponent(this.buildReceiptPlainText(res));
      return `mailto:${to}?subject=${subject}&body=${body}`;
    },

    async dispatchReceiptEmail(res, recipientEmail, actor = "Admin Console") {
      const cleanEmail = String(recipientEmail || res.guestEmail || "").trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: "Please enter a valid recipient email address." };
      }

      const subject = `Official Reservation Receipt — ${res.referenceCode} | The Royal Haven`;
      const html = this.buildReceiptEmailHTML(res);
      const text = this.buildReceiptPlainText(res);
      const mailtoUrl = this.buildReceiptMailtoUrl(res, cleanEmail);
      const mailConfig = this.getMailConfig();

      let webhookResult = { sent: false, mode: "local" };
      if (mailConfig.webhookUrl && typeof window.fetch === "function") {
        try {
          const resp = await window.fetch(mailConfig.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              to: cleanEmail,
              fromName: mailConfig.senderName,
              replyTo: mailConfig.replyTo,
              subject,
              html,
              text,
              reservation: res
            })
          });
          webhookResult = { sent: resp.ok, status: resp.status, mode: "webhook" };
        } catch (err) {
          webhookResult = { sent: false, mode: "webhook-fallback", error: err?.message || "Network error" };
        }
      }

      const state = loadState();
      const nowIso = new Date().toISOString();
      if (res.id) {
        const idx = (state.reservations || []).findIndex((r) => r.id === res.id);
        if (idx !== -1) {
          state.reservations[idx] = {
            ...state.reservations[idx],
            receiptSentAt: nowIso,
            receiptEmail: cleanEmail
          };
        }
      }

      const logEntry = {
        id: makeId("rcpt"),
        reservationId: res.id || "",
        referenceCode: res.referenceCode,
        recipientEmail: cleanEmail,
        subject,
        sentAt: nowIso,
        method: webhookResult.sent ? "Webhook Relay" : "Console Dispatch / Mail Client",
        actor
      };

      state.receiptLog = [logEntry, ...(state.receiptLog || [])].slice(0, 50);
      logActivity(state, `Dispatched email receipt (${res.referenceCode}) to ${cleanEmail}`, actor);
      saveState(state);

      return {
        ok: true,
        recipientEmail: cleanEmail,
        subject,
        html,
        text,
        mailtoUrl,
        webhookResult,
        sentAt: nowIso
      };
    },

    resetDemoData() {
      const currentAdmins = loadState().adminUsers;
      const fresh = createInitialState();
      // Preserve any custom-created admin accounts if user only wants demo operational data reset?
      // Actually resetDemoData resets to initial state cleanly.
      fresh.adminUsers = getDefaultAdminUsers();
      void currentAdmins;
      saveState(fresh);
      return fresh;
    }
  };

  window.TRHStore = TRHStore;
})(window);
