
(function () {
  "use strict";

  const header = document.getElementById("siteHeader");
  const navMenu = document.getElementById("navMenu");
  const currentYear = document.getElementById("currentYear");
  const demoForm = document.getElementById("demoForm");
  const formSuccess = document.getElementById("formSuccess");
  const demoPopup = document.getElementById("demoPopup");
  const popupClose = document.getElementById("popupClose");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 16) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function () {
      if (!navMenu || typeof bootstrap === "undefined") return;
      const collapse = bootstrap.Collapse.getInstance(navMenu);
      if (collapse) collapse.hide();
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.13 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const counters = document.querySelectorAll(".counter");
  let countersStarted = false;

  function animateCounter(counter) {
    const target = Number(counter.dataset.count || 0);
    const duration = 1300;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.round(target * eased);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  const counterSection = document.getElementById("results");
  if (counterSection) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            counters.forEach(animateCounter);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counterObserver.observe(counterSection);
  }

  if (demoForm) {
    demoForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!demoForm.checkValidity()) {
        demoForm.classList.add("was-validated");
        return;
      }

      demoForm.classList.add("was-validated");
      if (formSuccess) {
        formSuccess.style.display = "block";
      }

      const submitButton = demoForm.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.textContent = "Demo Request Ready";
        submitButton.disabled = true;
      }
    });
  }

  function showPopup() {
    if (!demoPopup || sessionStorage.getItem("promptedPopupClosed") === "true") return;
    demoPopup.classList.add("show");
  }

  setTimeout(showPopup, 8500);

  if (popupClose) {
    popupClose.addEventListener("click", function () {
      demoPopup.classList.remove("show");
      sessionStorage.setItem("promptedPopupClosed", "true");
    });
  }

  document.querySelectorAll(".popup-action").forEach((action) => {
    action.addEventListener("click", function () {
      if (demoPopup) demoPopup.classList.remove("show");
    });
  });
})();
