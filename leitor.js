// Troca a história e a parte da leitura. A parte escolhida continua ao trocar de história.
(() => {
  const leitor = document.querySelector(".leitor");
  if (!leitor) return;
  let historia = "davi", parte = "historia";
  const mostrar = () => {
    leitor.querySelectorAll("button[data-historia]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.historia === historia)));
    leitor.querySelectorAll("button[data-parte]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.parte === parte)));
    leitor.querySelectorAll(".pagina").forEach((p) => p.classList.toggle("aberta", p.dataset.historia === historia));
    leitor.querySelectorAll(".parte").forEach((p) => p.classList.toggle("aberta", p.dataset.parte === parte));
  };
  leitor.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.historia) historia = b.dataset.historia;
    if (b.dataset.parte) parte = b.dataset.parte;
    mostrar();
  });
})();
