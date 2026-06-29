export function $(sel) {
  return document.querySelector(sel);
}

export function setLoading(btn, loading, text = "Loading...") {
  if (!btn) return;
  btn.disabled = !!loading;
  btn.dataset.oldText = btn.dataset.oldText || btn.textContent;
  btn.textContent = loading ? text : btn.dataset.oldText;
}

export function toast(message) {
  const el = document.querySelector("#toast");
  if (!el) {
    alert(message);
    return;
  }
  el.textContent = message;
  el.style.display = "block";
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => (el.style.display = "none"), 2200);
}

export function money(n) {
  return `₹${Number(n || 0).toFixed(0)}`;
}

