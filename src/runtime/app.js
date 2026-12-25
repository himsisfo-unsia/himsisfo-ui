/* ==========================================================================
   HIMSISFO UNSIA — Interaksi situs
   Tema, menu seluler, filter/pencarian, tab, form demo, toast.
   ========================================================================== */
(function () {
  "use strict";

  // Gunakan tautan relatif saat membuka hasil build langsung dari disk.
  if (location.protocol === "file:") {
    document.querySelectorAll("a[data-file-href]").forEach(function (link) {
      link.setAttribute("href", link.dataset.fileHref);
    });
  }

  var root = document.documentElement;
  var $ = function (sel, ctx) {
    return (ctx || document).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  /* ------------------------------------------------------------------------
     Tema terang / gelap
     ------------------------------------------------------------------------ */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    $$("[data-theme-toggle]").forEach(function (btn) {
      var label = theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }
  function initTheme() {
    applyTheme(currentTheme());
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem("himsisfo-theme", next);
        } catch (e) {}
      });
    });
  }

  /* ------------------------------------------------------------------------
     Header & menu seluler
     ------------------------------------------------------------------------ */
  function initHeader() {
    var header = $(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMobileMenu() {
    var menu = $("#mobile-menu");
    var toggle = $("[data-menu-toggle]");
    if (!menu || !toggle) return;

    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;

    function setMenu(open, returnFocus) {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      menu.inert = !open;
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      if (open) {
        var first = $("a, button", menu);
        if (first) first.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"), true);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("[data-menu-close]")) {
        setMenu(false, true);
      } else if (e.target.closest("a")) {
        setMenu(false, false);
      }
    });
    document.addEventListener("keydown", function (e) {
      if (!menu.classList.contains("is-open")) return;
      if (e.key === "Tab") {
        var links = Array.from(menu.querySelectorAll("a[href], button:not(:disabled)"))
          .filter(function (el) { return el.getClientRects().length; });
        var first = links[0], last = links[links.length - 1];
        if (first && (!menu.contains(document.activeElement) ||
            document.activeElement === (e.shiftKey ? first : last))) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.key === "Escape") {
        setMenu(false, true);
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1040 && menu.classList.contains("is-open")) {
        setMenu(false, false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Filter + pencarian
     ------------------------------------------------------------------------ */
  function applyFilters(group) {
    var bar = $('[data-filter-group="' + group + '"]');
    var target = $('[data-filter-target="' + group + '"]');
    if (!target) return;
    var activeChip = bar ? $('.chip[aria-pressed="true"]', bar) : null;
    var active = activeChip ? activeChip.getAttribute("data-filter") : "all";
    var input = $('[data-search-for="' + group + '"]');
    var query = input ? input.value.trim().toLowerCase() : "";
    var visible = 0;

    $$("[data-category]", target).forEach(function (el) {
      var cats = (el.getAttribute("data-category") || "").split(/\s+/);
      var haystack = ((el.getAttribute("data-search") || "") + " " + el.textContent).toLowerCase();
      var match = (active === "all" || cats.indexOf(active) !== -1) && (!query || haystack.indexOf(query) !== -1);
      el.hidden = !match;
      if (match) visible += 1;
    });

    $$('[data-count-for="' + group + '"]').forEach(function (el) {
      el.textContent = visible;
    });
    var empty = $('[data-filter-empty="' + group + '"]');
    if (empty) empty.hidden = visible > 0;
    var clear = $('[data-search-clear="' + group + '"]');
    if (clear) clear.hidden = !query;
  }

  function initFilters() {
    $$("[data-filter-group]").forEach(function (bar) {
      var group = bar.getAttribute("data-filter-group");
      bar.addEventListener("click", function (e) {
        var chip = e.target.closest(".chip");
        if (!chip || !bar.contains(chip)) return;
        $$(".chip", bar).forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        applyFilters(group);
        if (group === "redaksi") history.replaceState(null, "", "#" + (chip.dataset.filter === "all" ? "tulisan" : chip.dataset.filter));
      });
    });

    $$("[data-search-for]").forEach(function (input) {
      var group = input.getAttribute("data-search-for");
      input.addEventListener("input", function () {
        applyFilters(group);
      });
    });
    $$("[data-search-clear]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.getAttribute("data-search-clear");
        var input = $('[data-search-for="' + group + '"]');
        if (input) {
          input.value = "";
          input.focus();
        }
        applyFilters(group);
      });
    });

    // dukung ?kategori=... untuk tautan langsung
    var params = new URLSearchParams(window.location.search);
    var groupParam = params.get("g");
    if (groupParam && /^[a-z-]+$/.test(groupParam)) {
      var bar = $('[data-filter-group="' + groupParam + '"]');
      if (bar) {
        var wanted = params.get("f") || "all";
        if (groupParam === "redaksi" && wanted === "kritik") wanted = "opini";
        if (groupParam === "redaksi" && wanted === "liputan") wanted = "kabar";
        $$(".chip", bar).forEach(function (c) {
          c.setAttribute("aria-pressed", c.getAttribute("data-filter") === wanted ? "true" : "false");
        });
        applyFilters(groupParam);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Tab (Aspirasi / Pendampingan)
     ------------------------------------------------------------------------ */
  function initTabs() {
    $$("[data-tabs]").forEach(function (wrap) {
      var tabs = $$('[role="tab"]', wrap);
      var panels = $$("[data-tab-panel]", wrap);
      if (!tabs.length) return;

      function activate(key, updateUrl) {
        tabs.forEach(function (tab) {
          var on = tab.getAttribute("data-tab") === key;
          tab.setAttribute("aria-selected", on ? "true" : "false");
          tab.setAttribute("tabindex", on ? "0" : "-1");
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-tab-panel") !== key;
        });
        if (updateUrl) {
          var param = wrap.getAttribute("data-tab-param");
          if (param) {
            var url = new URL(window.location.href);
            url.searchParams.set(param, key);
            window.history.replaceState({}, "", url.toString());
          }
        }
      }

      tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () {
          activate(tab.getAttribute("data-tab"), true);
        });
        tab.addEventListener("keydown", function (e) {
          var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!dir) return;
          e.preventDefault();
          var next = tabs[(i + dir + tabs.length) % tabs.length];
          activate(next.getAttribute("data-tab"), true);
          next.focus();
        });
      });

      var param = wrap.getAttribute("data-tab-param");
      var params = new URLSearchParams(window.location.search);
      var initial = param ? params.get(param) : null;
      var valid = tabs.some(function (t) {
        return t.getAttribute("data-tab") === initial;
      });
      activate(valid ? initial : tabs[0].getAttribute("data-tab"), false);
    });
  }

  /* ------------------------------------------------------------------------
     Toast
     ------------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     Preserve bookmarks created before detail pages had their own routes.
     ------------------------------------------------------------------------ */
  function followLegacyLink() {
    var key = location.hash.slice(1);

    var target = $$("a[data-legacy]").find(function (a) {
      return a.dataset.legacy === key;
    });
    if (target) return location.replace(target.href);
    var redirect = $("a[data-category-redirect]");
    if (redirect) return location.replace(redirect.href);
    var bar = $('[data-filter-group="redaksi"]');
    if (!bar) return;
    var chips = $$(".chip", bar);
    var selected = chips.find(function (chip) { return chip.dataset.filter === key; });
    if (!selected && key !== 'tulisan') return;
    chips.forEach(function (chip) {
      chip.setAttribute('aria-pressed', String(chip === (selected || chips[0])));
    });
    applyFilters('redaksi');
    $("#tulisan").scrollIntoView({behavior:'instant'});
    if (selected) bar.scrollLeft = selected.offsetLeft - chips[0].offsetLeft;
  }
  window.addEventListener("hashchange", followLegacyLink);
  followLegacyLink();

  /* ------------------------------------------------------------------------
     Form demo (tanpa backend) + kode referensi
     ------------------------------------------------------------------------ */
  function makeRef(prefix) {
    var d = new Date();
    var pad = function (n) {
      return String(n).padStart(2, "0");
    };
    var ymd = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
    var rand = String(Math.floor(1000 + Math.random() * 9000));
    return prefix + "-" + ymd + "-" + rand;
  }

  function setupAnonToggle(box) {
    if (!box || box.dataset.anonReady) return;
    box.dataset.anonReady = "1";
    var form = box.closest("form");
    var target = form ? form.querySelector(box.getAttribute("data-anon-toggle")) : null;
    if (!target) return;
    var field = target.closest(".field");
    var sync = function () {
      target.disabled = box.checked;
      if (box.checked) target.value = "";
      if (field) field.classList.toggle("is-disabled", box.checked);
    };
    box.addEventListener("change", sync);
    box._anonSync = sync;
    sync();
  }

  function initForms() {
    $$("[data-anon-toggle]").forEach(setupAnonToggle);

    document.addEventListener("submit", function (e) {
      var form = e.target.closest("form[data-demo]");
      if (!form) return;
      e.preventDefault();
      if (!form.reportValidity()) return;

      var wrap = form.closest("[data-form-wrap]");
      if (!wrap) wrap = form.parentElement;
      var success = wrap.querySelector(".demo-success");
      var prefix = form.getAttribute("data-ref-prefix");
      if (prefix) {
        var codeEl = wrap.querySelector("[data-ref-code]");
        if (codeEl) codeEl.textContent = makeRef(prefix);
      }
      form.hidden = true;
      if (success) {
        success.classList.add("is-visible");
        success.setAttribute("tabindex", "-1");
        success.focus({ preventScroll: true });
        success.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    document.addEventListener("click", function (e) {
      var reset = e.target.closest("[data-form-reset]");
      if (!reset) return;
      var wrap = reset.closest("[data-form-wrap]");
      if (!wrap) return;
      var form = wrap.querySelector("form[data-demo]");
      var success = wrap.querySelector(".demo-success");
      if (success) success.classList.remove("is-visible");
      if (form) {
        form.reset();
        form.hidden = false;
        $$("[data-anon-toggle]", form).forEach(function (box) {
          if (box._anonSync) box._anonSync();
        });
        var first = form.querySelector("input:not([type=hidden]):not([disabled]), textarea, select");
        if (first) first.focus({ preventScroll: true });
      }
    });

    document.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy-ref]");
      if (!copyBtn) return;
      var holder = copyBtn.closest(".ref-code");
      var code = holder ? $("[data-ref-code]", holder) : null;
      var text = code ? code.textContent.trim() : "";
      if (!text) return;
      var done = function () {
        showToast("Kode referensi disalin: " + text);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Tombol placeholder (dokumen contoh, dsb.)
     ------------------------------------------------------------------------ */
  function initToasts() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-toast]");
      if (!el) return;
      showToast(el.getAttribute("data-toast"));
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  var join = $(".join-float");
  if (join) {
    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) < 10 && y > 40) return;
      join.classList.toggle("compact", y > 40 && y > lastY);
      lastY = y;
    }, { passive: true });
  }

  initTheme();
  initHeader();
  initMobileMenu();
  initFilters();
  if ($('[data-filter-group="redaksi"]')) applyFilters("redaksi");
  initTabs();

  initForms();
  initToasts();

  // Ekspor kecil untuk kebutuhan pratinjau/QA
  window.HIMSISFO = {
    applyTheme: applyTheme,
    showToast: showToast,
    applyFilters: applyFilters,
  };
})();
