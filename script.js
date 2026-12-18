(function () {
  document.documentElement.classList.add("js");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggle && navLinks) {
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      navLinks.classList.toggle("open", open);
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  document.querySelectorAll(".role-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.closest(".role");
      const body = role?.querySelector(".role-body");
      if (!role || !body) return;

      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      role.setAttribute("data-expanded", String(!expanded));
      body.hidden = expanded;
    });
  });

  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const navTargets = navAnchors
    .map((a) => {
      const href = a.getAttribute("href") || "";
      if (!href.startsWith("#")) return null;
      const el = document.getElementById(href.slice(1));
      return el ? { id: el.id, el, anchor: a } : null;
    })
    .filter(Boolean);

  const setActive = (id) => {
    navAnchors.forEach((a) => {
      a.classList.toggle("nav-active", a.getAttribute("href") === `#${id}`);
    });
  };

  const updateActiveFromScroll = () => {
    if (!navTargets.length) return;
    const marker = window.scrollY + window.innerHeight * 0.28;
    let current = navTargets[0].id;

    for (const target of navTargets) {
      const top = target.el.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = target.id;
      else break;
    }

    // Near page bottom, prefer the last nav section.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
      current = navTargets[navTargets.length - 1].id;
    }

    setActive(current);
  };

  window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  window.addEventListener("resize", updateActiveFromScroll);
  updateActiveFromScroll();
})();
