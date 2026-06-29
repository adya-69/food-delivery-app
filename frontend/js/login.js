import { apiFetch } from "./api.js";
import { setAuth } from "./auth.js";
import { $, setLoading, toast } from "./ui.js";

$("#loginBtn").onclick = async () => {
  const btn = $("#loginBtn");
  const email = $("#email").value.trim();
  const password = $("#password").value;

  if (!email || !password) return toast("Enter email and password");

  setLoading(btn, true);
  try {
    const data = await apiFetch("/api/auth/login", { method: "POST", auth: false, body: { email, password } });
    setAuth(data.token, data.user);
    toast("Welcome back!");
    setTimeout(() => (window.location.href = "index.html"), 350);
  } catch (e) {
    toast(e.message);
  } finally {
    setLoading(btn, false);
  }
};

