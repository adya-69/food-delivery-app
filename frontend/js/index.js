import { apiFetch } from "./api.js";
import { setupNav } from "./nav.js";
import { $, toast } from "./ui.js";

function card(r) {
  return `
    <a class="card" href="restaurant.html?id=${r._id}">
      <div class="card-img" style="background-image:url('${r.image || ""}')"></div>
      <div class="card-body">
        <div class="card-title">
          <h3 class="h3">${r.name}</h3>
          <span class="pill rating">★ ${Number(r.rating || 0).toFixed(1)}</span>
        </div>
        <div class="meta">
          <span class="pill">${r.cuisine}</span>
          <span class="pill">${r.deliveryTime} min</span>
          <span class="pill">${r.ratingCount || 0} reviews</span>
        </div>
      </div>
    </a>
  `;
}

async function load() {
  const search = $("#search").value.trim();
  const cuisine = $("#cuisine").value.trim();
  const minRating = $("#minRating").value.trim();

  $("#list").innerHTML = `<div class="card panel"><span class="spinner"></span>Loading restaurants...</div>`;

  try {
    const data = await apiFetch(
      `/api/restaurants?search=${encodeURIComponent(search)}&cuisine=${encodeURIComponent(cuisine)}&minRating=${encodeURIComponent(minRating)}`,
      { auth: false }
    );
    $("#list").innerHTML =
      (data.restaurants || []).map(card).join("") || `<div class="card panel">No restaurants found.</div>`;
  } catch (e) {
    $("#list").innerHTML = `<div class="card panel">Failed to load. ${e.message}</div>`;
    toast(e.message);
  }
}

setupNav();
$("#applyBtn").onclick = load;
$("#search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") load();
});
load();
