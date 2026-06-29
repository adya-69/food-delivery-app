import { apiFetch } from "./api.js";
import { isLoggedIn } from "./auth.js";
import { setupNav } from "./nav.js";
import { $, money, toast, setLoading } from "./ui.js";

setupNav();

const params = new URLSearchParams(location.search);
const id = params.get("id");

function menuRow(m) {
  return `
    <div class="item">
      <img src="${m.image || ""}" alt="" />
      <div>
        <div class="item-title">${m.name}</div>
        <div class="small">${m.category || "Popular"} • ${money(m.price)}</div>
      </div>
      <div class="qty">
        <button class="btn ${isLoggedIn() ? "" : "primary"}" data-add="${m._id}">
          ${isLoggedIn() ? "Add" : "Login to add"}
        </button>
      </div>
    </div>
  `;
}

function reviewRow(r) {
  return `
    <div class="item">
      <div style="flex:1">
        <div class="item-title">${r.userId?.name || "User"} <span class="pill rating">★ ${r.rating}</span></div>
        <div class="small">${(r.comment || "").trim() || "No comment"}</div>
      </div>
      <span class="badge">${new Date(r.createdAt).toLocaleDateString()}</span>
    </div>
  `;
}

async function loadReviews() {
  $("#reviews").innerHTML = `<span class="spinner"></span>Loading reviews...`;
  try {
    const data = await apiFetch(`/api/reviews/${id}`, { auth: false });
    $("#reviews").innerHTML = (data.reviews || []).map(reviewRow).join("") || `<div class="small">No reviews yet.</div>`;
  } catch (e) {
    $("#reviews").innerHTML = `<div class="small">Failed: ${e.message}</div>`;
  }
}

async function load() {
  if (!id) {
    $("#top").innerHTML = "Missing restaurant id";
    return;
  }

  $("#top").innerHTML = `<span class="spinner"></span>Loading...`;

  try {
    const data = await apiFetch(`/api/restaurants/${id}`, { auth: false });
    const r = data.restaurant;
    console.log(data);

    $("#top").innerHTML = `
      <div class="row" style="justify-content:space-between">
        <div>
          <h2 style="margin:0">${r.name}</h2>
          <div class="meta">
            <span class="pill">${r.cuisine}</span>
            <span class="pill rating">★ ${Number(r.rating).toFixed(1)} (${r.ratingCount || 0})</span>
            <span class="pill">${r.deliveryTime} min</span>
          </div>
        </div>
        <button class="btn" id="favBtn">${isLoggedIn() ? "♡ Favorite" : "Login to favorite"}</button>
      </div>
      <div class="line"></div>
      <div class="card-img" style="border-radius:14px; height:240px; background-image:url('${r.image || ""}')"></div>
    `;

    $("#menu").innerHTML = (data.menu || []).map(menuRow).join("") || `<div class="small">No items.</div>`;

    $("#menu").onclick = async (e) => {
      const menuItemId = e.target?.dataset?.add;
      if (!menuItemId) return;
      try {
        await apiFetch("/api/cart/add", { method: "POST", body: { menuItemId, qty: 1 }, auth: true });
        toast("Added to cart");
      } catch (err) {
        toast(err.message);
      }
    };

    $("#favBtn").onclick = async () => {
      try {
        await apiFetch(`/api/users/favorites/${r._id}`, { method: "POST", auth: true });
        toast("Updated favorites");
      } catch (e) {
        toast(e.message);
      }
    };

    await loadReviews();
  } catch (e) {
    $("#top").innerHTML = `Failed: ${e.message}`;
  }
}

$("#reviewBtn").onclick = async () => {
  const btn = $("#reviewBtn");
  const rating = Number($("#rating").value);
  const comment = $("#comment").value.trim();

  setLoading(btn, true);
  try {
    await apiFetch("/api/reviews", { method: "POST", body: { restaurantId: id, rating, comment }, auth: true });
    $("#comment").value = "";
    toast("Review saved");
    await loadReviews();
  } catch (e) {
    toast(e.message);
  } finally {
    setLoading(btn, false);
  }
};

load();

