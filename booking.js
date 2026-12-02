/**
 * THE ROYAL HAVEN — LUXURY HOTEL & RESIDENCES
 * Booking Engine & Reservation Logic
 */

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("booking-form")) {
    initBookingPage();
  }
  if (document.getElementById("quick-booking-form")) {
    initQuickBookingWidget();
  }
});

/* --------------------------------------------------------------------------
   1. MAIN BOOKING PAGE LOGIC
   -------------------------------------------------------------------------- */
function initBookingPage() {
  const form = document.getElementById("booking-form");
  const roomSelect = document.getElementById("booking-room-select");
  const checkinInput = document.getElementById("booking-checkin");
  const checkoutInput = document.getElementById("booking-checkout");
  const adultsSelect = document.getElementById("booking-adults");
  const childrenSelect = document.getElementById("booking-children");
  const addonCheckboxes = document.querySelectorAll(".addon-checkbox");
  
  // Bill Summary Elements
  const summaryRoomImg = document.getElementById("summary-room-img");
  const summaryRoomName = document.getElementById("summary-room-name");
  const summaryRoomCategory = document.getElementById("summary-room-category");
  const summaryRatePerNight = document.getElementById("summary-rate-per-night");
  const summaryNightsCount = document.getElementById("summary-nights-count");
  const summaryRoomSubtotal = document.getElementById("summary-room-subtotal");
  const summaryVatAmount = document.getElementById("summary-vat-amount");
  const summaryServiceAmount = document.getElementById("summary-service-amount");
  const summaryAddonsRow = document.getElementById("summary-addons-row");
  const summaryAddonsAmount = document.getElementById("summary-addons-amount");
  const summaryTotalAmount = document.getElementById("summary-total-amount");

  // Read URL query params
  const urlParams = new URLSearchParams(window.location.search);
  const paramRoom = urlParams.get("room");
  const paramCheckin = urlParams.get("checkin");
  const paramCheckout = urlParams.get("checkout");
  const paramGuests = urlParams.get("guests");

  // Populate Room Select options from ROOMS_DATA
  if (roomSelect && window.ROOMS_DATA) {
    roomSelect.innerHTML = "";
    window.ROOMS_DATA.forEach(room => {
      const opt = document.createElement("option");
      opt.value = room.id;
      opt.textContent = `${room.name} — ${room.priceFormatted} / night`;
      if (paramRoom && room.id.toLowerCase() === paramRoom.toLowerCase()) {
        opt.selected = true;
      }
      roomSelect.appendChild(opt);
    });

    if (!roomSelect.value && window.ROOMS_DATA.length > 0) {
      roomSelect.value = window.ROOMS_DATA[0].id;
    }
  }

  // Set default dates if not provided
  const today = new Date();
  const defaultCheckin = new Date(today);
  defaultCheckin.setDate(defaultCheckin.getDate() + 2); // 2 days in future

  const defaultCheckout = new Date(defaultCheckin);
  defaultCheckout.setDate(defaultCheckout.getDate() + 3); // 3 nights stay

  const formatDate = (d) => d.toISOString().split("T")[0];

  if (checkinInput) {
    checkinInput.min = formatDate(today);
    checkinInput.value = paramCheckin || formatDate(defaultCheckin);
  }

  if (checkoutInput) {
    const minCheckout = new Date(defaultCheckin);
    minCheckout.setDate(minCheckout.getDate() + 1);
    checkoutInput.min = formatDate(minCheckout);
    checkoutInput.value = paramCheckout || formatDate(defaultCheckout);
  }

  if (adultsSelect && paramGuests) {
    const guestNum = parseInt(paramGuests, 10);
    if (!isNaN(guestNum) && guestNum >= 1 && guestNum <= 6) {
      adultsSelect.value = guestNum.toString();
    }
  }

  // Calculate & Refresh Bill Breakdown
  function calculateBill() {
    if (!window.ROOMS_DATA || !roomSelect) return null;
    
    const selectedRoom = window.getRoomById(roomSelect.value);
    const checkinDate = new Date(checkinInput.value);
    const checkoutDate = new Date(checkoutInput.value);

    // Nights calculation
    let nights = 1;
    if (checkoutDate > checkinDate) {
      const diffTime = Math.abs(checkoutDate - checkinDate);
      nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    if (nights < 1) nights = 1;

    // Room Subtotal
    const nightlyRate = selectedRoom.price;
    const roomSubtotal = nightlyRate * nights;

    // Addons
    let addonsTotal = 0;
    const selectedAddonsList = [];
    addonCheckboxes.forEach(cb => {
      if (cb.checked) {
        const price = parseInt(cb.dataset.price, 10) || 0;
        const isPerNight = cb.dataset.pernight === "true";
        const itemCost = isPerNight ? price * nights : price;
        addonsTotal += itemCost;
        selectedAddonsList.push({
          name: cb.dataset.name,
          cost: itemCost
        });
      }
    });

    // Taxes & Fees: 7.5% VAT + 5% Service Charge
    const vat = Math.round(roomSubtotal * 0.075);
    const serviceCharge = Math.round(roomSubtotal * 0.05);
    const grandTotal = roomSubtotal + vat + serviceCharge + addonsTotal;

    // Update Live Summary UI
    if (summaryRoomImg) summaryRoomImg.src = selectedRoom.images[0];
    if (summaryRoomName) summaryRoomName.textContent = selectedRoom.name;
    if (summaryRoomCategory) summaryRoomCategory.textContent = selectedRoom.categoryLabel;
    if (summaryRatePerNight) summaryRatePerNight.textContent = window.formatNaira(nightlyRate);
    if (summaryNightsCount) summaryNightsCount.textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
    if (summaryRoomSubtotal) summaryRoomSubtotal.textContent = window.formatNaira(roomSubtotal);
    if (summaryVatAmount) summaryVatAmount.textContent = window.formatNaira(vat);
    if (summaryServiceAmount) summaryServiceAmount.textContent = window.formatNaira(serviceCharge);
    
    if (summaryAddonsRow && summaryAddonsAmount) {
      if (addonsTotal > 0) {
        summaryAddonsRow.style.display = "flex";
        summaryAddonsAmount.textContent = window.formatNaira(addonsTotal);
      } else {
        summaryAddonsRow.style.display = "none";
      }
    }

    if (summaryTotalAmount) summaryTotalAmount.textContent = window.formatNaira(grandTotal);

    return {
      selectedRoom,
      nights,
      checkin: checkinInput.value,
      checkout: checkoutInput.value,
      nightlyRate,
      roomSubtotal,
      vat,
      serviceCharge,
      addonsTotal,
      selectedAddonsList,
      grandTotal
    };
  }

  // Event Listeners for inputs
  roomSelect?.addEventListener("change", calculateBill);
  checkinInput?.addEventListener("change", () => {
    // Ensure checkout is at least +1 day from checkin
    if (checkinInput.value) {
      const nextDay = new Date(checkinInput.value);
      nextDay.setDate(nextDay.getDate() + 1);
      checkoutInput.min = formatDate(nextDay);
      if (new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
        checkoutInput.value = formatDate(nextDay);
      }
    }
    calculateBill();
  });
  checkoutInput?.addEventListener("change", calculateBill);
  addonCheckboxes.forEach(cb => cb.addEventListener("change", calculateBill));

  // Initial calculation
  calculateBill();

  // Handle Form Submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Field references
    const firstName = document.getElementById("booking-firstname");
    const lastName = document.getElementById("booking-lastname");
    const email = document.getElementById("booking-email");
    const phone = document.getElementById("booking-phone");
    const specialRequests = document.getElementById("booking-special")?.value || "None specified";

    let isValid = true;

    // Reset error states
    document.querySelectorAll(".form-group").forEach(fg => fg.classList.remove("has-error"));

    function markError(el, msg) {
      isValid = false;
      const group = el.closest(".form-group");
      if (group) {
        group.classList.add("has-error");
        const errorEl = group.querySelector(".form-error-msg");
        if (errorEl) errorEl.textContent = msg;
      }
    }

    if (!firstName.value.trim()) markError(firstName, "First name is required.");
    if (!lastName.value.trim()) markError(lastName, "Last name is required.");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      markError(email, "Please provide a valid email address.");
    }

    if (!phone.value.trim() || phone.value.trim().length < 7) {
      markError(phone, "Please provide a valid contact telephone number.");
    }

    const checkinDate = new Date(checkinInput.value);
    const checkoutDate = new Date(checkoutInput.value);
    if (checkoutDate <= checkinDate) {
      markError(checkoutInput, "Check-out date must be after check-in date.");
    }

    if (!isValid) {
      window.showToast("Please review and complete the highlighted required fields.", "error");
      return;
    }

    const billData = calculateBill();
    if (!billData) return;

    // Generate unique reference code
    const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
    const referenceCode = `TRH-2026-${randomSuffix}`;

    const bookingDetails = {
      referenceCode,
      guestName: `${firstName.value.trim()} ${lastName.value.trim()}`,
      guestEmail: email.value.trim(),
      guestPhone: phone.value.trim(),
      country: document.getElementById("booking-country")?.value.trim() || "Lagos, Nigeria",
      adults: adultsSelect.value,
      children: childrenSelect?.value || "0",
      roomId: billData.selectedRoom.id,
      roomName: billData.selectedRoom.name,
      roomCategory: billData.selectedRoom.categoryLabel,
      checkin: billData.checkin,
      checkout: billData.checkout,
      nights: billData.nights,
      nightlyRate: billData.nightlyRate,
      addons: billData.selectedAddonsList,
      grandTotalValue: billData.grandTotal,
      grandTotal: window.formatNaira(billData.grandTotal),
      status: "Confirmed",
      specialRequests
    };

    if (window.TRHStore && typeof window.TRHStore.addReservation === "function") {
      window.TRHStore.addReservation(bookingDetails, "Public Booking Engine");
    }

    openConfirmationVoucher(bookingDetails);
  });
}

