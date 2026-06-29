import { clearAuth, isLoggedIn } from "./auth.js";
import { toast } from "./ui.js";

export function setupNav() {
  const logged = isLoggedIn();
  const logoutBtn = document.querySelector("#logoutBtn");
  const loginBtn = document.querySelector("#loginBtn");

  if (logoutBtn) logoutBtn.style.display = logged ? "inline-block" : "none";
  if (loginBtn) loginBtn.style.display = logged ? "none" : "inline-block";

  if (logoutBtn) {
    logoutBtn.onclick = () => {
      clearAuth();
      toast("Logged out");
      setupNav();
    };
  }
}

