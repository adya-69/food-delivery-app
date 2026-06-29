import { apiFetch } from "./api.js";
import { requireLogin } from "./auth.js";
import { setupNav } from "./nav.js";
import { $, toast, setLoading } from "./ui.js";

requireLogin();
setupNav();

async function load() {
  try {
    const data = await apiFetch("/api/users/me");
    const u = data.user || {};
    $("#name").value = u.name || "";
    $("#phone").value = u.phone || "";
    $("#address").value = u.address || "";
    $("#emailLine").textContent = `Email: ${u.email || ""}${u.isAdmin ? " • Admin" : ""}`;
  } catch (e) {
    toast(e.message);
  }
}

$("#saveBtn").onclick = async () => {
  const btn = $("#saveBtn");
  setLoading(btn, true);
  try {
    await apiFetch("/api/users/me", {
      method: "PUT",
      body: {
        name: $("#name").value.trim(),
        phone: $("#phone").value.trim(),
        address: $("#address").value.trim()
      }
    });
    toast("Profile updated");
  } catch (e) {
    toast(e.message);
  } finally {
    setLoading(btn, false);
  }
};

load();

