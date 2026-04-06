// ========== Shared Utilities (inline for standalone page) ==========

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function getCategoryClass(category) {
  if (!category) return "";
  return `category-${category.toLowerCase().replace(/\s+/g, "-")}`;
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function createPostCard(post) {
  return `
    <article class="card">
      <img src="${post.image_url || "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800"}" alt="${post.title}" class="card-img" loading="lazy">
      <div class="card-body">
        <span class="card-category ${getCategoryClass(post.category)}">${post.category || "General"}</span>
        <h3 class="card-title">${post.title}</h3>
        <p class="card-summary">${post.summary || ""}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <a href="/post.html?id=${post.id}" class="read-more">Read More &rarr;</a>
          <span class="card-date">${formatDate(post.created_at)}</span>
        </div>
      </div>
    </article>
  `;
}

// ========== Blog Page Logic ==========

let allPosts = [];
let activeCategory = localStorage.getItem("glowlog-category") || "all";

const grid = document.getElementById("blog-grid");
const searchInput = document.getElementById("search-input");
const filterBtns = document.querySelectorAll(".filter-btn");

// Set initial active filter button from localStorage
filterBtns.forEach((btn) => {
  if (btn.dataset.category === activeCategory) {
    btn.classList.add("active");
  } else {
    btn.classList.remove("active");
  }
});

function renderPosts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  let filtered = allPosts;

  if (activeCategory !== "all") {
    filtered = filtered.filter((p) => p.category === activeCategory);
  }

  if (searchTerm) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(searchTerm)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="error-message" style="grid-column:1/-1;"><h2>No posts found</h2><p>Try a different filter or search term.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(createPostCard).join("");
}

// Filter buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    localStorage.setItem("glowlog-category", activeCategory);
    renderPosts();
  });
});

// Search
searchInput.addEventListener("input", renderPosts);

// Mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});

// Load posts
(async function () {
  try {
    const res = await fetch("/api/posts");
    if (!res.ok) throw new Error("Failed to fetch");
    allPosts = await res.json();
    renderPosts();
  } catch (err) {
    grid.innerHTML = `<div class="error-message" style="grid-column:1/-1;"><h2>Could not load posts</h2><p>Please make sure the server is running.</p></div>`;
  }
})();
