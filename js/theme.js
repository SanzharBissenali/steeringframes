(function(){
  const root = document.documentElement, KEY = "sf-theme", mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  try { const q = new URLSearchParams(location.search).get("theme"); if (q === "dark" || q === "light") saved = q; } catch (e) {}
  const os = () => mq && mq.matches ? "dark" : "light";
  function set(m){
    root.setAttribute("data-theme", m);
    const b = document.querySelector(".themetog");
    if (b){ b.setAttribute("aria-label", m === "dark" ? "Switch to light mode" : "Switch to dark mode"); b.setAttribute("aria-pressed", String(m === "dark")); b.title = b.getAttribute("aria-label"); }
  }
  set(saved === "dark" || saved === "light" ? saved : os());
  if (mq && mq.addEventListener) mq.addEventListener("change", () => { if (!saved) set(os()); });
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.querySelector(".themetog"); if (!b) return;
    set(root.getAttribute("data-theme"));
    b.addEventListener("click", () => { const m = root.getAttribute("data-theme") === "dark" ? "light" : "dark"; saved = m;
      try { localStorage.setItem(KEY, m); } catch (e) {} set(m); });
  });
})();