/* --------------------------------------------------------------------------
   2. CONFIRMATION VOUCHER MODAL
   -------------------------------------------------------------------------- */
function openConfirmationVoucher(details) {
  let modal = document.getElementById("booking-voucher-modal");
  
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "booking-voucher-modal";
    modal.className = "voucher-modal";
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="voucher-card" role="dialog" aria-modal="true" aria-labelledby="voucher-heading">
      <button class="lightbox-close-btn" id="close-voucher-btn" aria-label="Close Voucher">&times;</button>
      
      <div class="voucher-header">
        <div class="voucher-badge-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C5A46D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <p class="subheading centered">Reservation Demonstration Confirmation</p>
        <h3 id="voucher-heading" style="color: var(--color-primary); margin-top: 0.3rem;">Welcome to The Royal Haven</h3>
        <p style="font-size: 0.88rem; color: var(--color-charcoal-muted); margin-top: 0.5rem;">
          Your luxury suite itinerary has been generated for demo purposes.
        </p>
        <div class="voucher-ref-code">${details.referenceCode}</div>
      </div>

      <div class="voucher-details-grid">
        <div class="voucher-data-item">
          <strong>Lead Guest</strong>
          <span>${details.guestName}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Contact Information</strong>
          <span>${details.guestEmail}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Selected Accommodation</strong>
          <span>${details.roomName}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Duration of Stay</strong>
          <span>${details.nights} Night${details.nights > 1 ? "s" : ""}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Check-In Date</strong>
          <span>${details.checkin} (from 3:00 PM)</span>
        </div>
        <div class="voucher-data-item">
          <strong>Check-Out Date</strong>
          <span>${details.checkout} (until 12:00 PM)</span>
        </div>
        <div class="voucher-data-item">
          <strong>Occupancy</strong>
          <span>${details.adults} Adults, ${details.children} Children</span>
        </div>
        <div class="voucher-data-item">
          <strong>Total Estimated Rate</strong>
          <span style="color: var(--color-gold-dark);">${details.grandTotal}</span>
        </div>
      </div>

      <div style="background-color: var(--color-gold-subtle); padding: 1.1rem; border-radius: var(--radius-sm); border: 1px dashed var(--color-gold); font-size: 0.8rem; color: var(--color-primary); line-height: 1.6;">
        <strong>Demo Notice:</strong> This reservation voucher is generated as a portfolio demonstration of The Royal Haven front-end booking system. No live financial charge or physical hotel reservation was transacted.
      </div>

      <div class="voucher-actions">
        <button type="button" class="btn btn-secondary btn-sm" onclick="window.print()">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          Print Itinerary
        </button>
        <button type="button" class="btn btn-primary btn-sm" id="done-voucher-btn">
          Complete Demo
        </button>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  const closeBtn = document.getElementById("close-voucher-btn");
  const doneBtn = document.getElementById("done-voucher-btn");

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", () => {
    closeModal();
    window.showToast(`Reservation ${details.referenceCode} saved. Returning to home.`, "success");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1200);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* --------------------------------------------------------------------------
   3. QUICK BOOKING WIDGET (ON ROOM-DETAILS PAGE)
   -------------------------------------------------------------------------- */
function initQuickBookingWidget() {
  const form = document.getElementById("quick-booking-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const roomId = form.dataset.roomId || "deluxe-king";
    const checkin = document.getElementById("quick-checkin")?.value;
    const checkout = document.getElementById("quick-checkout")?.value;
    const guests = document.getElementById("quick-guests")?.value || "2";

    if (!checkin || !checkout) {
      window.showToast("Please choose check-in and check-out dates.", "error");
      return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
      window.showToast("Check-out date must be after check-in date.", "error");
      return;
    }

    // Redirect to booking.html with pre-filled params
    window.location.href = `booking.html?room=${encodeURIComponent(roomId)}&checkin=${encodeURIComponent(checkin)}&checkout=${encodeURIComponent(checkout)}&guests=${encodeURIComponent(guests)}`;
  });
}
