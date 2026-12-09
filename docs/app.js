(() => {
  "use strict";

  // Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy-to-clipboard buttons with toast feedback
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 1800);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;

      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
        showToast("Copied to clipboard");
      } catch {
        btn.textContent = "Failed";
        showToast("Copy unavailable in this browser");
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  });

  // Command category filter + search
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("command-search");
  const cmdCards = document.querySelectorAll("#command-list .cmd-card");
  const cmdCount = document.getElementById("command-count");
  const emptyState = document.getElementById("no-commands");

  let activeCategory = "all";

  function updateCommandList() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    cmdCards.forEach((card) => {
      const category = card.getAttribute("data-category") || "";
      const text = (card.textContent || "").toLowerCase();
      const matchesCat = activeCategory === "all" || category === activeCategory;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCat && matchesQuery;

      card.hidden = !show;
      if (show) visible += 1;
    });

    if (cmdCount) {
      cmdCount.textContent = `Showing ${visible} command${visible === 1 ? "" : "s"}`;
    }
    if (emptyState) {
      emptyState.hidden = visible > 0;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category") || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateCommandList();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", updateCommandList);
  }

  // Workflow tabs
  const wfTabs = document.querySelectorAll(".wf-tab");
  const wfPanes = document.querySelectorAll(".wf-pane");

  wfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-wf");
      wfTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      wfPanes.forEach((pane) => {
        const match = pane.getAttribute("data-wf-pane") === target;
        pane.classList.toggle("is-active", match);
        pane.hidden = !match;
      });
    });
  });
})();
