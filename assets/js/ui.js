(function () {
  const revealSelector = [
    ".section-header",
    ".panel",
    ".phase-panel",
    ".timeline-item",
    ".accordion",
    ".day-card",
    ".table-wrap",
    ".battle-card",
    ".role-card",
    ".showcase-card",
    ".offer-card",
    ".empty-state",
    ".footer-card",
  ].join(", ");
  let revealObserver;

  function setScrollProgress() {
    const fill = document.querySelector("[data-scroll-progress]");
    if (!fill) {
      return;
    }

    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight <= 0 ? 100 : (window.scrollY / scrollHeight) * 100;
    fill.style.width = Math.max(0, Math.min(100, progress)) + "%";
  }

  function bindAccordions() {
    document.querySelectorAll("[data-accordion-toggle]").forEach((button) => {
      if (button.dataset.boundAccordion === "true") {
        return;
      }
      button.dataset.boundAccordion = "true";
      button.addEventListener("click", () => {
        const accordion = button.closest(".accordion");
        if (accordion) {
          accordion.classList.toggle("open");
        }
      });
    });
  }

  function bindCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach((button) => {
      if (button.dataset.boundCopy === "true") {
        return;
      }
      button.dataset.boundCopy = "true";
      button.addEventListener("click", async () => {
        const targetId = button.getAttribute("data-copy-target");
        const target = document.getElementById(targetId);
        if (!target) {
          return;
        }

        try {
          await navigator.clipboard.writeText(target.innerText.trim());
          const previous = button.textContent;
          button.textContent = "Copied";
          setTimeout(() => {
            button.textContent = previous;
          }, 1200);
        } catch (error) {
          button.textContent = "Copy failed";
        }
      });
    });
  }

  function markCurrentNav() {
    const current = document.body.dataset.page === "phase" ? "roadmap" : document.body.dataset.page || "";
    document.querySelectorAll("[data-nav-page]").forEach((link) => {
      if (link.dataset.navPage === current) {
        link.classList.add("active");
      }
    });
  }

  function bindStartDateControls() {
    document.querySelectorAll("[data-start-date-input]").forEach((input) => {
      if (input.dataset.boundStartDate === "true") {
        if (window.ProgressStore) {
          input.value = window.ProgressStore.getStartDate();
        }
        return;
      }
      input.dataset.boundStartDate = "true";

      if (window.ProgressStore) {
        input.value = window.ProgressStore.getStartDate();
      }

      input.addEventListener("change", () => {
        window.ProgressStore.setStartDate(input.value);
      });
    });

    document.querySelectorAll("[data-start-date-reset]").forEach((button) => {
      if (button.dataset.boundStartDateReset === "true") {
        return;
      }
      button.dataset.boundStartDateReset = "true";
      button.addEventListener("click", () => {
        window.ProgressStore.setStartDate("");
      });
    });
  }

  function bindChecklistInputs() {
    document.querySelectorAll("[data-check-key]").forEach((input) => {
      if (input.dataset.boundChecklist === "true") {
        return;
      }
      input.dataset.boundChecklist = "true";

      const key = input.getAttribute("data-check-key");
      const wrapper = input.closest(".check-item");

      if (window.ProgressStore && key) {
        input.checked = window.ProgressStore.isChecked(key);
        if (wrapper) {
          wrapper.classList.toggle("done", input.checked);
        }
      }

      input.addEventListener("change", () => {
        window.ProgressStore.toggleCheck(key, input.checked);
        if (wrapper) {
          wrapper.classList.toggle("done", input.checked);
        }
      });
    });
  }

  function bindPosterTilt() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    document.querySelectorAll("[data-tilt-poster]").forEach((poster) => {
      if (poster.dataset.boundTilt === "true" || reduceMotion || !finePointer) {
        return;
      }

      poster.dataset.boundTilt = "true";
      const reset = () => {
        poster.style.setProperty("--tilt-x", "0deg");
        poster.style.setProperty("--tilt-y", "0deg");
        poster.style.setProperty("--glow-x", "50%");
        poster.style.setProperty("--glow-y", "30%");
      };

      poster.addEventListener("pointermove", (event) => {
        const rect = poster.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const tiltY = (x - 0.5) * 8;
        const tiltX = (0.5 - y) * 8;

        poster.style.setProperty("--tilt-x", tiltX.toFixed(2) + "deg");
        poster.style.setProperty("--tilt-y", tiltY.toFixed(2) + "deg");
        poster.style.setProperty("--glow-x", Math.max(0, Math.min(100, x * 100)).toFixed(2) + "%");
        poster.style.setProperty("--glow-y", Math.max(0, Math.min(100, y * 100)).toFixed(2) + "%");
      });

      poster.addEventListener("pointerleave", reset);
      reset();
    });
  }

  function bindRevealEffects() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(revealSelector);

    if (reduceMotion) {
      nodes.forEach((node) => {
        node.dataset.revealReady = "true";
        node.classList.add("is-visible");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.16,
          rootMargin: "0px 0px -8% 0px",
        }
      );
    }

    nodes.forEach((node, index) => {
      if (node.dataset.revealReady === "true") {
        return;
      }

      node.dataset.revealReady = "true";
      node.style.transitionDelay = Math.min(index * 30, 220) + "ms";
      revealObserver.observe(node);
    });
  }

  function refreshBindings() {
    setScrollProgress();
    markCurrentNav();
    bindStartDateControls();
    bindAccordions();
    bindCopyButtons();
    bindChecklistInputs();
    bindPosterTilt();
    bindRevealEffects();
  }

  document.addEventListener("DOMContentLoaded", () => {
    setScrollProgress();
    bindStartDateControls();
    markCurrentNav();
    refreshBindings();
  });

  window.addEventListener("scroll", setScrollProgress, { passive: true });
  window.addEventListener("roadmap:rendered", refreshBindings);
})();
