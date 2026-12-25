// Calendário de exemplo: tocar num dia marca as leituras até ali e mostra as conquistas (Semente 1, Raiz 7, Fruto 30).
(() => {
  const cal = document.querySelector(".calendario");
  if (!cal) return;
  const dias = [...cal.querySelectorAll("button[data-dia]")];
  const total = cal.querySelector("[data-cal-total]");
  const conquistas = document.querySelectorAll(".conquista");
  cal.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-dia]");
    if (!b) return;
    const n = Number(b.dataset.dia);
    dias.forEach((d) => {
      d.classList.toggle("feito", Number(d.dataset.dia) <= n);
      d.setAttribute("aria-pressed", String(d === b));
    });
    total.textContent = n;
    conquistas.forEach((c) => {
      const min = Number(c.dataset.min);
      c.classList.toggle("ganha", n >= min);
      c.querySelector(".conquista-estado").textContent = n >= min ? "Conquistado" : `${n}/${min}`;
    });
  });
})();
