// Calendário de exemplo: tocar num dia marca as leituras até ali e mostra as conquistas (Semente 1, Raiz 7, Fruto 30).
(() => {
  const cal = document.querySelector(".calendario");
  if (!cal) return;
  const dias = [...cal.querySelectorAll("button[data-dia]")];
  const total = cal.querySelector("[data-cal-total]");
  const conquistas = [...document.querySelectorAll(".conquista")];
  const icone = cal.querySelector("[data-cal-icone]"), nome = cal.querySelector("[data-cal-nome]"), falta = cal.querySelector("[data-cal-falta]");
  const titulo = (c) => c.querySelector("h3").textContent;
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
    // O espaço antes do dia 1 mostra a conquista atual e quanto falta para a próxima
    const atual = conquistas.filter((c) => n >= Number(c.dataset.min)).pop();
    const proxima = conquistas.find((c) => n < Number(c.dataset.min));
    const resta = proxima ? Number(proxima.dataset.min) - n : 0;
    icone.replaceChildren(atual.querySelector("svg").cloneNode(true));
    nome.textContent = titulo(atual);
    falta.textContent = proxima ? `${resta === 1 ? "Falta" : "Faltam"} ${resta} para ${titulo(proxima)}` : "Jornada concluída";
  });
})();
