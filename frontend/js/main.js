// ========== Shared Utilities ==========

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
  const slug = category.toLowerCase().replace(/\s+/g, "-");
  return `category-${slug}`;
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

// ========== Mobile Menu ==========
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
});

// ========== Home Page: Latest Posts ==========
(async function loadLatestPosts() {
  const grid = document.getElementById("posts-grid");
  if (!grid) return;

  try {
    const res = await fetch("/api/posts");
    if (!res.ok) throw new Error("Failed to fetch");
    const posts = await res.json();
    const latest = posts.slice(0, 3);
    grid.innerHTML = latest.map(createPostCard).join("");
  } catch (err) {
    grid.innerHTML = `<div class="error-message" style="grid-column:1/-1;"><h2>Could not load posts</h2><p>Please make sure the server is running.</p></div>`;
  }
})();
