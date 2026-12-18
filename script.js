(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-menu-button");
  const menu = document.getElementById("nav-menu");

  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("open", open);
  };

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
  }

  document.querySelectorAll(".role-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.closest(".role");
      const body = role?.querySelector(".role-body");
      if (!role || !body) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      role.toggleAttribute("data-open", !open);
      body.hidden = open;
    });
  });

  const links = Array.from(document.querySelectorAll(".navbar-menu a, .sidebar-menu a"));
  const ids = [...new Set(links.map((a) => (a.getAttribute("href") || "").slice(1)).filter(Boolean))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

  const mark = (id) => {
    links.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
    });
  };

  const onScroll = () => {
    const marker = window.scrollY + 96;
    let current = sections[0]?.id;
    for (const section of sections) {
      if (section.offsetTop <= marker) current = section.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1]?.id || current;
    }
    if (current) mark(current);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
