(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // Publication filter
  // ------------------------------------------------------------------------

  const filters = Array.from(document.querySelectorAll(".filter"));
  const papers = Array.from(document.querySelectorAll(".paper"));
  const filterStatus = document.querySelector(".filter-status");

  const statusMessage = (filter, count) => {
    if (filter === "all") return `Showing all ${count} entries.`;
    if (filter === "accepted") {
      return `Showing ${count} published or accepted ${count === 1 ? "entry" : "entries"}.`;
    }
    if (filter === "review") {
      return `Showing ${count} ${count === 1 ? "entry" : "entries"} under review.`;
    }
    return `Showing ${count} ${count === 1 ? "entry" : "entries"} in preparation.`;
  };

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      let visibleCount = 0;

      filters.forEach((other) => {
        const isActive = other === button;
        other.classList.toggle("is-active", isActive);
        other.setAttribute("aria-pressed", String(isActive));
      });

      papers.forEach((paper) => {
        const shouldShow = filter === "all" || paper.dataset.status === filter;
        paper.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = statusMessage(filter, filter === "all" ? papers.length : visibleCount);
      }
    });
  });

  // ------------------------------------------------------------------------
  // Active section in the sidebar navigation
  // ------------------------------------------------------------------------

  const navLinks = Array.from(document.querySelectorAll(".side-nav a"));
  const sections = navLinks
    .map((link) => {
      const target = link.getAttribute("href");
      return target && target.startsWith("#") ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  let frame = null;
  let pinnedNav = null;

  const setActiveLink = (href) => {
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("href") === href;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateActiveSection = () => {
    if (!sections.length || pinnedNav) return;

    const probe = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
    let current = sections[0];
    const atDocumentEnd =
      window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) current = section;
    });

    if (atDocumentEnd) {
      current = sections[sections.length - 1];
    }

    setActiveLink(`#${current.id}`);
  };

  const requestUpdate = () => {
    if (frame !== null) return;
    frame = window.requestAnimationFrame(() => {
      updateActiveSection();
      frame = null;
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      pinnedNav = link.getAttribute("href");
      setActiveLink(pinnedNav);
    });
  });

  const clearPinnedNav = () => {
    if (!pinnedNav) return;
    pinnedNav = null;
    requestUpdate();
  };

  window.addEventListener("wheel", clearPinnedNav, { passive: true });
  window.addEventListener("touchmove", clearPinnedNav, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest(".side-nav")) clearPinnedNav();
  });
  window.addEventListener("keydown", (event) => {
    const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
    if (scrollKeys.includes(event.key)) clearPinnedNav();
  });
  window.addEventListener("hashchange", () => {
    if (window.location.hash !== pinnedNav) clearPinnedNav();
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  updateActiveSection();
})();
