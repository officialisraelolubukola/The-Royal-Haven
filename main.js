/**
 * THE ROYAL HAVEN — LUXURY HOTEL & RESIDENCES
 * Main Site JavaScript (Navigation, Splash Screen, Gallery Lightbox, Utilities)
 */

document.addEventListener("DOMContentLoaded", () => {
  initSplashScreen();
  initMobileNav();
  initStickyHeader();
  initBackToTop();
  initNewsletter();
  initFaqAccordion();
  initGalleryLightbox();
  highlightActiveNav();
  setupImageFallbacks();
});

/* --------------------------------------------------------------------------
   0. LUXURY SPLASH SCREEN CONTROLLER
   -------------------------------------------------------------------------- */
function initSplashScreen() {
  const splash = document.getElementById("royal-splash-screen");
  if (!splash) return;

  const progressBar = document.getElementById("splash-progress-bar");
  const percentText = document.getElementById("splash-percent-text");
  const statusText = document.getElementById("splash-status-text");
  const enterBtn = document.getElementById("splash-enter-btn");
  const replayBtns = document.querySelectorAll("[data-replay-splash]");

  const urlParams = new URLSearchParams(window.location.search);
  const forceSplash = urlParams.get("splash") === "1";
  const alreadySeen = sessionStorage.getItem("trh_splash_seen") === "true";

  // Attach replay triggers (e.g., footer "Replay Welcome Intro")
  replayBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      sessionStorage.removeItem("trh_splash_seen");
      window.scrollTo({ top: 0, behavior: "smooth" });
      runSplashSequence();
    });
  });

  if (alreadySeen && !forceSplash) {
    splash.style.display = "none";
    return;
  }

  let progressTimer = null;
  let autoCloseTimer = null;

  function dismissSplash() {
    if (progressTimer) clearInterval(progressTimer);
    if (autoCloseTimer) clearTimeout(autoCloseTimer);
    sessionStorage.setItem("trh_splash_seen", "true");
    splash.classList.add("is-leaving");
    document.body.style.overflow = "";

    setTimeout(() => {
      splash.style.display = "none";
    }, 900);
  }

  function runSplashSequence() {
    splash.style.display = "flex";
    splash.classList.remove("is-leaving");
    document.body.style.overflow = "hidden";

    if (progressBar) progressBar.style.width = "0%";
    if (percentText) percentText.textContent = "0%";
    if (statusText) statusText.textContent = "Preparing Your Sanctuary";

    let progress = 0;
    const statusMilestones = [
      { at: 0, text: "Preparing Your Sanctuary" },
      { at: 35, text: "Curating Suite Appointments" },
      { at: 72, text: "Opening The Royal Haven" },
      { at: 95, text: "Welcome Home" }
    ];

    progressTimer = setInterval(() => {
      progress = Math.min(100, progress + 4);
      if (progressBar) progressBar.style.width = `${progress}%`;
      if (percentText) percentText.textContent = `${progress}%`;

      for (let i = statusMilestones.length - 1; i >= 0; i--) {
        if (progress >= statusMilestones[i].at) {
          if (statusText) statusText.textContent = statusMilestones[i].text;
          break;
        }
      }

      if (progress >= 100) {
        clearInterval(progressTimer);
        autoCloseTimer = setTimeout(dismissSplash, 550);
      }
    }, 85);
  }

  enterBtn?.addEventListener("click", dismissSplash);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && splash.style.display !== "none" && !splash.classList.contains("is-leaving")) {
      dismissSplash();
    }
  });

  runSplashSequence();
}

/* --------------------------------------------------------------------------
   1. MOBILE NAVIGATION & DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const drawer = document.querySelector(".mobile-nav-drawer");
  const overlay = document.querySelector(".mobile-nav-overlay");
  const drawerLinks = document.querySelectorAll(".mobile-nav-drawer .nav-link");

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    toggleBtn.classList.add("open");
    drawer.classList.add("open");
    if (overlay) overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    toggleBtn.classList.remove("open");
    drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", () => {
    if (drawer.classList.contains("open")) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (overlay) {
    overlay.addEventListener("click", closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   2. STICKY HEADER SCROLL EFFECT
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   3. BACK TO TOP BUTTON
   -------------------------------------------------------------------------- */
