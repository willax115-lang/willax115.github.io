/* ===========================================
   JS ligero:
   - Menú móvil (toggle)
   - Scroll reveal
   - WhatsApp automático
   - Toast visual
   - Año automático footer
   =========================================== */

(() => {
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => [...parent.querySelectorAll(sel)];

  // ==============================
  // WhatsApp
  // ==============================
  const WA_PHONE = "50582618780"; 
  const WA_TEXT  = "Hola, quiero una página web premium para mi negocio. ¿Me puedes enviar una cotización?";
  const waUrl = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(WA_TEXT)}`;

  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.setAttribute("href", waUrl);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });

  // Año footer
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ==============================
  // Menú móvil
  // ==============================
  const menuBtn = $(".menuBtn");
  const mobileNav = $(".mobileNav");

  if (menuBtn && mobileNav) {
    const toggle = () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    };

    menuBtn.addEventListener("click", toggle);
  }

  // ==============================
  // Toast helper
  // ==============================
  const toast = $("#toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.hidden = true), 2600);
  };

  // ==============================
  // Scroll reveal
  // ==============================
  const revealEls = $$(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => io.observe(el));
  }

  // ==============================
  // FORMULARIO 1 (Lead)
  // ==============================
  const leadForm = $("#leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", () => {
      showToast("✅ Enviando auditoría...");
    });
  }

  // ==============================
  // FORMULARIO 2 (Cotización)
  // ==============================
  const quoteForm = $("#quoteForm");
  const successMsg = $("#successMsg");

  if (quoteForm) {
    quoteForm.addEventListener("submit", () => {
      showToast("🚀 Enviando solicitud...");
      if (successMsg) successMsg.hidden = false;

      setTimeout(() => {
        if (successMsg) successMsg.hidden = true;
      }, 4000);
    });
  }

  // ==============================
  // FAQ acordeón
  // ==============================
  const faqItems = $$(".faqItem");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

})();