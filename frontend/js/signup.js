import { apiFetch } from "./api.js";
import { setAuth } from "./auth.js";
import { $, setLoading, toast } from "./ui.js";

$("#signupBtn").onclick = async () => {
  const btn = $("#signupBtn");
  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const password = $("#password").value;

  if (!name || !email || !password) return toast("Fill all fields");

  setLoading(btn, true);
  try {
    const data = await apiFetch("/api/auth/register", { method: "POST", auth: false, body: { name, email, password } });
    setAuth(data.token, data.user);
    toast("Account created!");
    setTimeout(() => (window.location.href = "index.html"), 350);
  } catch (e) {
    toast(e.message);
  } finally {
    setLoading(btn, false);
  }
};