function initBackToTop() {
  if (document.body.classList.contains("no-back-to-top")) return;

  let backBtn = document.querySelector(".back-to-top-btn");

  if (!backBtn) {
    backBtn = document.createElement("button");
    backBtn.className = "back-to-top-btn";
    backBtn.setAttribute("aria-label", "Back to top");
    backBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    `;
    document.body.appendChild(backBtn);
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      backBtn.classList.add("visible");
    } else {
      backBtn.classList.remove("visible");
    }
  }, { passive: true });

  backBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* --------------------------------------------------------------------------
   4. TOAST NOTIFICATION UTILITY
   -------------------------------------------------------------------------- */
function showToast(message, type = "success", duration = 4000) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast-msg toast-${type}`;
  
  const iconMarkup = type === "success" 
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C5A46D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A8332A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

  toast.innerHTML = `
    ${iconMarkup}
    <div>${message}</div>
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, duration);
}

window.showToast = showToast;

/* --------------------------------------------------------------------------
   5. NEWSLETTER SUBSCRIPTION FORMS
   -------------------------------------------------------------------------- */
function initNewsletter() {
  const forms = document.querySelectorAll(".newsletter-form");
  forms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      if (!input) return;

      const email = input.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!email || !emailRegex.test(email)) {
        showToast("Please enter a valid email address.", "error");
        input.focus();
        return;
      }

      if (window.TRHStore) {
        window.TRHStore.addSubscriber(email, "Website Newsletter");
      }
      showToast("Thank you for subscribing to The Royal Haven Gazette.", "success");
      form.reset();
    });
  });
}

/* --------------------------------------------------------------------------
   6. FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const header = item.querySelector(".faq-header");
    if (!header) return;

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      faqItems.forEach(other => {
        if (other !== item) other.classList.remove("active");
      });

      if (isActive) {
        item.classList.remove("active");
      } else {
        item.classList.add("active");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. ACTIVE NAV LINK HIGHLIGHTER
   -------------------------------------------------------------------------- */
function highlightActiveNav() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".main-nav .nav-link, .mobile-nav-links .nav-link");

  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return;

    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.classList.add("active");
    } else if (currentPath === "room-details.html" && href === "rooms.html") {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/* --------------------------------------------------------------------------
   8. IMAGE FALLBACK UTILITY
   -------------------------------------------------------------------------- */
function setupImageFallbacks() {
  const fallbackImg = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80";
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      if (!img.getAttribute("data-fallback-tried")) {
        img.setAttribute("data-fallback-tried", "true");
        img.src = fallbackImg;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. GALLERY FILTERING & LIGHTBOX VIEWER
   -------------------------------------------------------------------------- */
function initGalleryLightbox() {
  const filterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  let activeIndex = 0;
  let visibleItems = [...galleryItems];

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.dataset.filter;

        galleryItems.forEach(item => {
          const itemCat = item.dataset.category;
          if (category === "all" || itemCat === category) {
            item.style.display = "block";
          } else {
            item.style.display = "none";
          }
        });

        visibleItems = galleryItems.filter(item => item.style.display !== "none");
      });
    });
  }

  let lightbox = document.getElementById("gallery-lightbox-modal");
  if (!lightbox && galleryItems.length > 0) {
    lightbox = document.createElement("div");
    lightbox.id = "gallery-lightbox-modal";
    lightbox.className = "lightbox-modal";
    lightbox.innerHTML = `
      <div class="lightbox-content-box" role="dialog" aria-modal="true" aria-label="Image Preview">
        <button class="lightbox-close-btn" id="lightbox-close" aria-label="Close Preview">&times;</button>
        <button class="lightbox-nav-btn lightbox-prev" id="lightbox-prev" aria-label="Previous Image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="lightbox-img-wrap">
          <img id="lightbox-img" src="" alt="The Royal Haven Gallery Preview">
        </div>
        <button class="lightbox-nav-btn lightbox-next" id="lightbox-next" aria-label="Next Image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <div class="lightbox-caption-bar">
          <h4 id="lightbox-title"></h4>
          <p id="lightbox-category"></p>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCat = document.getElementById("lightbox-category");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  function showLightbox(index) {
    if (!lightbox || visibleItems.length === 0) return;
    activeIndex = (index + visibleItems.length) % visibleItems.length;
    const targetItem = visibleItems[activeIndex];

    const imgSrc = targetItem.dataset.full || targetItem.querySelector("img").src;
    const title = targetItem.dataset.title || targetItem.querySelector(".gallery-caption")?.textContent || "The Royal Haven";
    const category = targetItem.dataset.category || "Hospitality";

    if (lightboxImg) lightboxImg.src = imgSrc;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCat) lightboxCat.textContent = `Category: ${category.toUpperCase()}`;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      const idx = visibleItems.indexOf(item);
      if (idx !== -1) {
        showLightbox(idx);
      }
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => showLightbox(activeIndex - 1));
  nextBtn?.addEventListener("click", () => showLightbox(activeIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(activeIndex - 1);
    if (e.key === "ArrowRight") showLightbox(activeIndex + 1);
  });
}
