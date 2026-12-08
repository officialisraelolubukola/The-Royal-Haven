/**
 * THE ROYAL HAVEN — EXECUTIVE ADMIN CONSOLE CONTROLLER
 */

document.addEventListener("DOMContentLoaded", () => {
  if (!window.TRHStore) return;
  const session = window.TRHStore.getSession();
  if (!session) {
    window.location.href = "admin-login.html";
    return;
  }
  initAdminConsole(session);
});

function initAdminConsole(initialSession) {
  let activeSession = initialSession;

  const state = {
    currentView: "overview",
    reservationStatusFilter: "all",
    inboxFilter: "all",
    searchQuery: ""
  };

  const VIEW_TITLES = {
    overview: "Executive Overview",
    reservations: "Suite Reservations",
    rooms: "Houses, Suites & Rates",
    dining: "Dining & Experiences",
    inbox: "Concierge Inbox & Gazette",
    settings: "System & Exports",
    admins: "Admin Team & Access",
    profile: "My Admin Profile"
  };

  function getActorName() {
    activeSession = window.TRHStore.getSession() || activeSession;
    return activeSession?.name || "Admin Console";
  }

  function getInitials(name) {
    return String(name || "AD")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "AD";
  }

  function syncOperatorUI() {
    activeSession = window.TRHStore.getSession() || activeSession;
    if (!activeSession) return;
    const avatarEl = document.getElementById("sidebar-operator-avatar");
    const nameEl = document.getElementById("sidebar-operator-name");
    const roleEl = document.getElementById("sidebar-operator-role");
    const pinDisplay = document.getElementById("settings-console-pin-display");

    if (avatarEl) avatarEl.textContent = getInitials(activeSession.name);
    if (nameEl) nameEl.textContent = activeSession.name;
    if (roleEl) roleEl.textContent = activeSession.title || activeSession.role;
    if (pinDisplay) pinDisplay.textContent = window.TRHStore.getConsolePin();

    const mailCfg = window.TRHStore.getMailConfig();
    const senderEl = document.getElementById("mail-sender-name");
    const replyEl = document.getElementById("mail-reply-to");
    const webhookEl = document.getElementById("mail-webhook-url");
    if (senderEl && document.activeElement !== senderEl) senderEl.value = mailCfg.senderName || "";
    if (replyEl && document.activeElement !== replyEl) replyEl.value = mailCfg.replyTo || "";
    if (webhookEl && document.activeElement !== webhookEl) webhookEl.value = mailCfg.webhookUrl || "";
  }

  // DOM References
  const sidebar = document.getElementById("admin-sidebar");
  const sidebarOverlay = document.getElementById("admin-sidebar-overlay");
  const mobileMenuBtn = document.getElementById("admin-mobile-menu-btn");
  const navButtons = document.querySelectorAll(".admin-nav-btn[data-view]");
  const views = document.querySelectorAll(".admin-view");
  const topbarTitle = document.getElementById("topbar-view-title");
  const topbarDate = document.getElementById("topbar-date-subtitle");
  const globalSearchInput = document.getElementById("admin-global-search");

  if (topbarDate) {
    const formattedDate = new Date().toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    topbarDate.textContent = `${formattedDate} • Victoria Island Waterfront, Lagos`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClass(status) {
    return "status-" + String(status || "pending").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }

  function formatRelativeTime(iso) {
    const diffMs = Date.now() - new Date(iso).getTime();
    const mins = Math.max(1, Math.round(diffMs / 60000));
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.round(hrs / 24);
    return `${days}d ago`;
  }

  function switchView(viewName) {
    if (!VIEW_TITLES[viewName]) return;
    state.currentView = viewName;

    navButtons.forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    views.forEach(view => {
      view.classList.toggle("active", view.id === `view-${viewName}`);
    });
    if (topbarTitle) {
      topbarTitle.textContent = VIEW_TITLES[viewName];
    }

    closeMobileSidebar();
    renderAll();
  }

  function openMobileSidebar() {
    sidebar?.classList.add("open");
    sidebarOverlay?.classList.add("open");
  }

  function closeMobileSidebar() {
    sidebar?.classList.remove("open");
    sidebarOverlay?.classList.remove("open");
  }

  mobileMenuBtn?.addEventListener("click", openMobileSidebar);
  sidebarOverlay?.addEventListener("click", closeMobileSidebar);

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-jump-view]").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.jumpView));
  });

  globalSearchInput?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderAll();
  });

  // Modal Helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("active");
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("active");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-close-modal]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
  });

  document.querySelectorAll(".admin-modal-backdrop, .voucher-modal").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".admin-modal-backdrop.active, .voucher-modal.active").forEach(m => {
        closeModal(m.id);
      });
    }
  });

  /* --------------------------------------------------------------------------
     RENDER PIPELINE
     -------------------------------------------------------------------------- */
  function renderAll() {
    const storeState = window.TRHStore.getState();
    const rooms = window.TRHStore.getMergedRooms(window.ROOMS_DATA || []);

    updateNavBadges(storeState, rooms);
    syncOperatorUI();
    renderOverview(storeState, rooms);
    renderReservations(storeState);
    renderRooms(rooms);
    renderDiningAndExperiences(storeState);
    renderInboxAndSubscribers(storeState);
    renderAdminUsers(storeState);
    renderMyProfile();
  }

  function updateNavBadges(storeState, rooms) {
    const activeResCount = storeState.reservations.filter(r => r.status !== "Cancelled").length;
    const pendingDining = storeState.diningReservations.filter(d => d.status === "Pending").length;
    const pendingExp = storeState.experienceInquiries.filter(x => x.status === "Pending").length;
    const unreadMsgs = storeState.contactMessages.filter(m => m.status === "Unread").length;
    const adminCount = (storeState.adminUsers || []).length;

    const setBadge = (id, count) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    };

    setBadge("nav-count-reservations", activeResCount);
    setBadge("nav-count-rooms", rooms.length);
    setBadge("nav-count-dining", pendingDining + pendingExp);
    setBadge("nav-count-inbox", unreadMsgs);
    setBadge("nav-count-admins", adminCount);
  }

  /* --------------------------------------------------------------------------
     1. EXECUTIVE OVERVIEW
     -------------------------------------------------------------------------- */
  function renderOverview(storeState, rooms) {
    const nonCancelled = storeState.reservations.filter(r => r.status !== "Cancelled");
    const totalRevenue = nonCancelled.reduce((sum, r) => sum + (Number(r.grandTotalValue) || 0), 0);
    const inHouse = storeState.reservations.filter(r => r.status === "Checked-In").length;
    const confirmed = storeState.reservations.filter(r => r.status === "Confirmed").length;
    const pending = storeState.reservations.filter(r => r.status === "Pending").length;

    const totalKeys = rooms.reduce((sum, r) => sum + (Number(r.units) || 0), 0) || 98;
    const occupiedKeys = inHouse + Math.round(confirmed * 0.65);
    const occupancyPct = Math.min(98, Math.max(12, Math.round((occupiedKeys / totalKeys) * 100) + 58));

    const unreadInbox = storeState.contactMessages.filter(m => m.status === "Unread").length;
    const pendingHospitality = storeState.diningReservations.filter(d => d.status === "Pending").length +
      storeState.experienceInquiries.filter(e => e.status === "Pending").length;

    const kpiRev = document.getElementById("kpi-revenue");
    const kpiRevNote = document.getElementById("kpi-revenue-note");
    const kpiStays = document.getElementById("kpi-active-stays");
    const kpiStaysSub = document.getElementById("kpi-stays-breakdown");
    const kpiOcc = document.getElementById("kpi-occupancy");
    const kpiOccSub = document.getElementById("kpi-occupancy-sub");
    const kpiQueue = document.getElementById("kpi-concierge-queue");
    const kpiQueueSub = document.getElementById("kpi-concierge-sub");

    if (kpiRev) kpiRev.textContent = window.TRHStore.formatNaira(totalRevenue);
    if (kpiRevNote) kpiRevNote.textContent = `Across ${nonCancelled.length} active & completed stays`;
    if (kpiStays) kpiStays.textContent = String(inHouse + confirmed + pending);
    if (kpiStaysSub) kpiStaysSub.textContent = `${inHouse} in-house • ${confirmed} confirmed • ${pending} pending`;
    if (kpiOcc) kpiOcc.textContent = `${occupancyPct}%`;
    if (kpiOccSub) kpiOccSub.textContent = `Across ${totalKeys} total suites & residences`;
    if (kpiQueue) kpiQueue.textContent = String(unreadInbox + pendingHospitality);
    if (kpiQueueSub) kpiQueueSub.textContent = `${unreadInbox} unread messages • ${pendingHospitality} pending requests`;

    // Revenue by Collection Bars
    const barsEl = document.getElementById("overview-collection-bars");
    if (barsEl) {
      const collections = [
        "Signature Royal Collection",
        "Executive Suites",
        "Family & Residences",
        "Private Villas & Houses",
        "Deluxe Collection"
      ];
      const totals = collections.map(col => {
        const matching = nonCancelled.filter(r => r.roomCategory === col);
        const rev = matching.reduce((s, r) => s + (Number(r.grandTotalValue) || 0), 0);
        return { label: col, count: matching.length, revenue: rev };
      });
      const maxRev = Math.max(1, ...totals.map(t => t.revenue));

      barsEl.innerHTML = totals.map(item => {
        const pct = Math.max(4, Math.round((item.revenue / maxRev) * 100));
        return `
          <div class="collection-bar-row">
            <div class="collection-bar-meta">
              <strong>${escapeHtml(item.label)}</strong>
              <span>${item.count} stay${item.count === 1 ? "" : "s"} &bull; ${window.TRHStore.formatNaira(item.revenue)}</span>
            </div>
            <div class="collection-bar-track">
              <div class="collection-bar-fill" style="width: ${pct}%;"></div>
            </div>
          </div>
        `;
      }).join("");
    }

    // Operations Activity Feed
    const feedEl = document.getElementById("overview-activity-feed");
    if (feedEl) {
      const items = (storeState.activityLog || []).slice(0, 6);
      feedEl.innerHTML = items.length === 0
        ? `<p class="table-sub-text">No operational activity recorded yet.</p>`
        : items.map(act => `
          <div class="activity-item">
            <span class="activity-dot"></span>
            <div class="activity-text">
              <strong>${escapeHtml(act.title)}</strong>
              <span>${escapeHtml(act.actor)} &bull; ${formatRelativeTime(act.timestamp)}</span>
            </div>
          </div>
        `).join("");
    }

    // Overview Recent Reservations (top 5 matching search)
    const overviewTbody = document.getElementById("overview-reservations-tbody");
    if (overviewTbody) {
      const rows = filterReservationsByQuery(storeState.reservations, state.searchQuery).slice(0, 5);
      overviewTbody.innerHTML = rows.length === 0
        ? `<tr><td colspan="7" style="text-align:center; padding:2rem;">No matching reservations found.</td></tr>`
        : rows.map(r => buildReservationRowHTML(r, true)).join("");
      attachReservationRowEvents(overviewTbody);
    }
  }

  /* --------------------------------------------------------------------------
     2. RESERVATIONS LEDGER
     -------------------------------------------------------------------------- */
  function filterReservationsByQuery(list, q) {
    if (!q) return list;
    return list.filter(r =>
      (r.referenceCode || "").toLowerCase().includes(q) ||
      (r.guestName || "").toLowerCase().includes(q) ||
      (r.guestEmail || "").toLowerCase().includes(q) ||
      (r.roomName || "").toLowerCase().includes(q)
    );
  }

  function buildReservationRowHTML(r, compact = false) {
    const statuses = ["Pending", "Confirmed", "Checked-In", "Checked-Out", "Cancelled"];
    const optionsHTML = statuses.map(st =>
      `<option value="${st}" ${r.status === st ? "selected" : ""}>${st}</option>`
    ).join("");

    return `
      <tr data-res-id="${escapeHtml(r.id)}">
        <td><span class="ref-code-chip">${escapeHtml(r.referenceCode)}</span></td>
        <td>
          <span class="table-primary-text">${escapeHtml(r.guestName)}</span>
          <span class="table-sub-text">${escapeHtml(r.guestEmail)}${!compact && r.guestPhone ? " &bull; " + escapeHtml(r.guestPhone) : ""}</span>
        </td>
        <td>
          <span class="table-primary-text">${escapeHtml(r.roomName)}</span>
          <span class="table-sub-text">${r.adults} Adult${r.adults > 1 ? "s" : ""}${r.children > 0 ? `, ${r.children} Child` : ""} &bull; ${r.nights} Night${r.nights > 1 ? "s" : ""}</span>
        </td>
        <td>
          <span class="table-primary-text">${escapeHtml(r.checkin)}</span>
          <span class="table-sub-text">to ${escapeHtml(r.checkout)}</span>
        </td>
        <td><strong>${escapeHtml(r.grandTotal)}</strong></td>
        <td>
          <span class="status-pill ${statusClass(r.status)}">${escapeHtml(r.status)}</span>
          ${r.receiptSentAt ? `<span class="table-sub-text" style="margin-top:0.25rem; color: var(--color-success); font-weight: 600;">Receipt Sent</span>` : ""}
        </td>
        <td>
          <div class="table-actions">
            <select class="inline-status-select res-status-select" aria-label="Change reservation status">
              ${optionsHTML}
            </select>
            <button type="button" class="icon-action-btn res-voucher-btn" title="View Voucher &amp; Email Receipt">Receipt</button>
            ${!compact ? `<button type="button" class="icon-action-btn danger res-delete-btn" title="Delete Reservation">&times;</button>` : ""}
          </div>
        </td>
      </tr>
    `;
  }

  function attachReservationRowEvents(tbody) {
    tbody.querySelectorAll(".res-status-select").forEach(select => {
      select.addEventListener("change", (e) => {
        const id = e.target.closest("tr")?.dataset.resId;
        if (!id) return;
        const updated = window.TRHStore.updateReservation(id, { status: e.target.value });
        if (updated) {
          window.showToast(`Reservation ${updated.referenceCode} updated to ${updated.status}.`, "success");
          renderAll();
        }
      });
    });

    tbody.querySelectorAll(".res-voucher-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("tr")?.dataset.resId;
        const res = window.TRHStore.getState().reservations.find(r => r.id === id);
        if (res) openAdminVoucherModal(res);
      });
    });

    tbody.querySelectorAll(".res-delete-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("tr")?.dataset.resId;
        const res = window.TRHStore.getState().reservations.find(r => r.id === id);
        if (!res) return;
        window.TRHStore.deleteReservation(id);
        window.showToast(`Removed reservation ${res.referenceCode}.`, "success");
        renderAll();
      });
    });
  }

  function renderReservations(storeState) {
    const tbody = document.getElementById("reservations-tbody");
    const countLabel = document.getElementById("reservations-count-label");
    if (!tbody) return;

    let list = filterReservationsByQuery(storeState.reservations, state.searchQuery);
    if (state.reservationStatusFilter !== "all") {
      list = list.filter(r => r.status === state.reservationStatusFilter);
    }

    if (countLabel) {
      countLabel.textContent = `${list.length} Booking${list.length === 1 ? "" : "s"}`;
    }

    tbody.innerHTML = list.length === 0
      ? `<tr><td colspan="7" style="text-align:center; padding:2.5rem; color: var(--color-charcoal-muted);">No reservations match the current filter.</td></tr>`
      : list.map(r => buildReservationRowHTML(r, false)).join("");

    attachReservationRowEvents(tbody);
  }

  document.querySelectorAll("#reservation-status-pills .filter-pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#reservation-status-pills .filter-pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.reservationStatusFilter = btn.dataset.status;
      renderReservations(window.TRHStore.getState());
    });
  });

  function openAdminVoucherModal(res) {
    const body = document.getElementById("admin-voucher-body");
    if (!body) return;

    const addonsHtml = Array.isArray(res.addons) && res.addons.length > 0
      ? res.addons.map(a => `${escapeHtml(a.name)} (${window.TRHStore.formatNaira(a.cost)})`).join(", ")
      : "None selected";

    body.innerHTML = `
      <button type="button" class="lightbox-close-btn" id="close-admin-voucher-btn" aria-label="Close Voucher">&times;</button>
      <div class="voucher-header">
        <div class="voucher-badge-icon">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#C5A46D" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <p class="subheading centered">Executive Reservation Record</p>
        <h3 id="admin-voucher-heading" style="color: var(--color-primary); margin-top: 0.3rem;">The Royal Haven Itinerary</h3>
        <div class="voucher-ref-code">${escapeHtml(res.referenceCode)}</div>
        <div><span class="status-pill ${statusClass(res.status)}">${escapeHtml(res.status)}</span></div>
      </div>

      <div class="voucher-details-grid">
        <div class="voucher-data-item">
          <strong>Lead Guest</strong>
          <span>${escapeHtml(res.guestName)}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Contact Details</strong>
          <span>${escapeHtml(res.guestEmail)}<br>${escapeHtml(res.guestPhone || "—")}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Suite / Residence</strong>
          <span>${escapeHtml(res.roomName)}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Occupancy &amp; Stay</strong>
          <span>${res.adults} Adults, ${res.children} Children (${res.nights} Nights)</span>
        </div>
        <div class="voucher-data-item">
          <strong>Check-In</strong>
          <span>${escapeHtml(res.checkin)}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Check-Out</strong>
          <span>${escapeHtml(res.checkout)}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Add-ons</strong>
          <span>${addonsHtml}</span>
        </div>
        <div class="voucher-data-item">
          <strong>Grand Total (incl. 7.5% VAT + 5% Fee)</strong>
          <span style="color: var(--color-gold-dark);">${escapeHtml(res.grandTotal)}</span>
        </div>
      </div>

      <div style="background-color: var(--color-ivory); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--color-beige); font-size: 0.84rem;">
        <strong style="color: var(--color-primary); display: block; margin-bottom: 0.25rem;">Concierge &amp; Guest Notes:</strong>
        <span>${escapeHtml(res.specialRequests || "None specified")}</span>
      </div>

      <!-- Responsive Email Receipt Dispatch -->
      <div class="receipt-mail-box">
        <div class="receipt-mail-head">
          <strong>Dispatch Responsive Email Receipt</strong>
          <span id="admin-receipt-status" class="receipt-status-note ${res.receiptSentAt ? "sent" : ""}">
            ${res.receiptSentAt ? `Last sent to ${escapeHtml(res.receiptEmail || res.guestEmail)}` : "Ready to send itemized folio"}
          </span>
        </div>
        <div class="receipt-mail-row">
          <input type="email" id="admin-receipt-email" class="form-control" value="${escapeHtml(res.receiptEmail || res.guestEmail)}" placeholder="guest@domain.com" aria-label="Guest Receipt Email">
          <button type="button" class="btn btn-primary btn-sm" id="admin-send-receipt-btn">Send Receipt</button>
        </div>
        <div class="receipt-mail-tools">
          <button type="button" class="btn-text-action" id="admin-toggle-receipt-preview">Preview Email (Desktop / Mobile)</button>
          <a href="#" class="btn-text-action" id="admin-mailto-receipt">Open in Mail App</a>
          <button type="button" class="btn-text-action" id="admin-copy-receipt-html">Copy HTML</button>
          <button type="button" class="btn-text-action" id="admin-download-receipt-html">Download HTML</button>
        </div>
        <div class="receipt-preview-shell" id="admin-receipt-preview-shell" style="display: none;">
          <div class="receipt-preview-bar">
            <span>Responsive Email Receipt Preview</span>
            <div class="receipt-device-toggle">
              <button type="button" class="active" data-admin-preview-width="100%">Desktop</button>
              <button type="button" data-admin-preview-width="375px">Mobile</button>
            </div>
          </div>
          <div class="receipt-iframe-wrap">
            <iframe id="admin-receipt-iframe" title="Admin Email Receipt Preview" sandbox="allow-same-origin"></iframe>
          </div>
        </div>
      </div>

      <div class="voucher-actions">
        <button type="button" class="btn btn-secondary btn-sm" onclick="window.print()">Print Itinerary</button>
        <button type="button" class="btn btn-primary btn-sm" id="done-admin-voucher-btn">Close</button>
      </div>
    `;

    openModal("admin-voucher-modal");
    document.getElementById("close-admin-voucher-btn")?.addEventListener("click", () => closeModal("admin-voucher-modal"));
    document.getElementById("done-admin-voucher-btn")?.addEventListener("click", () => closeModal("admin-voucher-modal"));

    const emailInput = document.getElementById("admin-receipt-email");
    const sendBtn = document.getElementById("admin-send-receipt-btn");
    const statusNote = document.getElementById("admin-receipt-status");
    const previewBtn = document.getElementById("admin-toggle-receipt-preview");
    const previewShell = document.getElementById("admin-receipt-preview-shell");
    const iframe = document.getElementById("admin-receipt-iframe");
    const mailtoLink = document.getElementById("admin-mailto-receipt");
    const copyHtmlBtn = document.getElementById("admin-copy-receipt-html");
    const downloadHtmlBtn = document.getElementById("admin-download-receipt-html");

    if (mailtoLink) {
      mailtoLink.href = window.TRHStore.buildReceiptMailtoUrl(res, emailInput?.value);
    }
    emailInput?.addEventListener("input", () => {
      if (mailtoLink) mailtoLink.href = window.TRHStore.buildReceiptMailtoUrl(res, emailInput.value);
    });

    previewBtn?.addEventListener("click", () => {
      if (!previewShell || !iframe) return;
      const show = previewShell.style.display === "none";
      previewShell.style.display = show ? "block" : "none";
      previewBtn.textContent = show ? "Hide Email Preview" : "Preview Email (Desktop / Mobile)";
      if (show) iframe.srcdoc = window.TRHStore.buildReceiptEmailHTML(res);
    });

    body.querySelectorAll("[data-admin-preview-width]").forEach(btn => {
      btn.addEventListener("click", () => {
        body.querySelectorAll("[data-admin-preview-width]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        if (iframe) iframe.style.width = btn.dataset.adminPreviewWidth || "100%";
      });
    });

    copyHtmlBtn?.addEventListener("click", () => {
      const html = window.TRHStore.buildReceiptEmailHTML(res);
      navigator.clipboard?.writeText(html).then(() => {
        window.showToast("Copied responsive email HTML to clipboard.", "success");
      }).catch(() => {
        window.showToast("Clipboard unavailable — use Download HTML instead.", "error");
      });
    });

    downloadHtmlBtn?.addEventListener("click", () => {
      const html = window.TRHStore.buildReceiptEmailHTML(res);
      triggerDownload(`royal-haven-receipt-${res.referenceCode}.html`, html, "text/html;charset=utf-8");
      window.showToast("Downloaded responsive HTML email receipt.", "success");
    });

    sendBtn?.addEventListener("click", async () => {
      const recipient = emailInput?.value.trim();
      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      const out = await window.TRHStore.dispatchReceiptEmail(res, recipient, getActorName());
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Receipt";
      if (!out.ok) {
        window.showToast(out.error, "error");
        return;
      }
      if (statusNote) {
        statusNote.textContent = out.webhookResult?.sent
          ? `Sent via Mail Relay to ${out.recipientEmail}`
          : `Dispatched & logged for ${out.recipientEmail}`;
        statusNote.classList.add("sent");
      }
      if (previewShell && iframe) {
        previewShell.style.display = "block";
        iframe.srcdoc = out.html;
        if (previewBtn) previewBtn.textContent = "Hide Email Preview";
      }
      window.showToast(`Official receipt (${res.referenceCode}) sent to ${out.recipientEmail}.`, "success", 4500);
      renderAll();
    });
  }

  /* --------------------------------------------------------------------------
     NEW RESERVATION MODAL (WITH LIVE PRICING ENGINE)
     -------------------------------------------------------------------------- */
  function setupNewReservationModal() {
    const roomSelect = document.getElementById("admin-res-room");
    const checkinInput = document.getElementById("admin-res-checkin");
    const checkoutInput = document.getElementById("admin-res-checkout");
    const addonsCbs = document.querySelectorAll(".admin-addon-cb");
    const previewNights = document.getElementById("admin-res-preview-nights");
    const previewTotal = document.getElementById("admin-res-preview-total");
    const form = document.getElementById("admin-new-reservation-form");

    function populateRoomsDropdown() {
      if (!roomSelect) return;
      const mergedRooms = window.TRHStore.getMergedRooms(window.ROOMS_DATA || []);
      roomSelect.innerHTML = mergedRooms.map(r =>
        `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} — ${escapeHtml(r.priceFormatted)} / night (${escapeHtml(r.status)})</option>`
      ).join("");
    }

    function setDefaultDates() {
      const ci = new Date();
      ci.setDate(ci.getDate() + 1);
      const co = new Date(ci);
      co.setDate(co.getDate() + 3);
      if (checkinInput) checkinInput.value = ci.toISOString().split("T")[0];
      if (checkoutInput) checkoutInput.value = co.toISOString().split("T")[0];
    }

    function recalcPreview() {
      const mergedRooms = window.TRHStore.getMergedRooms(window.ROOMS_DATA || []);
      const room = mergedRooms.find(r => r.id === roomSelect?.value) || mergedRooms[0];
      if (!room) return null;

      const d1 = new Date(checkinInput?.value);
      const d2 = new Date(checkoutInput?.value);
      let nights = 1;
      if (d2 > d1) {
        nights = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));
      }

      const addons = [];
      addonsCbs.forEach(cb => {
        if (cb.checked) {
          const base = Number(cb.dataset.price) || 0;
          const cost = cb.dataset.pernight === "true" ? base * nights : base;
          addons.push({ name: cb.dataset.name, cost });
        }
      });

      const calc = window.TRHStore.calculateStayPricing(room.price, nights, addons);
      if (previewNights) previewNights.textContent = `${calc.nights} Night${calc.nights > 1 ? "s" : ""}`;
      if (previewTotal) previewTotal.textContent = calc.grandTotalFormatted;
      return { room, calc, addons };
    }

    function openNewRes() {
      populateRoomsDropdown();
      setDefaultDates();
      addonsCbs.forEach(cb => { cb.checked = false; });
      recalcPreview();
      openModal("new-reservation-modal");
    }

    document.getElementById("open-new-reservation-btn")?.addEventListener("click", openNewRes);
    document.getElementById("reservations-add-btn")?.addEventListener("click", openNewRes);

    roomSelect?.addEventListener("change", recalcPreview);
    checkinInput?.addEventListener("change", () => {
      if (checkinInput.value && checkoutInput && new Date(checkoutInput.value) <= new Date(checkinInput.value)) {
        const next = new Date(checkinInput.value);
        next.setDate(next.getDate() + 1);
        checkoutInput.value = next.toISOString().split("T")[0];
      }
      recalcPreview();
    });
    checkoutInput?.addEventListener("change", recalcPreview);
    addonsCbs.forEach(cb => cb.addEventListener("change", recalcPreview));

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const preview = recalcPreview();
      if (!preview) return;

      const guestName = document.getElementById("admin-res-guest").value.trim();
      const guestEmail = document.getElementById("admin-res-email").value.trim();
      const guestPhone = document.getElementById("admin-res-phone").value.trim();
      const status = document.getElementById("admin-res-status").value;
      const adults = document.getElementById("admin-res-adults").value;
      const children = document.getElementById("admin-res-children").value;
      const notes = document.getElementById("admin-res-notes").value.trim();

      if (!guestName || !guestEmail) {
        window.showToast("Please complete guest name and email.", "error");
        return;
      }

      const created = window.TRHStore.addReservation({
        guestName,
        guestEmail,
        guestPhone,
        roomId: preview.room.id,
        roomName: preview.room.name,
        roomCategory: preview.room.categoryLabel,
        checkin: checkinInput.value,
        checkout: checkoutInput.value,
        nights: preview.calc.nights,
        adults,
        children,
        nightlyRate: preview.room.price,
        addons: preview.addons,
        grandTotalValue: preview.calc.grandTotal,
        grandTotal: preview.calc.grandTotalFormatted,
        status,
        specialRequests: notes || "Walk-in / Concierge Desk booking"
      }, "Admin Console");

      closeModal("new-reservation-modal");
      form.reset();
      window.showToast(`Created reservation ${created.referenceCode} for ${created.guestName}.`, "success");
      renderAll();
    });
  }

  /* --------------------------------------------------------------------------
     3. HOUSES, SUITES, RATES & AVAILABILITY
     -------------------------------------------------------------------------- */
  const LUXURY_HOUSE_PRESETS = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
  ];
  let presetImgIdx = 0;

  function renderRooms(rooms) {
    const grid = document.getElementById("rooms-admin-grid");
    if (!grid) return;

    const filtered = state.searchQuery
      ? rooms.filter(r =>
          r.name.toLowerCase().includes(state.searchQuery) ||
          r.categoryLabel.toLowerCase().includes(state.searchQuery)
        )
      : rooms;

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="admin-panel" style="grid-column: 1 / -1; padding: 2.5rem; text-align: center;">No houses or suites match your search.</div>`;
      return;
    }

    grid.innerHTML = filtered.map(room => `
      <article class="room-admin-card" data-room-id="${escapeHtml(room.id)}">
        <div class="room-admin-thumb">
          <img src="${escapeHtml(room.images[0])}" alt="${escapeHtml(room.name)}" loading="lazy">
        </div>
        <div class="room-admin-body">
          <div>
            <div class="room-admin-top">
              <div>
                <h4>
                  ${escapeHtml(room.name)}
                  ${room.isCustom ? `<span class="room-custom-tag">New House</span>` : ""}
                </h4>
                <span class="table-sub-text">${escapeHtml(room.categoryLabel)} &bull; ${escapeHtml(room.capacityLabel)} &bull; ${escapeHtml(room.size)}</span>
              </div>
              <span class="status-pill ${statusClass(room.status)}">${escapeHtml(room.status)}</span>
            </div>
          </div>

          <div class="room-admin-controls">
            <div class="room-admin-field">
              <label>Nightly Rate (₦)</label>
              <input type="number" class="room-price-input" min="10000" step="5000" value="${room.price}">
            </div>
            <div class="room-admin-field">
              <label>Keys / Units</label>
              <input type="number" class="room-units-input" min="1" max="100" value="${room.units}">
            </div>
            <div class="room-admin-field">
              <label>Status</label>
              <select class="room-status-select">
                <option value="Available" ${room.status === "Available" ? "selected" : ""}>Available</option>
                <option value="Limited" ${room.status === "Limited" ? "selected" : ""}>Limited</option>
                <option value="Maintenance" ${room.status === "Maintenance" ? "selected" : ""}>Maintenance</option>
              </select>
            </div>
          </div>

          <div class="room-admin-footer">
            <label class="featured-toggle-label">
              <input type="checkbox" class="room-featured-cb" ${room.featured ? "checked" : ""}>
              Featured
            </label>
            <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
              <a href="room-details.html?id=${escapeHtml(room.id)}" class="icon-action-btn" target="_blank" rel="noopener">Preview</a>
              <button type="button" class="icon-action-btn edit-room-details-btn">Edit Details</button>
              <button type="button" class="btn btn-primary btn-sm save-room-btn" style="padding: 0.45rem 0.9rem;">Save</button>
            </div>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll(".save-room-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const card = e.target.closest(".room-admin-card");
        const roomId = card?.dataset.roomId;
        if (!roomId) return;

        const priceVal = parseInt(card.querySelector(".room-price-input").value, 10);
        const unitsVal = parseInt(card.querySelector(".room-units-input").value, 10);
        const statusVal = card.querySelector(".room-status-select").value;
        const featuredVal = card.querySelector(".room-featured-cb").checked;

        if (isNaN(priceVal) || priceVal < 10000) {
          window.showToast("Nightly rate must be at least ₦10,000.", "error");
          return;
        }

        window.TRHStore.updateRoom(roomId, {
          price: priceVal,
          units: Math.max(1, unitsVal || 1),
          status: statusVal,
          featured: featuredVal
        }, getActorName());

        window.showToast(`Saved rate & inventory updates for ${card.querySelector("h4").textContent.replace("New House", "").trim()}.`, "success");
        renderAll();
      });
    });

    grid.querySelectorAll(".edit-room-details-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const roomId = e.target.closest(".room-admin-card")?.dataset.roomId;
        if (!roomId) return;
        const room = window.TRHStore.getRoomById(roomId, window.ROOMS_DATA || []);
        if (room) openRoomEditorModal(room);
      });
    });
  }

  function openRoomEditorModal(room = null) {
    const form = document.getElementById("room-editor-form");
    const editIdEl = document.getElementById("rm-edit-id");
    const kickerEl = document.getElementById("room-editor-kicker");
    const titleEl = document.getElementById("room-editor-title");
    const submitBtn = document.getElementById("rm-submit-btn");
    const deleteBtn = document.getElementById("rm-delete-btn");
    if (!form) return;

    form.reset();
    if (room) {
      if (editIdEl) editIdEl.value = room.id;
      if (kickerEl) kickerEl.textContent = "Edit Property Listing";
      if (titleEl) titleEl.textContent = `Edit ${room.name}`;
      if (submitBtn) submitBtn.textContent = "Save Property Changes";
      if (deleteBtn) deleteBtn.style.display = "inline-flex";

      document.getElementById("rm-name").value = room.name || "";
      document.getElementById("rm-category").value = room.category || "villa";
      document.getElementById("rm-price").value = room.price || 500000;
      document.getElementById("rm-units").value = room.units || 1;
      document.getElementById("rm-capacity").value = room.capacity || 2;
      document.getElementById("rm-bed").value = room.bed || "";
      document.getElementById("rm-size").value = room.size || "";
      document.getElementById("rm-view").value = room.view || "";
      document.getElementById("rm-floor").value = room.floor || "";
      document.getElementById("rm-status").value = room.status || "Available";
      document.getElementById("rm-image").value = (room.images && room.images[0]) || "";
      document.getElementById("rm-short-desc").value = room.shortDesc || "";
      document.getElementById("rm-long-desc").value = room.longDesc || "";
      document.getElementById("rm-amenities").value = Array.isArray(room.amenities) ? room.amenities.join(", ") : "";
      document.getElementById("rm-featured").checked = Boolean(room.featured);
    } else {
      if (editIdEl) editIdEl.value = "";
      if (kickerEl) kickerEl.textContent = "New Property Listing";
      if (titleEl) titleEl.textContent = "Add New House / Suite";
      if (submitBtn) submitBtn.textContent = "Add House / Suite to Website";
      if (deleteBtn) deleteBtn.style.display = "none";

      document.getElementById("rm-category").value = "villa";
      document.getElementById("rm-price").value = "950000";
      document.getElementById("rm-units").value = "2";
      document.getElementById("rm-capacity").value = "4";
      document.getElementById("rm-status").value = "Available";
      document.getElementById("rm-image").value = LUXURY_HOUSE_PRESETS[0];
    }

    openModal("room-editor-modal");
  }

  document.getElementById("open-add-room-btn")?.addEventListener("click", () => openRoomEditorModal(null));

  document.getElementById("rm-sample-img-btn")?.addEventListener("click", () => {
    const imgInput = document.getElementById("rm-image");
    if (!imgInput) return;
    presetImgIdx = (presetImgIdx + 1) % LUXURY_HOUSE_PRESETS.length;
    imgInput.value = LUXURY_HOUSE_PRESETS[presetImgIdx];
    window.showToast("Loaded luxury architectural photo preset.", "success", 2200);
  });

  document.getElementById("room-editor-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("rm-edit-id").value.trim();
    const name = document.getElementById("rm-name").value.trim();
    const category = document.getElementById("rm-category").value;
    const price = parseInt(document.getElementById("rm-price").value, 10);
    const units = parseInt(document.getElementById("rm-units").value, 10);
    const capacity = parseInt(document.getElementById("rm-capacity").value, 10);
    const bed = document.getElementById("rm-bed").value.trim();
    const size = document.getElementById("rm-size").value.trim();
    const view = document.getElementById("rm-view").value.trim();
    const floor = document.getElementById("rm-floor").value.trim();
    const status = document.getElementById("rm-status").value;
    const imageUrl = document.getElementById("rm-image").value.trim();
    const shortDesc = document.getElementById("rm-short-desc").value.trim();
    const longDesc = document.getElementById("rm-long-desc").value.trim();
    const amenitiesRaw = document.getElementById("rm-amenities").value.trim();
    const featured = document.getElementById("rm-featured").checked;

    if (!name || isNaN(price) || price < 10000 || !shortDesc) {
      window.showToast("Please provide a property name, valid nightly price (min ₦10,000), and summary.", "error");
      return;
    }

    const amenities = amenitiesRaw
      ? amenitiesRaw.split(/[\n,]/).map(s => s.trim()).filter(Boolean)
      : undefined;

    if (editId) {
      const updates = {
        name,
        category,
        categoryLabel: window.TRHStore.CATEGORY_LABELS[category] || "Signature Collection",
        price,
        units: Math.max(1, units || 1),
        capacity: Math.max(1, capacity || 2),
        bed: bed || "1 King Bed",
        size: size || "80 m²",
        view: view || "Waterfront & Gardens",
        floor: floor || "Private Wing",
        status,
        shortDesc,
        longDesc: longDesc || shortDesc,
        featured
      };
      if (imageUrl) updates.imageUrl = imageUrl;
      if (amenities && amenities.length > 0) updates.amenities = amenities;

      window.TRHStore.updateRoom(editId, updates, getActorName());
      window.showToast(`Updated "${name}" across all pages.`, "success");
    } else {
      const created = window.TRHStore.addRoom({
        name,
        category,
        price,
        units: Math.max(1, units || 1),
        capacity: Math.max(1, capacity || 2),
        bed: bed || "2 King Beds",
        size: size || "190 m² / 2,045 sq ft",
        view: view || "Atlantic Ocean & Gardens",
        floor: floor || "Private Waterfront Wing",
        status,
        imageUrl: imageUrl || LUXURY_HOUSE_PRESETS[0],
        shortDesc,
        longDesc: longDesc || shortDesc,
        amenities,
        featured
      }, getActorName());
      window.showToast(`Added "${created.name}" (${created.priceFormatted}/night) to catalogue!`, "success");
    }

    closeModal("room-editor-modal");
    renderAll();
  });

  document.getElementById("rm-delete-btn")?.addEventListener("click", () => {
    const editId = document.getElementById("rm-edit-id").value.trim();
    if (!editId) return;
    const room = window.TRHStore.getRoomById(editId, window.ROOMS_DATA || []);
    if (!window.confirm(`Remove "${room?.name || editId}" from the hotel & residence catalogue?`)) return;
    window.TRHStore.deleteRoom(editId, getActorName());
    closeModal("room-editor-modal");
    window.showToast(`Removed "${room?.name || editId}" from listings.`, "success");
    renderAll();
  });

  document.getElementById("reset-rooms-btn")?.addEventListener("click", () => {
    if (!window.confirm("Restore the default 8 suites and clear custom additions/price overrides?")) return;
    window.TRHStore.resetRoomOverrides(getActorName());
    window.showToast("Restored default room rates and availability.", "success");
    renderAll();
  });

  /* --------------------------------------------------------------------------
     4. DINING & EXPERIENCES
     -------------------------------------------------------------------------- */
  function renderDiningAndExperiences(storeState) {
    const diningTbody = document.getElementById("dining-tbody");
    const expTbody = document.getElementById("experiences-tbody");
    const q = state.searchQuery;

    if (diningTbody) {
      const diningList = q
        ? storeState.diningReservations.filter(d =>
            d.guestName.toLowerCase().includes(q) || d.venue.toLowerCase().includes(q)
          )
        : storeState.diningReservations;

      const dStatuses = ["Pending", "Confirmed", "Seated", "Completed", "Cancelled"];

      diningTbody.innerHTML = diningList.length === 0
        ? `<tr><td colspan="7" style="text-align:center; padding:2rem;">No dining reservations found.</td></tr>`
        : diningList.map(d => `
          <tr data-dining-id="${escapeHtml(d.id)}">
            <td><span class="table-primary-text">${escapeHtml(d.guestName)}</span></td>
            <td><strong>${escapeHtml(d.venue)}</strong></td>
            <td>
              <span class="table-primary-text">${escapeHtml(d.date)}</span>
              <span class="table-sub-text">${escapeHtml(d.time)}</span>
            </td>
            <td>${d.guests} Guest${d.guests > 1 ? "s" : ""}</td>
            <td style="max-width: 240px;"><span class="table-sub-text">${escapeHtml(d.notes || "—")}</span></td>
            <td><span class="status-pill ${statusClass(d.status)}">${escapeHtml(d.status)}</span></td>
            <td>
              <div class="table-actions">
                <select class="inline-status-select dining-status-select" aria-label="Change dining status">
                  ${dStatuses.map(s => `<option value="${s}" ${d.status === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <button type="button" class="icon-action-btn danger dining-delete-btn" title="Remove">&times;</button>
              </div>
            </td>
          </tr>
        `).join("");

      diningTbody.querySelectorAll(".dining-status-select").forEach(sel => {
        sel.addEventListener("change", (e) => {
          const id = e.target.closest("tr")?.dataset.diningId;
          if (!id) return;
          window.TRHStore.updateDiningReservation(id, { status: e.target.value });
          window.showToast("Dining reservation status updated.", "success");
          renderAll();
        });
      });

      diningTbody.querySelectorAll(".dining-delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const id = e.target.closest("tr")?.dataset.diningId;
          if (!id) return;
          window.TRHStore.deleteDiningReservation(id);
          window.showToast("Dining reservation removed.", "success");
          renderAll();
        });
      });
    }

    if (expTbody) {
      const expList = q
        ? storeState.experienceInquiries.filter(x =>
            x.guestName.toLowerCase().includes(q) || x.experience.toLowerCase().includes(q)
          )
        : storeState.experienceInquiries;

      const eStatuses = ["Pending", "Confirmed", "Scheduled", "Completed", "Cancelled"];

      expTbody.innerHTML = expList.length === 0
        ? `<tr><td colspan="7" style="text-align:center; padding:2rem;">No experience requests found.</td></tr>`
        : expList.map(x => `
          <tr data-exp-id="${escapeHtml(x.id)}">
            <td>
              <span class="table-primary-text">${escapeHtml(x.guestName)}</span>
              <span class="table-sub-text">${escapeHtml(x.email || "—")}</span>
            </td>
            <td><strong>${escapeHtml(x.experience)}</strong></td>
            <td>${escapeHtml(x.date)}</td>
            <td>${x.guests} Guest${x.guests > 1 ? "s" : ""}</td>
            <td style="max-width: 240px;"><span class="table-sub-text">${escapeHtml(x.notes || "—")}</span></td>
            <td><span class="status-pill ${statusClass(x.status)}">${escapeHtml(x.status)}</span></td>
            <td>
              <div class="table-actions">
                <select class="inline-status-select exp-status-select" aria-label="Change experience status">
                  ${eStatuses.map(s => `<option value="${s}" ${x.status === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
                <button type="button" class="icon-action-btn danger exp-delete-btn" title="Remove">&times;</button>
              </div>
            </td>
          </tr>
        `).join("");

      expTbody.querySelectorAll(".exp-status-select").forEach(sel => {
        sel.addEventListener("change", (e) => {
          const id = e.target.closest("tr")?.dataset.expId;
          if (!id) return;
          window.TRHStore.updateExperienceInquiry(id, { status: e.target.value });
          window.showToast("Experience inquiry updated.", "success");
          renderAll();
        });
      });

      expTbody.querySelectorAll(".exp-delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const id = e.target.closest("tr")?.dataset.expId;
          if (!id) return;
          window.TRHStore.deleteExperienceInquiry(id);
          window.showToast("Experience inquiry removed.", "success");
          renderAll();
        });
      });
    }
  }

  // Modal for Adding Dining / Experience
  function openDiningOrExpModal(mode) {
    const modeInput = document.getElementById("de-mode");
    const titleEl = document.getElementById("dining-exp-modal-title");
    const kickerEl = document.getElementById("dining-exp-modal-kicker");
    const targetSelect = document.getElementById("de-target");
    const timeGroup = document.getElementById("de-time-group");
    const emailGroup = document.getElementById("de-email-group");
    const dateEl = document.getElementById("de-date");

    if (modeInput) modeInput.value = mode;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (dateEl) dateEl.value = tomorrow.toISOString().split("T")[0];

    if (mode === "dining") {
      if (kickerEl) kickerEl.textContent = "Culinary Concierge";
      if (titleEl) titleEl.textContent = "Add Table Reservation";
      if (timeGroup) timeGroup.style.display = "flex";
      if (emailGroup) emailGroup.style.display = "none";
      if (targetSelect) {
        targetSelect.innerHTML = [
          "The Grand Pavilion",
          "Celestia Sky Lounge & Bar",
          "The Garden Courtyard & Tea Room",
          "The Sommelier's Cellar & Private Banquets"
        ].map(v => `<option value="${v}">${v}</option>`).join("");
      }
    } else {
      if (kickerEl) kickerEl.textContent = "Bespoke Experiences";
      if (titleEl) titleEl.textContent = "Log Experience Inquiry";
      if (timeGroup) timeGroup.style.display = "none";
      if (emailGroup) emailGroup.style.display = "flex";
      if (targetSelect) {
        targetSelect.innerHTML = [
          "Haven Lotus Spa & Wellness Sanctuary",
          "Private Sunseeker Yacht Coastal Charters",
          "The Royal Grand Ballroom",
          "Executive Boardroom & Telepresence Facilities",
          "Clefs d'Or Concierge & Rolls-Royce Chauffeur Fleet"
        ].map(v => `<option value="${v}">${v}</option>`).join("");
      }
    }

    openModal("dining-exp-modal");
  }

  document.getElementById("open-new-dining-btn")?.addEventListener("click", () => openDiningOrExpModal("dining"));
  document.getElementById("open-new-exp-btn")?.addEventListener("click", () => openDiningOrExpModal("experience"));

  document.getElementById("dining-exp-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const mode = document.getElementById("de-mode").value;
    const guestName = document.getElementById("de-guest").value.trim();
    const target = document.getElementById("de-target").value;
    const date = document.getElementById("de-date").value;
    const guests = document.getElementById("de-guests").value;
    const status = document.getElementById("de-status").value;
    const notes = document.getElementById("de-notes").value.trim();

    if (mode === "dining") {
      const time = document.getElementById("de-time").value.trim() || "7:30 PM";
      window.TRHStore.addDiningReservation({ guestName, venue: target, date, time, guests, status, notes }, "Admin Console");
      window.showToast(`Table reservation added for ${guestName}.`, "success");
    } else {
      const email = document.getElementById("de-email").value.trim();
      window.TRHStore.addExperienceInquiry({ guestName, email, experience: target, date, guests, status, notes }, "Admin Console");
      window.showToast(`Experience inquiry logged for ${guestName}.`, "success");
    }

    closeModal("dining-exp-modal");
    e.target.reset();
    renderAll();
  });

  /* --------------------------------------------------------------------------
     5. CONCIERGE INBOX & GAZETTE SUBSCRIBERS
     -------------------------------------------------------------------------- */
  function renderInboxAndSubscribers(storeState) {
    const inboxContainer = document.getElementById("inbox-messages-list");
    const subsContainer = document.getElementById("subscribers-list");
    const subsCountEl = document.getElementById("subscribers-count-text");
    const q = state.searchQuery;

    if (inboxContainer) {
      let messages = storeState.contactMessages;
      if (state.inboxFilter !== "all") {
        messages = messages.filter(m => m.status === state.inboxFilter);
      }
      if (q) {
        messages = messages.filter(m =>
          m.name.toLowerCase().includes(q) ||
          m.subject.toLowerCase().includes(q) ||
          m.message.toLowerCase().includes(q)
        );
      }

      inboxContainer.innerHTML = messages.length === 0
        ? `<div style="padding: 2.5rem; text-align: center; color: var(--color-charcoal-muted);">No concierge messages match this filter.</div>`
        : messages.map(msg => `
          <article class="message-card ${msg.status === "Unread" ? "unread" : ""}" data-msg-id="${escapeHtml(msg.id)}">
            <div class="message-card-head">
              <div>
                <span class="table-primary-text">${escapeHtml(msg.subject)}</span>
                <span class="table-sub-text">${escapeHtml(msg.name)} &bull; ${escapeHtml(msg.email)}${msg.phone ? " &bull; " + escapeHtml(msg.phone) : ""} &bull; ${formatRelativeTime(msg.createdAt)}</span>
              </div>
              <span class="status-pill ${statusClass(msg.status)}">${escapeHtml(msg.status)}</span>
            </div>
            <p class="message-card-body" style="margin: 0;">${escapeHtml(msg.message)}</p>
            ${msg.conciergeNote ? `<div class="message-note-box"><strong>Concierge Response Note:</strong> ${escapeHtml(msg.conciergeNote)}</div>` : ""}
            <div class="table-actions" style="margin-top: 0.25rem;">
              <button type="button" class="icon-action-btn msg-reply-btn">Respond / Note</button>
              ${msg.status === "Unread" ? `<button type="button" class="icon-action-btn msg-mark-read-btn">Mark Read</button>` : ""}
              <button type="button" class="icon-action-btn danger msg-delete-btn">Delete</button>
            </div>
          </article>
        `).join("");

      inboxContainer.querySelectorAll(".msg-reply-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const id = e.target.closest(".message-card")?.dataset.msgId;
          const msg = window.TRHStore.getState().contactMessages.find(m => m.id === id);
          if (msg) openInboxReplyModal(msg);
        });
      });

      inboxContainer.querySelectorAll(".msg-mark-read-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const id = e.target.closest(".message-card")?.dataset.msgId;
          if (!id) return;
          window.TRHStore.updateContactMessage(id, { status: "Read" });
          window.showToast("Message marked as read.", "success");
          renderAll();
        });
      });

      inboxContainer.querySelectorAll(".msg-delete-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          const id = e.target.closest(".message-card")?.dataset.msgId;
          if (!id) return;
          window.TRHStore.deleteContactMessage(id);
          window.showToast("Message deleted.", "success");
          renderAll();
        });
      });
    }

    if (subsCountEl) subsCountEl.textContent = String(storeState.subscribers.length);
    if (subsContainer) {
      subsContainer.innerHTML = storeState.subscribers.length === 0
        ? `<p class="table-sub-text">No Gazette subscribers yet.</p>`
        : storeState.subscribers.map(sub => `
          <div class="activity-item" style="justify-content: space-between; align-items: center;">
            <div>
              <strong style="font-size: 0.85rem; color: var(--color-primary); display: block;">${escapeHtml(sub.email)}</strong>
              <span class="table-sub-text">Subscribed ${formatRelativeTime(sub.subscribedAt)}</span>
            </div>
            <button type="button" class="icon-action-btn danger sub-delete-btn" data-sub-id="${escapeHtml(sub.id)}" title="Remove Subscriber">&times;</button>
          </div>
        `).join("");

      subsContainer.querySelectorAll(".sub-delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          window.TRHStore.deleteSubscriber(btn.dataset.subId);
          window.showToast("Subscriber removed.", "success");
          renderAll();
        });
      });
    }
  }

  document.querySelectorAll("#inbox-filter-pills .filter-pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#inbox-filter-pills .filter-pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.inboxFilter = btn.dataset.inboxStatus;
      renderInboxAndSubscribers(window.TRHStore.getState());
    });
  });

  function openInboxReplyModal(msg) {
    const content = document.getElementById("inbox-modal-content");
    if (!content) return;

    content.innerHTML = `
      <div style="background-color: var(--color-ivory); padding: 1.1rem; border-radius: var(--radius-sm); border: 1px solid var(--color-beige); margin-bottom: 1.25rem;">
        <strong style="color: var(--color-primary); display: block; margin-bottom: 0.25rem;">${escapeHtml(msg.subject)}</strong>
        <span class="table-sub-text" style="margin-bottom: 0.65rem;">From ${escapeHtml(msg.name)} (${escapeHtml(msg.email)})</span>
        <p style="font-size: 0.9rem; color: var(--color-charcoal); margin: 0;">${escapeHtml(msg.message)}</p>
      </div>
      <form id="inbox-reply-form">
        <div class="form-group">
          <label class="form-label" for="inbox-reply-note">Concierge Response / Action Note</label>
          <textarea id="inbox-reply-note" class="form-control" placeholder="Record reply summary or follow-up instructions..." required>${escapeHtml(msg.conciergeNote || "")}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="inbox-reply-status">Status</label>
          <select id="inbox-reply-status" class="form-control">
            <option value="Replied" selected>Replied</option>
            <option value="Read">Read</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">Save Concierge Response</button>
      </form>
    `;

    openModal("inbox-detail-modal");

    document.getElementById("inbox-reply-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = document.getElementById("inbox-reply-note").value.trim();
      const status = document.getElementById("inbox-reply-status").value;
      window.TRHStore.updateContactMessage(msg.id, { conciergeNote: note, status });
      closeModal("inbox-detail-modal");
      window.showToast(`Concierge note saved for ${msg.name}.`, "success");
      renderAll();
    });
  }

  document.getElementById("admin-add-subscriber-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("admin-subscriber-email");
    const email = input?.value.trim();
    if (!email) return;
    window.TRHStore.addSubscriber(email, "Admin Console");
    input.value = "";
    window.showToast(`Added ${email} to The Royal Haven Gazette.`, "success");
    renderAll();
  });

  /* --------------------------------------------------------------------------
     6. EXPORTS, RESET & LOCK SCREEN
     -------------------------------------------------------------------------- */
  function triggerDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportReservationsCSV() {
    const rows = window.TRHStore.getState().reservations;
    const headers = ["Reference", "Guest Name", "Email", "Phone", "Suite", "Check-In", "Check-Out", "Nights", "Total NGN", "Status"];
    const csvLines = [headers.join(",")];
    rows.forEach(r => {
      const cells = [
        r.referenceCode,
        r.guestName,
        r.guestEmail,
        r.guestPhone,
        r.roomName,
        r.checkin,
        r.checkout,
        r.nights,
        r.grandTotalValue,
        r.status
      ].map(v => `"${String(v ?? "").replace(/"/g, '""')}"`);
      csvLines.push(cells.join(","));
    });
    triggerDownload("royal-haven-reservations.csv", csvLines.join("\n"), "text/csv;charset=utf-8");
    window.showToast("Exported reservations CSV.", "success");
  }

  document.getElementById("export-reservations-csv-btn")?.addEventListener("click", exportReservationsCSV);
  document.getElementById("settings-export-csv-btn")?.addEventListener("click", exportReservationsCSV);

  document.getElementById("export-subscribers-btn")?.addEventListener("click", () => {
    const subs = window.TRHStore.getState().subscribers;
    const lines = ["Email,SubscribedAt", ...subs.map(s => `"${s.email}","${s.subscribedAt}"`)];
    triggerDownload("royal-haven-gazette-subscribers.csv", lines.join("\n"), "text/csv;charset=utf-8");
    window.showToast("Exported Gazette subscribers CSV.", "success");
  });

  document.getElementById("export-json-btn")?.addEventListener("click", () => {
    const data = window.TRHStore.getState();
    triggerDownload("royal-haven-operations-snapshot.json", JSON.stringify(data, null, 2), "application/json");
    window.showToast("Downloaded full JSON snapshot.", "success");
  });

  document.getElementById("reset-demo-data-btn")?.addEventListener("click", () => {
    window.TRHStore.resetDemoData();
    window.showToast("All demonstration records restored to initial state.", "success");
    renderAll();
  });

  /* --------------------------------------------------------------------------
     7. ADMIN TEAM & GMAIL INVITES + MY PROFILE
     -------------------------------------------------------------------------- */
  function renderAdminUsers(storeState) {
    const tbody = document.getElementById("admins-tbody");
    if (!tbody) return;

    const current = window.TRHStore.getSession() || activeSession;
    const q = state.searchQuery;
    let users = storeState.adminUsers || [];

    if (q) {
      users = users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.title || "").toLowerCase().includes(q)
      );
    }

    tbody.innerHTML = users.length === 0
      ? `<tr><td colspan="6" style="text-align:center; padding:2rem;">No admin accounts match your search.</td></tr>`
      : users.map(user => {
          const isSelf = current && (current.id === user.id || current.email.toLowerCase() === user.email.toLowerCase());
          const roleLabel = user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Executive";
          const statusCls = user.status === "Suspended" ? "status-cancelled" : "status-confirmed";
          return `
            <tr data-admin-id="${escapeHtml(user.id)}">
              <td>
                <div style="display:flex;align-items:center;gap:0.7rem;">
                  <div class="admin-operator-avatar" style="width:32px;height:32px;font-size:0.82rem;">${escapeHtml(getInitials(user.name))}</div>
                  <div>
                    <span class="table-primary-text">
                      ${escapeHtml(user.name)}
                      ${isSelf ? `<span class="room-custom-tag">You</span>` : ""}
                    </span>
                    <span class="table-sub-text">${escapeHtml(user.phone || "No phone set")}</span>
                  </div>
                </div>
              </td>
              <td><strong>${escapeHtml(user.email)}</strong></td>
              <td>
                <span class="table-primary-text">${escapeHtml(user.title || "Administrator")}</span>
                <span class="table-sub-text">${escapeHtml(roleLabel)} Division</span>
              </td>
              <td><span class="status-pill ${statusCls}">${escapeHtml(user.status || "Active")}</span></td>
              <td>
                <span class="table-sub-text">${escapeHtml(user.createdBy || "System")}</span>
                <span class="table-sub-text">${formatRelativeTime(user.updatedAt || user.createdAt)}</span>
              </td>
              <td>
                <div class="table-actions">
                  <button type="button" class="icon-action-btn admin-edit-btn">Edit</button>
                  ${!isSelf ? `
                    <button type="button" class="icon-action-btn admin-toggle-status-btn">
                      ${user.status === "Suspended" ? "Activate" : "Suspend"}
                    </button>
                    <button type="button" class="icon-action-btn danger admin-delete-btn" title="Remove Admin">&times;</button>
                  ` : `<button type="button" class="icon-action-btn admin-go-profile-btn">My Profile</button>`}
                </div>
              </td>
            </tr>
          `;
        }).join("");

    tbody.querySelectorAll(".admin-edit-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("tr")?.dataset.adminId;
        const user = window.TRHStore.getAdminById(id);
        if (user) openAdminUserModal(user);
      });
    });

    tbody.querySelectorAll(".admin-go-profile-btn").forEach(btn => {
      btn.addEventListener("click", () => switchView("profile"));
    });

    tbody.querySelectorAll(".admin-toggle-status-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("tr")?.dataset.adminId;
        const user = window.TRHStore.getAdminById(id);
        if (!user) return;
        const nextStatus = user.status === "Suspended" ? "Active" : "Suspended";
        const res = window.TRHStore.updateAdminUser(id, { status: nextStatus }, getActorName());
        if (!res.ok) {
          window.showToast(res.error, "error");
          return;
        }
        window.showToast(`${user.name} is now ${nextStatus}.`, "success");
        renderAll();
      });
    });

    tbody.querySelectorAll(".admin-delete-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.closest("tr")?.dataset.adminId;
        const user = window.TRHStore.getAdminById(id);
        if (!user) return;
        if (!window.confirm(`Revoke admin access for ${user.name} (${user.email})?`)) return;
        const res = window.TRHStore.deleteAdminUser(id, getActorName());
        if (!res.ok) {
          window.showToast(res.error, "error");
          return;
        }
        window.showToast(`Removed admin access for ${user.email}.`, "success");
        renderAll();
      });
    });
  }

  function openAdminUserModal(user = null) {
    const form = document.getElementById("admin-user-form");
    const editIdEl = document.getElementById("adm-edit-id");
    const kickerEl = document.getElementById("admin-user-modal-kicker");
    const titleEl = document.getElementById("admin-user-modal-title");
    const submitBtn = document.getElementById("adm-submit-btn");
    const passLabel = document.getElementById("adm-passcode-label");
    const passHint = document.getElementById("adm-passcode-hint");
    const passInput = document.getElementById("adm-passcode");
    if (!form) return;

    form.reset();
    if (user) {
      editIdEl.value = user.id;
      kickerEl.textContent = "Update Administrator";
      titleEl.textContent = `Edit ${user.name}`;
      submitBtn.textContent = "Save Admin Changes";
      passLabel.textContent = "Reset Login Password (leave blank to keep current)";
      passHint.textContent = "Enter a new password (min 6 chars) only if you want to reset their login password.";
      passInput.required = false;

      document.getElementById("adm-name").value = user.name || "";
      document.getElementById("adm-email").value = user.email || "";
      document.getElementById("adm-role").value = user.role || "executive";
      document.getElementById("adm-title").value = user.title || "";
      document.getElementById("adm-phone").value = user.phone || "";
      document.getElementById("adm-status").value = user.status || "Active";
      document.getElementById("adm-bio").value = user.bio || "";
    } else {
      editIdEl.value = "";
      kickerEl.textContent = "Create New Administrator";
      titleEl.textContent = "Make Another Person an Admin";
      submitBtn.textContent = "Create Admin Profile";
      passLabel.textContent = "Initial Login Password (min 6 chars) *";
      passHint.textContent = "The new admin can sign in with their Gmail and this password, then edit their own profile and password.";
      passInput.required = true;
      passInput.value = generateStrongPasscode();
    }

    openModal("admin-user-modal");
  }

  function generateStrongPasscode() {
    const words = ["Royal", "Haven", "Crown", "Lagos", "Suite", "Villa"];
    const w = words[Math.floor(Math.random() * words.length)];
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${w}${num}!`;
  }

  document.getElementById("open-invite-admin-btn")?.addEventListener("click", () => openAdminUserModal(null));
  document.getElementById("adm-gen-pass-btn")?.addEventListener("click", () => {
    const passInput = document.getElementById("adm-passcode");
    if (passInput) passInput.value = generateStrongPasscode();
  });

  document.getElementById("admin-user-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("adm-edit-id").value.trim();
    const name = document.getElementById("adm-name").value.trim();
    const email = document.getElementById("adm-email").value.trim();
    const role = document.getElementById("adm-role").value;
    const title = document.getElementById("adm-title").value.trim();
    const passcode = document.getElementById("adm-passcode").value;
    const phone = document.getElementById("adm-phone").value.trim();
    const status = document.getElementById("adm-status").value;
    const bio = document.getElementById("adm-bio").value.trim();

    if (editId) {
      const updates = { name, email, role, title, phone, status, bio };
      if (passcode && passcode.trim().length > 0) {
        updates.passcode = passcode.trim();
      }
      const res = window.TRHStore.updateAdminUser(editId, updates, getActorName());
      if (!res.ok) {
        window.showToast(res.error, "error");
        return;
      }
      closeModal("admin-user-modal");
      window.showToast(`Updated admin profile for ${res.user.name}.`, "success");
      renderAll();
    } else {
      const res = window.TRHStore.createAdminUser({
        name,
        email,
        role,
        title,
        passcode: passcode.trim(),
        phone,
        bio
      }, getActorName());

      if (!res.ok) {
        window.showToast(res.error, "error");
        return;
      }

      closeModal("admin-user-modal");
      const banner = document.getElementById("new-admin-credentials-banner");
      if (banner) {
        banner.style.display = "block";
        banner.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
            <div>
              <strong style="color:var(--color-primary);display:block;margin-bottom:0.2rem;">
                Admin Profile Created for ${escapeHtml(res.user.name)}
              </strong>
              <span style="font-size:0.84rem;color:var(--color-charcoal);">
                Login Gmail/Email: <code>${escapeHtml(res.user.email)}</code> &bull;
                Temporary Password: <code>${escapeHtml(res.user.passcode)}</code>
              </span>
            </div>
            <div style="display:flex;gap:0.5rem;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" id="copy-new-admin-creds-btn">Copy Login Info</button>
              <button type="button" class="icon-action-btn" id="dismiss-new-admin-banner-btn">&times;</button>
            </div>
          </div>
        `;
        document.getElementById("copy-new-admin-creds-btn")?.addEventListener("click", () => {
          const text = `Royal Haven Admin Portal (${window.location.origin}/admin-login.html)\nEmail: ${res.user.email}\nPassword: ${res.user.passcode}`;
          navigator.clipboard?.writeText(text).then(() => {
            window.showToast("Copied new admin login credentials to clipboard.", "success");
          }).catch(() => {
            window.showToast(`Email: ${res.user.email} | Password: ${res.user.passcode}`, "success", 5000);
          });
        });
        document.getElementById("dismiss-new-admin-banner-btn")?.addEventListener("click", () => {
          banner.style.display = "none";
        });
      }

      window.showToast(`Admin profile created for ${res.user.email}!`, "success", 4000);
      renderAll();
    }
  });

  function renderMyProfile() {
    const session = window.TRHStore.getSession() || activeSession;
    if (!session) return;
    const live = window.TRHStore.getAdminById(session.id) || window.TRHStore.getAdminByEmail(session.email) || session;

    const avatarEl = document.getElementById("profile-hero-avatar");
    const heroNameEl = document.getElementById("profile-hero-name");
    const heroMetaEl = document.getElementById("profile-hero-meta");
    const heroStatusEl = document.getElementById("profile-hero-status");

    if (avatarEl) avatarEl.textContent = getInitials(live.name);
    if (heroNameEl) heroNameEl.textContent = live.name;
    if (heroMetaEl) heroMetaEl.textContent = `${live.email} • ${live.title || live.role}`;
    if (heroStatusEl) heroStatusEl.textContent = live.status || "Active";

    // Only populate inputs when not actively focused so typing isn't overwritten
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && document.activeElement !== el) el.value = val ?? "";
    };

    setVal("prof-name", live.name);
    setVal("prof-email", live.email);
    setVal("prof-role", live.role || "executive");
    setVal("prof-title", live.title || "");
    setVal("prof-phone", live.phone || "");
    setVal("prof-location", live.location || "Victoria Island, Lagos");
    setVal("prof-bio", live.bio || "");
    setVal("prof-console-pin", window.TRHStore.getConsolePin());
  }

  document.getElementById("sidebar-profile-trigger")?.addEventListener("click", () => switchView("profile"));

  document.getElementById("my-profile-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const session = window.TRHStore.getSession() || activeSession;
    const live = window.TRHStore.getAdminById(session?.id) || window.TRHStore.getAdminByEmail(session?.email);
    if (!live) return;

    const res = window.TRHStore.updateAdminUser(live.id, {
      name: document.getElementById("prof-name").value.trim(),
      email: document.getElementById("prof-email").value.trim(),
      role: document.getElementById("prof-role").value,
      title: document.getElementById("prof-title").value.trim(),
      phone: document.getElementById("prof-phone").value.trim(),
      location: document.getElementById("prof-location").value.trim(),
      bio: document.getElementById("prof-bio").value.trim()
    }, live.name);

    if (!res.ok) {
      window.showToast(res.error, "error");
      return;
    }

    activeSession = window.TRHStore.getSession();
    window.showToast("Your admin profile has been updated.", "success");
    renderAll();
  });

  document.getElementById("my-password-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const session = window.TRHStore.getSession() || activeSession;
    const live = window.TRHStore.getAdminById(session?.id) || window.TRHStore.getAdminByEmail(session?.email);
    if (!live) return;

    const currentPass = document.getElementById("prof-current-pass").value;
    const newPass = document.getElementById("prof-new-pass").value;
    const confirmPass = document.getElementById("prof-confirm-pass").value;

    if (currentPass !== live.passcode) {
      window.showToast("Current login password is incorrect.", "error");
      return;
    }
    if (newPass.length < 6) {
      window.showToast("New password must be at least 6 characters.", "error");
      return;
    }
    if (newPass !== confirmPass) {
      window.showToast("New password and confirmation do not match.", "error");
      return;
    }

    const res = window.TRHStore.updateAdminUser(live.id, { passcode: newPass }, live.name);
    if (!res.ok) {
      window.showToast(res.error, "error");
      return;
    }

    e.target.reset();
    window.showToast("Login password updated! Use your new password next time you sign in.", "success", 4500);
    renderAll();
  });

  document.getElementById("console-pin-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const pin = document.getElementById("prof-console-pin").value.trim();
    const res = window.TRHStore.setConsolePin(pin, getActorName());
    if (!res.ok) {
      window.showToast(res.error, "error");
      return;
    }
    window.showToast(`Console lock screen PIN updated to ${res.pin}.`, "success");
    renderAll();
  });

  document.getElementById("mail-config-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const senderName = document.getElementById("mail-sender-name").value.trim();
    const replyTo = document.getElementById("mail-reply-to").value.trim();
    const webhookUrl = document.getElementById("mail-webhook-url").value.trim();
    window.TRHStore.setMailConfig({ senderName, replyTo, webhookUrl }, getActorName());
    window.showToast("Email receipt delivery settings saved.", "success");
    renderAll();
  });

  document.querySelectorAll(".toggle-pw-vis").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPw = input.type === "password";
      input.type = isPw ? "text" : "password";
      btn.textContent = isPw ? "Hide" : "Show";
    });
  });

  document.getElementById("admin-signout-btn")?.addEventListener("click", () => {
    window.TRHStore.clearSession();
    window.showToast("Signed out of Executive Console.", "success", 1800);
    setTimeout(() => {
      window.location.href = "admin-login.html";
    }, 450);
  });

  // Lock Screen Controls
  const lockScreen = document.getElementById("admin-lock-screen");
  const unlockForm = document.getElementById("admin-unlock-form");
  const pinInput = document.getElementById("admin-pin-input");

  document.getElementById("lock-console-btn")?.addEventListener("click", () => {
    if (!lockScreen) return;
    lockScreen.classList.add("active");
    lockScreen.setAttribute("aria-hidden", "false");
    if (pinInput) {
      pinInput.value = "";
      pinInput.closest(".form-group")?.classList.remove("has-error");
      pinInput.focus();
    }
  });

  function unlockConsole() {
    if (!lockScreen) return;
    lockScreen.classList.remove("active");
    lockScreen.setAttribute("aria-hidden", "true");
    window.showToast("Executive Console unlocked.", "success");
  }

  unlockForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const activePin = window.TRHStore.getConsolePin();
    if (pinInput?.value.trim() === activePin) {
      unlockConsole();
    } else {
      pinInput?.closest(".form-group")?.classList.add("has-error");
    }
  });

  document.getElementById("quick-demo-unlock-btn")?.addEventListener("click", unlockConsole);

  // Initialize
  syncOperatorUI();
  setupNewReservationModal();
  renderAll();
}
