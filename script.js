/* =========================================================
   Portfolio - script.js
   Features:
   1. Footer year
   2. Header shadow + scroll-to-top button
   3. Mobile navigation toggle
   4. Active nav link on scroll
   5. Typing effect in hero
   6. Reveal-on-scroll animations
   7. Project filter buttons
   8. Contact form validation
   ========================================================= */

/* =========================================================
   CONTACT FORM SETTINGS
   ---------------------------------------------------------
   1) Free form banayein: https://formspree.io (1 minute lagta hai)
   2) Apna form endpoint copy karein, e.g. https://formspree.io/f/abcdwxyz
   3) Neeche "endpoint" mein paste kar dein.

   Agar endpoint khali hai to form "mailto" fallback use karega:
   visitor ka email app khulega aur message aapke email par jayega.
   ========================================================= */
const CONTACT_CONFIG = {
  endpoint: "", // e.g. "https://formspree.io/f/abcdwxyz"
  email: "gangwaraayush1987@gmail.com", // contact email
};

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. Header shadow + scroll-to-top ---------- */
  const header = document.getElementById("header");
  const scrollTopBtn = document.getElementById("scroll-top");

  const handleScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
    scrollTopBtn.classList.toggle("show", window.scrollY > 400);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 3. Mobile navigation toggle ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  // Close the menu when clicking outside of it
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMenu();
    }
  });

  /* ---------- 4. Active nav link on scroll ---------- */
  const sections = document.querySelectorAll("section[id]");

  const setActiveLink = () => {
    const scrollPos = window.scrollY + 130;
    let currentId = "home";

    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- 5. Typing effect in hero ---------- */
  const typedText = document.getElementById("typed-text");
  const roles = ["an Aspiring Artificial Intelligence Engineer", "a Python Programmer", "a Web Developer", "a Problem Solver"];

  if (typedText) {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typedText.textContent = currentRole.slice(0, charIndex);

        if (charIndex === currentRole.length) {
          deleting = true;
          setTimeout(typeEffect, 1600);
          return;
        }
      } else {
        charIndex--;
        typedText.textContent = currentRole.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(typeEffect, deleting ? 50 : 110);
    };

    typeEffect();
  }

  /* ---------- 6. Reveal-on-scroll animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback for very old browsers
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- 7. Project filter buttons ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  /* ---------- 8. Contact form validation ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  if (form) {
    const showError = (input, message) => {
      const group = input.closest(".form-group");
      group.classList.add("error");
      group.querySelector(".error-message").textContent = message;
    };

    const clearError = (input) => {
      const group = input.closest(".form-group");
      group.classList.remove("error");
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // Clear error as soon as the user starts typing again
    [nameInput, emailInput, messageInput].forEach((input) => {
      input.addEventListener("input", () => clearError(input));
    });

    const showStatus = (message, type) => {
      status.textContent = message;
      status.className = "form-status " + type;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      let valid = true;

      if (nameInput.value.trim().length < 2) {
        showError(nameInput, "Please enter your name (at least 2 characters).");
        valid = false;
      } else {
        clearError(nameInput);
      }

      if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email address.");
        valid = false;
      } else {
        clearError(emailInput);
      }

      if (messageInput.value.trim().length < 10) {
        showError(messageInput, "Message should be at least 10 characters long.");
        valid = false;
      } else {
        clearError(messageInput);
      }

      if (!valid) return;

      const firstName = nameInput.value.trim().split(" ")[0];

      /* ---------- Option A: Formspree (real sending) ---------- */
      if (CONTACT_CONFIG.endpoint) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        try {
          const response = await fetch(CONTACT_CONFIG.endpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: nameInput.value.trim(),
              email: emailInput.value.trim(),
              message: messageInput.value.trim(),
              _subject: "New message from portfolio website",
            }),
          });

          if (!response.ok) throw new Error("Request failed");

          showStatus("Thanks, " + firstName + "! Your message has been sent successfully.", "success");
          form.reset();
        } catch (error) {
          showStatus("Oops! Something went wrong. Please try again or email me directly.", "error");
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        return;
      }

      /* ---------- Option B: mailto fallback ---------- */
      const subject = encodeURIComponent("Portfolio contact from " + nameInput.value.trim());
      const body = encodeURIComponent(
        messageInput.value.trim() +
          "\n\nFrom: " + nameInput.value.trim() +
          "\nEmail: " + emailInput.value.trim()
      );

      window.location.href =
        "mailto:" + CONTACT_CONFIG.email + "?subject=" + subject + "&body=" + body;

      showStatus(
        "Opening your email app... If nothing opens, email me directly at " + CONTACT_CONFIG.email,
        "success"
      );
    });
  }
});
