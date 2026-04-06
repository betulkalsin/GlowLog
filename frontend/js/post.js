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

// Convert simple markdown-like formatting to HTML
function formatContent(text) {
  return text
    .split("\n\n")
    .map((para) => {
      let html = para
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\n/g, "<br>");
      return `<p>${html}</p>`;
    })
    .join("");
}

// Mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});

// Load single post
(async function () {
  const container = document.getElementById("post-detail");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    container.innerHTML = `
      <div class="error-message">
        <h2>Post not found</h2>
        <p>No post ID was provided.</p>
        <a href="/blog.html" class="hero-btn" style="display:inline-block;margin-top:1rem;font-size:0.9rem;">Back to Blog</a>
      </div>`;
    return;
  }

  try {
    const res = await fetch(`/api/posts/${id}`);
    if (!res.ok) throw new Error("Not found");
    const post = await res.json();

    document.title = `${post.title} - GlowLog`;

    container.innerHTML = `
      <a href="/blog.html" class="back-btn">&larr; Back to Blog</a>
      <span class="card-category ${getCategoryClass(post.category)}">${post.category || "General"}</span>
      <h1>${post.title}</h1>
      <p class="post-meta">${formatDate(post.created_at)}</p>
      ${post.image_url ? `<img src="${post.image_url}" alt="${post.title}" class="post-image">` : ""}
      <div class="post-content">${formatContent(post.content)}</div>
    `;
  } catch (err) {
    container.innerHTML = `
      <div class="error-message">
        <h2>Post not found</h2>
        <p>The post you're looking for doesn't exist or has been removed.</p>
        <a href="/blog.html" class="hero-btn" style="display:inline-block;margin-top:1rem;font-size:0.9rem;">Back to Blog</a>
      </div>`;
  }
})();
