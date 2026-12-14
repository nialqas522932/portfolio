/* Muhammad Saqlain | Portfolio interactions (vanilla JS) */
(function () {
  "use strict";

  // Enable reveal animations only when JS is running
  document.documentElement.classList.add("js");

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Theme toggle (remembered when storage is available) ---------- */
  var root = document.documentElement;
  var themeBtn = $("#themeToggle");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    if (themeBtn) {
      themeBtn.innerHTML = theme === "dark"
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-stars-fill"></i>';
    }
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Navbar: scrolled state, active link, back-to-top ---------- */
  var nav = $("#mainNav");
  var backToTop = $("#backToTop");
  var sections = $$("main section[id]");
  var navLinks = $$("#navMenu .nav-link");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 30);
    if (backToTop) backToTop.classList.toggle("show", y > 500);

    var current = "home";
    sections.forEach(function (sec) {
      if (y + 120 >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Close mobile menu after choosing a link ---------- */
  var menu = $("#navMenu");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- CGPA bar animation ---------- */
  var bar = $(".cgpa .progress-bar");
  if (bar) {
    var fill = function () { bar.style.width = bar.getAttribute("data-width") + "%"; };
    if ("IntersectionObserver" in window) {
      var barObs = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { fill(); barObs.disconnect(); }
      }, { threshold: 0.5 });
      barObs.observe(bar);
    } else { fill(); }
  }

  /* ---------- Project filter ---------- */
  var filterBtns = $$(".filter-btn");
  var items = $$(".project-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      items.forEach(function (item) {
        var cats = item.getAttribute("data-category").split(" ");
        var show = filter === "all" || cats.indexOf(filter) !== -1;
        item.classList.toggle("hide", !show);
        if (show) {
          var card = $(".project-card", item);
          if (card) card.classList.add("visible");
        }
      });
    });
  });

  /* ---------- Footer year ---------- */
  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
