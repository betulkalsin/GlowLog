function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(item) {
  lightboxContent.innerHTML = `
    <img src="${item.image_url}" alt="${item.title}">
    <h3>${item.title}</h3>
    <p>${item.description || ""}</p>
  `;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("active")) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// Intersection Observer for scroll animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

// Load portfolio
(async function () {
  const grid = document.getElementById("portfolio-grid");

  try {
    const res = await fetch("/api/portfolio");
    if (!res.ok) throw new Error("Failed to fetch");
    const items = await res.json();

    if (items.length === 0) {
      grid.innerHTML = `<div class="error-message" style="grid-column:1/-1;"><h2>No portfolio items yet</h2><p>Check back soon!</p></div>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (item) => `
      <div class="portfolio-item" data-id="${item.id}">
        <img src="${item.image_url || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800"}" alt="${item.title}" class="portfolio-img" loading="lazy">
        <div class="portfolio-body">
          <h3>${item.title}</h3>
          <p>${item.description || ""}</p>
          <div class="tags">
            ${(item.tags || "")
              .split(",")
              .filter(Boolean)
              .map((t) => `<span class="tag">${t.trim()}</span>`)
              .join("")}
          </div>
        </div>
      </div>
    `
      )
      .join("");

    // Attach click handlers and observe for animation
    document.querySelectorAll(".portfolio-item").forEach((el) => {
      const id = parseInt(el.dataset.id);
      const item = items.find((i) => i.id === id);
      el.addEventListener("click", () => openLightbox(item));
      observer.observe(el);
    });
  } catch (err) {
    grid.innerHTML = `<div class="error-message" style="grid-column:1/-1;"><h2>Could not load portfolio</h2><p>Please make sure the server is running.</p></div>`;
  }
})();
