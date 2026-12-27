
// ==========================================
// PORTO — INTERACTIVE PORTFOLIO
// ==========================================

// Ganti dengan email kamu
const CONFIG = {
  email: "hello@example.com"
};

const $ = (selector, scope = document) =>
  scope.querySelector(selector);

const $$ = (selector, scope = document) =>
  [...scope.querySelectorAll(selector)];


// ==========================================
// 1. INITIALIZATION
// ==========================================

$("#year").textContent = new Date().getFullYear();

$("#emailLink").href = `mailto:${CONFIG.email}`;

$("#emailLink").innerHTML =
  `${CONFIG.email} <span>↗</span>`;


// ==========================================
// 2. SCROLL PROGRESS
// ==========================================

const progress = $("#progress");

window.addEventListener("scroll", () => {
  const max =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    max > 0 ? (window.scrollY / max) * 100 : 0;

  progress.style.width = `${percentage}%`;

}, { passive: true });


// ==========================================
// 3. MOBILE NAVIGATION
// ==========================================

$("#menuBtn").addEventListener("click", () => {

  const nav = $("#nav");

  nav.classList.toggle("open");

  $("#menuBtn").textContent =
    nav.classList.contains("open") ? "×" : "☰";

});

$$(".nav a").forEach(link => {

  link.addEventListener("click", () => {

    $("#nav").classList.remove("open");

    $("#menuBtn").textContent = "☰";

  });

});


// ==========================================
// 4. DARK / LIGHT MODE
// ==========================================

$("#themeToggle").addEventListener("click", () => {

  document.body.classList.toggle("light");

  $("#themeToggle").textContent =
    document.body.classList.contains("light") ? "☾" : "☼";

  showToast(
    document.body.classList.contains("light")
      ? "Light mode aktif"
      : "Dark mode aktif"
  );

});


// ==========================================
// 5. SCROLL REVEAL ANIMATION
// ==========================================

const revealTargets = $$(
  ".about-grid, .stats, .skill-card, .project-card, " +
  ".section-heading, .contact-grid, .quote-section"
);

revealTargets.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealTargets.forEach(element => {
  revealObserver.observe(element);
});


// ==========================================
// 6. ANIMATED STATISTICS
// ==========================================

const statsObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    $$("[data-count]", entry.target).forEach(element => {

      const target = Number(element.dataset.count);

      const start = performance.now();

      const duration = 1300;

      const tick = now => {

        const progress =
          Math.min((now - start) / duration, 1);

        const value = Math.round(
          target * (1 - Math.pow(1 - progress, 3))
        );

        element.textContent =
          value + (target === 100 ? "%" : "+");

        if (progress < 1) {
          requestAnimationFrame(tick);
        }

      };

      requestAnimationFrame(tick);

    });

    statsObserver.unobserve(entry.target);

  });

}, {
  threshold: 0.5
});

const stats = $(".stats");

if (stats) {
  statsObserver.observe(stats);
}


// ==========================================
// 7. PROJECT FILTER
// ==========================================

$$(".filter").forEach(button => {

  button.addEventListener("click", () => {

    $$(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    $$(".project-card").forEach(card => {

      const visible =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !visible);

    });

  });

});


// ==========================================
// 8. PROJECT DETAIL MODAL
// ==========================================

const modal = $("#projectModal");

function openProject(card) {

  $("#modalTitle").textContent =
    card.dataset.title;

  $("#modalDescription").textContent =
    card.dataset.description;

  $("#modalStack").innerHTML = "";

  card.dataset.stack.split("·").forEach(item => {

    const tag = document.createElement("span");

    tag.textContent = item.trim();

    $("#modalStack").append(tag);

  });

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  $(".modal-close").focus();

}


function closeProject() {

  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}


$$(".project-card").forEach(card => {

  $(".open-project", card).addEventListener("click", () => {
    openProject(card);
  });

  $(".project-visual", card).addEventListener("click", () => {
    openProject(card);
  });

});


$$("[data-close]", modal).forEach(element => {

  element.addEventListener("click", closeProject);

});


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    modal.classList.contains("open")
  ) {
    closeProject();
  }

});


// ==========================================
// 9. CONTACT FORM
// ==========================================

$("#contactForm").addEventListener("submit", event => {

  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const subject = encodeURIComponent(
    `Halo! Saya ${data.get("name")}`
  );

  const body = encodeURIComponent(
    `Nama: ${data.get("name")}\n` +
    `Email: ${data.get("email")}\n\n` +
    `Pesan:\n${data.get("message")}`
  );

  $("#formNote").textContent =
    "Membuka aplikasi email…";

  window.location.href =
    `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

  showToast("Draft email sedang disiapkan ✦");

});


// ==========================================
// 10. TOAST NOTIFICATION
// ==========================================

let toastTimer;

function showToast(message) {

  const toast = $("#toast");

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2300);

}


// ==========================================
// 11. HERO PARALLAX EFFECT
// ==========================================

const heroArt = $(".hero-art");

if (heroArt && matchMedia("(pointer:fine)").matches) {

  heroArt.addEventListener("pointermove", event => {

    const rect = heroArt.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    heroArt.style.transform =
      `translate(${x * 9}px, ${y * 9}px)`;

  });

  heroArt.addEventListener("pointerleave", () => {

    heroArt.style.transform = "";

  });

}
