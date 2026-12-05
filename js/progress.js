(function(){
  if (window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()")) return;
  const r = document.documentElement; let q = false;
  function upd(){ q = false; const m = r.scrollHeight - innerHeight; r.style.setProperty("--read", m > 0 ? Math.min(1, scrollY / m) : 0); }
  addEventListener("scroll", () => { if (!q){ q = true; requestAnimationFrame(upd); } }, {passive: true});
  addEventListener("resize", upd); upd();
})();
