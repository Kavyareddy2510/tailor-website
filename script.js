function qs(sel, root = document) {
  return root.querySelector(sel);
}

function qsa(sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function setAriaExpanded(btn, expanded) {
  btn.setAttribute("aria-expanded", expanded ? "true" : "false");
}

function isValidPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

function toast(message, type = "success") {
  const host = qs("#toast");
  if (!host) return;

  const el = document.createElement("div");
  el.className = `toast-item ${type}`;
  el.textContent = message;

  host.appendChild(el);

  window.setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
  }, 2600);

  window.setTimeout(() => {
    el.remove();
  }, 3200);
}

function validateForm(form) {
  const name = form.elements.namedItem("name")?.value?.trim();
  const phone = form.elements.namedItem("phone")?.value?.trim();
  const service = form.elements.namedItem("service")?.value?.trim();
  const date = form.elements.namedItem("date")?.value;

  if (!name) return { ok: false, message: "Please enter your name." };
  if (!phone || !isValidPhone(phone)) return { ok: false, message: "Please enter a valid phone number." };
  if (!service) return { ok: false, message: "Please select a service." };

  if (form.id === "contactForm" && !date) {
    return { ok: false, message: "Please choose a preferred date." };
  }

  return { ok: true, message: "Request submitted. We will contact you shortly." };
}

function setupNav() {
  const btn = qs(".nav-toggle");
  const nav = qs("#site-nav");
  if (!btn || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    setAriaExpanded(btn, false);
  };

  btn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    setAriaExpanded(btn, isOpen);
  });

  qsa("a", nav).forEach((a) => {
    a.addEventListener("click", () => close());
  });

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.closest(".site-nav") || target.closest(".nav-toggle")) return;
    close();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function setupForms() {
  const forms = [qs("#miniForm"), qs("#contactForm")].filter(Boolean);

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const res = validateForm(form);
      if (!res.ok) {
        toast(res.message, "error");
        return;
      }

      toast(res.message, "success");
      form.reset();
    });
  });
}

function setupGalleryModal() {
  const modal = qs("#modal");
  const title = qs("#modalTitle");
  const subtitle = qs("#modalSubtitle");
  if (!modal || !title || !subtitle) return;

  const open = (t, s) => {
    title.textContent = t;
    subtitle.textContent = s;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  };

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  qsa(".gallery-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.getAttribute("data-title") || "Preview";
      const s = btn.getAttribute("data-subtitle") || "";
      open(t, s);
    });
  });

  modal.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.getAttribute("data-close") === "true") {
      close();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function setupYear() {
  const el = qs("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

setupNav();
setupForms();
setupGalleryModal();
setupYear();
