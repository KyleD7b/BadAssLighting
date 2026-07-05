/* ============================================================
   BadAssLighting — main.js
   Mobile nav, active link highlighting, mailto contact form,
   scroll-reveal animations, dynamic footer year.
   ============================================================ */
(function () {
  "use strict";

  /* ---- Contact email (TODO: change to your real address) ---- */
  var CONTACT_EMAIL = "sales@badasslighting.com";

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Footer year ---------- */
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Mobile nav toggle ---------- */
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("primaryNav");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });

      // Close menu when a link is tapped (mobile)
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* ---------- Active link highlighting on scroll ---------- */
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main section[id]")
    );
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.primary-nav a[href^="#"]')
    );

    function setActive() {
      var pos = window.scrollY + 120;
      var current = "";
      sections.forEach(function (sec) {
        if (pos >= sec.offsetTop) current = sec.id;
      });
      navLinks.forEach(function (link) {
        var target = link.getAttribute("href").slice(1);
        link.classList.toggle("active", target === current);
      });
    }
    window.addEventListener("scroll", setActive, { passive: true });
    setActive();

    /* ---------- Scroll-reveal animations ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---------- Contact form -> mailto ---------- */
    var form = document.getElementById("contactForm");
    var note = document.getElementById("formNote");

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = (form.name.value || "").trim();
        var email = (form.email.value || "").trim();
        var vehicle = (form.vehicle.value || "").trim();
        var message = (form.message.value || "").trim();

        if (!name || !email) {
          if (note) note.textContent = "Please add your name and email first.";
          return;
        }

        var subject = "Light Rack Inquiry — " + name;
        var bodyLines = [
          "Name: " + name,
          "Email: " + email,
          "Side-by-Side: " + (vehicle || "N/A"),
          "",
          "Message:",
          message || "(none)"
        ];

        var href =
          "mailto:" + CONTACT_EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(bodyLines.join("\r\n"));

        window.location.href = href;

        if (note) {
          note.textContent = "Opening your email app… If nothing happens, email us at " + CONTACT_EMAIL;
        }
      });
    }
  });
})();
