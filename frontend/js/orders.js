import { apiFetch } from "./api.js";
import { requireLogin } from "./auth.js";
import { setupNav } from "./nav.js";
import { $, money, toast } from "./ui.js";

requireLogin();
setupNav();

function row(o) {
  const items = (o.items || [])
    .slice(0, 2)
    .map((x) => x.name)
    .join(", ");

  return `
    <div class="item">
      <div style="flex:1">
        <div class="item-title">Order #${String(o._id).slice(-6)} <span class="pill">${o.status}</span></div>
        <div class="small">${new Date(o.createdAt).toLocaleString()} • ${items}${(o.items?.length || 0) > 2 ? "..." : ""}</div>
      </div>
      <span class="pill rating">${money(o.totalPrice)}</span>
    </div>
  `;
}

async function load() {
  $("#orders").innerHTML = `<span class="spinner"></span>Loading orders...`;
  try {
    const data = await apiFetch("/api/orders/user");
    const orders = data.orders || [];
    $("#orders").innerHTML = orders.map(row).join("") || `<div class="small">No orders yet.</div>`;
  } catch (e) {
    $("#orders").innerHTML = `<div class="small">Failed: ${e.message}</div>`;
    toast(e.message);
  }
}

load();

