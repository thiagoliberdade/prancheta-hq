// Menu: abre um grupo por vez e fecha ao escolher, clicar fora ou apertar Esc
(() => {
  const grupos = [...document.querySelectorAll("nav details")], fechar = menos => grupos.forEach(d => { if (d !== menos) d.open = false; });
  grupos.forEach(d => d.addEventListener("toggle", () => { if (d.open) fechar(d); }));
  document.addEventListener("click", e => { const d = e.target.closest("nav details"); if (!d || e.target.closest("nav details a")) fechar(); });
  document.addEventListener("keydown", e => { if (e.key !== "Escape") return; const d = grupos.find(g => g.open); if (d) { d.open = false; d.querySelector("summary").focus(); } });
})();
