"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const nav = document.querySelector(".site-nav");
  const navMenu = document.getElementById("siteMenu");
  const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link"));
  const scrollTop = document.querySelector(".scroll-top");
  const year = document.getElementById("currentYear");
  const typingTarget = document.querySelector(".typing-text");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  year.textContent = String(new Date().getFullYear());

  const phrases = ["Java Developer", "Java Full Stack Developer", "Spring Boot Developer", "Backend Developer"];
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function typeNext() {
    if (reducedMotion) return;
    const phrase = phrases[phraseIndex];
    if (deleting) {
      characterIndex -= 1;
    } else {
      characterIndex += 1;
    }
    typingTarget.textContent = phrase.slice(0, characterIndex);
    let delay = deleting ? 55 : 90;
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }
    window.setTimeout(typeNext, delay);
  }
  if (typingTarget && !reducedMotion) window.setTimeout(typeNext, 1800);

  function updateScrollUI() {
    const isScrolled = window.scrollY > 24;
    nav.classList.toggle("scrolled", isScrolled);
    scrollTop.classList.toggle("visible", window.scrollY > 450);
  }
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (element) {
      revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (section) {
      sectionObserver.observe(section);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.bootstrap && navMenu.classList.contains("show")) {
        window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const subject = String(formData.get("subject")).trim();
    const message = String(formData.get("message")).trim();
    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    const mailto = "mailto:shubhamfartade026@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    formStatus.textContent = "Opening your email application…";
    window.location.href = mailto;
  });
});
