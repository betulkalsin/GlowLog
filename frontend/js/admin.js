function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Mobile menu
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
  }
});

// ========== Tabs ==========
const tabs = document.querySelectorAll(".admin-tab");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");

    // Load data when switching tabs
    if (tab.dataset.tab === "posts") loadPosts();
    if (tab.dataset.tab === "portfolio") loadPortfolio();
    if (tab.dataset.tab === "messages") loadMessages();
  });
});

// ========== Posts Management ==========
let editingPostId = null;
const postForm = document.getElementById("post-form");
const postFormTitle = document.getElementById("post-form-title");
const postSubmitBtn = document.getElementById("post-submit-btn");
const postCancelBtn = document.getElementById("post-cancel-btn");

async function loadPosts() {
  const list = document.getElementById("admin-posts-list");
  try {
    const res = await fetch("/api/posts");
    const posts = await res.json();
    list.innerHTML = posts
      .map(
        (p) => `
      <li class="admin-list-item">
        <div>
          <h4>${p.title}</h4>
          <span class="item-meta">${p.category || "General"} &middot; ${formatDate(p.created_at)}</span>
        </div>
        <div class="admin-actions">
          <button class="btn-edit" onclick="editPost(${p.id})">Edit</button>
          <button class="btn-delete" onclick="deletePost(${p.id})">Delete</button>
        </div>
      </li>`
      )
      .join("");
  } catch (err) {
    list.innerHTML = "<p>Failed to load posts.</p>";
  }
}

function resetPostForm() {
  editingPostId = null;
  postForm.reset();
  postFormTitle.textContent = "Add New Post";
  postSubmitBtn.textContent = "Create Post";
  postCancelBtn.style.display = "none";
  document.getElementById("post-id").value = "";
}

postCancelBtn.addEventListener("click", resetPostForm);

postForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    title: document.getElementById("post-title").value.trim(),
    category: document.getElementById("post-category").value,
    summary: document.getElementById("post-summary").value.trim(),
    content: document.getElementById("post-content").value.trim(),
    image_url: document.getElementById("post-image").value.trim(),
  };

  if (!data.title || !data.content) {
    showToast("Title and content are required.", "error");
    return;
  }

  try {
    const url = editingPostId ? `/api/posts/${editingPostId}` : "/api/posts";
    const method = editingPostId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Failed");

    showToast(editingPostId ? "Post updated!" : "Post created!");
    resetPostForm();
    loadPosts();
  } catch (err) {
    showToast("Failed to save post.", "error");
  }
});

window.editPost = async function (id) {
  try {
    const res = await fetch(`/api/posts/${id}`);
    const post = await res.json();

    editingPostId = id;
    document.getElementById("post-id").value = id;
    document.getElementById("post-title").value = post.title;
    document.getElementById("post-category").value = post.category || "Skincare";
    document.getElementById("post-summary").value = post.summary || "";
    document.getElementById("post-content").value = post.content;
    document.getElementById("post-image").value = post.image_url || "";

    postFormTitle.textContent = "Edit Post";
    postSubmitBtn.textContent = "Update Post";
    postCancelBtn.style.display = "block";

    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
    showToast("Failed to load post for editing.", "error");
  }
};

window.deletePost = async function (id) {
  if (!confirm("Are you sure you want to delete this post?")) return;

  try {
    const res = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed");
    showToast("Post deleted.");
    loadPosts();
  } catch (err) {
    showToast("Failed to delete post.", "error");
  }
};

// ========== Portfolio Management ==========
const portfolioForm = document.getElementById("portfolio-form");

async function loadPortfolio() {
  const list = document.getElementById("admin-portfolio-list");
  try {
    const res = await fetch("/api/portfolio");
    const items = await res.json();
    list.innerHTML = items
      .map(
        (item) => `
      <li class="admin-list-item">
        <div>
          <h4>${item.title}</h4>
          <span class="item-meta">${item.tags || "No tags"}</span>
        </div>
        <div class="admin-actions">
          <button class="btn-delete" onclick="deletePortfolioItem(${item.id})">Delete</button>
        </div>
      </li>`
      )
      .join("");
  } catch (err) {
    list.innerHTML = "<p>Failed to load portfolio items.</p>";
  }
}

portfolioForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    title: document.getElementById("pf-title").value.trim(),
    description: document.getElementById("pf-description").value.trim(),
    image_url: document.getElementById("pf-image").value.trim(),
    tags: document.getElementById("pf-tags").value.trim(),
  };

  try {
    const res = await fetch("/api/portfolio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Failed");

    showToast("Portfolio item added!");
    portfolioForm.reset();
    loadPortfolio();
  } catch (err) {
    showToast("Failed to add portfolio item.", "error");
  }
});

window.deletePortfolioItem = async function (id) {
  if (!confirm("Delete this portfolio item?")) return;

  try {
    const res = await fetch(`/api/portfolio/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed");
    showToast("Portfolio item deleted.");
    loadPortfolio();
  } catch (err) {
    showToast("Failed to delete portfolio item.", "error");
  }
};

// ========== Messages ==========
async function loadMessages() {
  const tbody = document.getElementById("messages-body");
  try {
    const res = await fetch("/api/contact");
    const messages = await res.json();

    if (messages.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:2rem;">No messages yet.</td></tr>`;
      return;
    }

    tbody.innerHTML = messages
      .map(
        (m) => `
      <tr>
        <td>${m.name}</td>
        <td>${m.email}</td>
        <td>${m.message}</td>
        <td>${formatDate(m.submitted_at)}</td>
      </tr>`
      )
      .join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">Failed to load messages.</td></tr>`;
  }
}

// Initial load
loadPosts();
