/* =========================================================
   CANDEUR KUKATPALLY — SCRIPT
   ========================================================= */
async function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = url;

    script.defer = true;

    script.onload = resolve;

    script.onerror = reject;

    document.body.appendChild(script);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- AOS ---------- */
  if (window.AOS) {
    (async () => {
      await loadScript("https://unpkg.com/aos@2.3.1/dist/aos.js");

      AOS.init({
        duration: 800,

        once: true,
      });
    })();
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById("siteHeader");
  const onScrollHeader = () => {
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Skyline Thread: scroll progress + active notch ---------- */
  const fillPath = document.querySelector(".skyline-thread__fill");
  const mobileFill = document.querySelector(".skyline-thread-mobile__fill");
  const notches = document.querySelectorAll(".notch");
  const sections = Array.from(notches)
    .map(n => document.querySelector(n.dataset.target))
    .filter(Boolean);

  function updateSkylineThread() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (fillPath) {
      const total = 900;
      fillPath.style.strokeDashoffset = String(total - total * progress);
    }
    if (mobileFill) {
      mobileFill.style.width = progress * 100 + "%";
    }

    // active notch = section nearest viewport center
    let activeIndex = 0;
    let closest = Infinity;
    sections.forEach((sec, i) => {
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const dist = Math.abs(rect.top);
      if (rect.top < window.innerHeight * 0.6 && dist < closest) {
        closest = dist;
        activeIndex = i;
      }
    });
    notches.forEach((n, i) => n.classList.toggle("is-active", i === activeIndex));
  }
  updateSkylineThread();
  window.addEventListener("scroll", updateSkylineThread, { passive: true });
  window.addEventListener("resize", updateSkylineThread);

  notches.forEach(n => {
    n.addEventListener("click", () => {
      const target = document.querySelector(n.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---------- GSAP hero entrance ---------- */
  const hero = document.querySelector(".hero");

  const observer = new IntersectionObserver(async entries => {
    if (entries[0].isIntersecting) {
      await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js");

      await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js");

      initGSAP();

      observer.disconnect();
    }
  });

  observer.observe(hero);

  /* ---------- Swiper: Gallery (mobile) ---------- */
  if (window.Swiper) {
    new Swiper(".gallerySwiper", {
      slidesPerView: 1.15,
      spaceBetween: 14,
      pagination: { el: ".gallerySwiper .swiper-pagination", clickable: true },
    });

    new Swiper(".testimonialSwiper", {
      slidesPerView: 1,
      spaceBetween: 24,
      autoHeight: true,
      pagination: { el: ".testimonialSwiper .swiper-pagination", clickable: true },
      autoplay: { delay: 6000, disableOnInteraction: false },
    });
  }

  /* ---------- Gallery Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const galleryItems = document.querySelectorAll("[data-lightbox]");
  const lightboxClose = document.querySelector(".lightbox__close");

  galleryItems.forEach(item => {
    item.addEventListener("click", () => {
      lightbox.classList.add("is-open");
    });
  });
  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => lightbox.classList.remove("is-open"));
  }
  lightbox &&
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) lightbox.classList.remove("is-open");
    });
  document.querySelector(".lightbox__nav--next")?.addEventListener("click", () => {
    // hook: advance to next gallery image once real image set is provided
  });
  document.querySelector(".lightbox__nav--prev")?.addEventListener("click", () => {
    // hook: go to previous gallery image once real image set is provided
  });

  /* =========================================================
     ENQUIRY POPUP LOGIC
     ========================================================= */
  const popupOverlay = document.getElementById("popupOverlay");
  const popupClose = document.getElementById("popupClose");
  const thankYouOverlay = document.getElementById("thankYouOverlay");
  const thankYouClose = document.getElementById("thankYouClose");
  const thankYouOk = document.getElementById("thankYouOk");
  const enquiryForm = document.getElementById("enquiryForm");

  let popupShownOnce = false;

  function openPopup(isBrochure) {
    popupOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (isBrochure) {
      enquiryForm.dataset.intent = "brochure";
    } else {
      enquiryForm.dataset.intent = "enquiry";
    }
    popupShownOnce = true;
  }

  function closePopup() {
    popupOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function openThankYou() {
    thankYouOverlay.classList.add("is-open");
  }
  function closeThankYou() {
    thankYouOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-popup]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      openPopup(btn.hasAttribute("data-brochure"));
    });
  });
  popupClose.addEventListener("click", closePopup);
  popupOverlay.addEventListener("click", e => {
    if (e.target === popupOverlay) closePopup();
  });

  thankYouClose.addEventListener("click", closeThankYou);
  thankYouOk.addEventListener("click", closeThankYou);
  thankYouOverlay.addEventListener("click", e => {
    if (e.target === thankYouOverlay) closeThankYou();
  });

  /* Auto popup after 8 seconds (only if not already shown) */
  setTimeout(() => {
    if (!popupShownOnce) openPopup(false);
  }, 8000);

  /* Exit intent popup (desktop only) */
  let exitIntentFired = false;
  document.addEventListener("mouseout", e => {
    if (exitIntentFired || popupShownOnce) return;
    if (!e.relatedTarget && e.clientY < 10) {
      exitIntentFired = true;
      openPopup(false);
    }
  });

  /* =========================================================
     TRACKING PARAMETER CAPTURE (UTM / GCLID / FBCLID)
     ========================================================= */
  function getParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || "";
  }

  function detectDevice() {
    const ua = navigator.userAgent;
    if (/tablet|ipad/i.test(ua)) return "Tablet";
    if (/mobile|android|iphone/i.test(ua)) return "Mobile";
    return "Desktop";
  }

  function detectBrowser() {
    const ua = navigator.userAgent;
    if (ua.includes("Edg")) return "Edge";
    if (ua.includes("Chrome")) return "Chrome";
    if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
    if (ua.includes("Firefox")) return "Firefox";
    return "Other";
  }

  function populateHiddenFields() {
    document.getElementById("utm_source").value = getParam("utm_source");
    document.getElementById("utm_medium").value = getParam("utm_medium");
    document.getElementById("utm_campaign").value = getParam("utm_campaign");
    document.getElementById("utm_term").value = getParam("utm_term");
    document.getElementById("utm_content").value = getParam("utm_content");
    document.getElementById("gclid").value = getParam("gclid");
    document.getElementById("fbclid").value = getParam("fbclid");
    document.getElementById("landing_page_url").value = window.location.href;
    document.getElementById("timestamp").value = new Date().toISOString();
    document.getElementById("device").value = detectDevice();
    document.getElementById("browser").value = detectBrowser();
    document.getElementById("campaign_hidden").value = getParam("utm_campaign");
  }
  populateHiddenFields();

  /* =========================================================
     FORM SUBMISSION
     Posts to our own backend (see /server), which holds the
     Salesforce client_id/client_secret and performs the
     OAuth2 client-credentials + Lead creation + Google Sheets
     write server-side. The browser never sees those secrets.
     ========================================================= */
  const LEADS_API_ENDPOINT = "http://localhost:5000/api/leads"; // copy-pending: replace with deployed backend URL if hosted separately

  enquiryForm.addEventListener("submit", async e => {
    e.preventDefault();

    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Submitting...";
    submitBtn.disabled = true;

    const formData = new FormData(enquiryForm);
    const payload = Object.fromEntries(formData.entries());
    payload.intent = enquiryForm.dataset.intent || "enquiry";

    try {
      const res = await fetch(LEADS_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Lead submission failed");

      submitBtn.textContent = originalLabel;
      submitBtn.disabled = false;

      enquiryForm.reset();
      populateHiddenFields();

      // Optional: Save lead ID if you want to show it on the thank-you page
      // const result = await res.json();
      // sessionStorage.setItem("leadId", result.salesforce?.leadId || "");

      // Redirect to Thank You page
      window.location.href = "thank-you.html";
    } catch (err) {
      submitBtn.textContent = originalLabel;
      submitBtn.disabled = false;
      // Fail loudly to the user rather than showing a false thank-you
      alert("Something went wrong submitting your details. Please try again or call us directly.");
      console.error(err);
    }
  });

  /* ---------- Smooth-scroll nav collapse close (mobile) ---------- */
  const navMain = document.getElementById("navMain");
  document.querySelectorAll("#navMain .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const bsCollapse = window.bootstrap && window.bootstrap.Collapse.getInstance(navMain);
      if (bsCollapse) bsCollapse.hide();
    });
  });
});
