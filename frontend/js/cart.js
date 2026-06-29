import { apiFetch } from "./api.js";
import { requireLogin } from "./auth.js";
import { setupNav } from "./nav.js";
import { $, money, toast, setLoading } from "./ui.js";

requireLogin();
setupNav();

function row(it) {
  const line = it.price * it.qty;
  return `
    <div class="item">
      <img src="${it.image || ""}" alt="" />
      <div style="flex:1">
        <div class="item-title">${it.name}</div>
        <div class="small">${money(it.price)} • Line: ${money(line)}</div>
      </div>
      <div class="qty">
        <button class="btn" data-dec="${it.menuItemId}">-</button>
        <span class="badge">${it.qty}</span>
        <button class="btn" data-inc="${it.menuItemId}">+</button>
        <button class="btn" data-remove="${it.menuItemId}">Remove</button>
      </div>
    </div>
  `;
}

function compute(items) {
  const subtotal = items.reduce((s, x) => s + x.price * x.qty, 0);
  const deliveryFee = subtotal >= 499 ? 0 : items.length ? 40 : 0;
  const total = subtotal + deliveryFee;
  return { subtotal, deliveryFee, total };
}

async function load() {
  $("#items").innerHTML = `<span class="spinner"></span>Loading cart...`;
  try {
    const data = await apiFetch("/api/cart");
    const items = data.cart?.items || [];

    $("#items").innerHTML = items.map(row).join("") || `<div class="small">Cart is empty. Add items from a restaurant.</div>`;

    const { subtotal, deliveryFee, total } = compute(items);
    $("#summary").innerHTML = `
      <div class="row" style="justify-content:space-between"><span>Subtotal</span><b>${money(subtotal)}</b></div>
      <div class="row" style="justify-content:space-between"><span>Delivery</span><b>${money(deliveryFee)}</b></div>
      <div class="line"></div>
      <div class="row" style="justify-content:space-between"><span>Total</span><b>${money(total)}</b></div>
    `;

    $("#items").onclick = async (e) => {
      const inc = e.target?.dataset?.inc;
      const dec = e.target?.dataset?.dec;
      const rem = e.target?.dataset?.remove;
      const id = inc || dec || rem;

      if (!id) return;

      const current = items.find((x) => String(x.menuItemId) === String(id));
      if (!current) return;

      try {
        if (rem) {
          await apiFetch("/api/cart/remove", { method: "POST", body: { menuItemId: rem } });
        } else {
          const nextQty = inc ? current.qty + 1 : current.qty - 1;
          await apiFetch("/api/cart/qty", { method: "POST", body: { menuItemId: id, qty: nextQty } });
        }
        await load();
      } catch (err) {
        toast(err.message);
      }
    };
  } catch (e) {
    $("#items").innerHTML = `Failed: ${e.message}`;
    toast(e.message);
  }
}

$("#placeBtn").onclick = async () => {
  const btn = $("#placeBtn");
  const address = $("#address").value.trim();
  const paymentMethod = $("#payment").value;

  if (!address) return toast("Enter delivery address");

  setLoading(btn, true);
  try {
    const data = await apiFetch("/api/orders", { method: "POST", body: { address, paymentMethod } });
    toast(`Order placed: ${String(data.order?._id || "").slice(-6)}`);
    setTimeout(() => (window.location.href = "orders.html"), 450);
  } catch (e) {
    toast(e.message);
  } finally {
    setLoading(btn, false);
  }
};

load();

