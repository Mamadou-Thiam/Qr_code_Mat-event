/* ============================================================
   GALA CHIC & GLAMOUR — 6ᵉ ÉDITION · DAKAR 2027
   Interactions & animations
   ============================================================ */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("siteHeader");
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const body = document.body;

  /* ---------- Header : état au scroll ---------- */
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 40);
    lastY = y;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  onScroll();

  /* ---------- Menu mobile ---------- */
  function openMenu() {
    if (!mobileMenu || !burger) return;
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Fermer le menu");
    body.classList.add("menu-open");
    const firstLink = mobileMenu.querySelector("a");
    if (firstLink) window.setTimeout(() => firstLink.focus(), 350);
  }

  function closeMenu(returnFocus) {
    if (!mobileMenu || !burger) return;
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    body.classList.remove("menu-open");
    if (returnFocus) burger.focus();
  }

  if (burger) {
    burger.addEventListener("click", function () {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMenu(true);
      else openMenu();
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });
  }

  document.querySelectorAll(".brand").forEach(function (brandLink) {
    brandLink.addEventListener("click", function () {
      closeMenu(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const isOpen = mobileMenu && mobileMenu.classList.contains("open");
      if (isOpen) closeMenu(true);
    }
  });

  /* ---------- Scroll spy (navigation active) ---------- */
  const navLinks = Array.from(document.querySelectorAll(".nav a"));
  const spyTargets = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      if (!id || id.charAt(0) !== "#") return null;
      const el = document.querySelector(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && spyTargets.length) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const target = spyTargets.find(function (t) {
            return t.el === entry.target;
          });
          if (!target) return;
          navLinks.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          target.link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    spyTargets.forEach(function (t) {
      spy.observe(t.el);
    });
  }

  /* ---------- Révélations au scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    const reveal = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      reveal.observe(el);
    });
  }

  /* ---------- Parallaxe douce du hero ---------- */
  const heroImg = document.querySelector(".hero-media img");
  const hero = document.querySelector(".hero");

  if (heroImg && hero && !prefersReduced) {
    let raf = null;

    function parallax() {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0) {
        const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
        heroImg.style.transform =
          "scale(1.06) translate3d(0," + (progress * 46).toFixed(2) + "px, 0)";
      }
      raf = null;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (raf === null) raf = window.requestAnimationFrame(parallax);
      },
      { passive: true }
    );
    parallax();
  }

  /* ---------- Petite aide : images chargées ---------- */
  document.querySelectorAll("img").forEach(function (img) {
    if (img.complete) {
      img.classList.add("is-loaded");
    } else {
      img.addEventListener("load", function () {
        img.classList.add("is-loaded");
      });
    }
  });
})();
