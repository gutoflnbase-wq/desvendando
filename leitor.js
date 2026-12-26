// Troca a história (cena, pergunta, referência e textos juntos) e a parte da leitura.
// A parte escolhida continua ao trocar de história.
(() => {
  const leitor = document.querySelector(".leitor");
  if (!leitor) return;
  const paginas = [...leitor.querySelectorAll(".pagina")];
  let historia = "davi", parte = "historia";

  const mostrar = () => {
    leitor.querySelectorAll("button[data-historia]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.historia === historia)));
    paginas.forEach((p) => p.classList.toggle("aberta", p.dataset.historia === historia));
    leitor.querySelectorAll("[role=tab]").forEach((b) => {
      const aberta = b.dataset.parte === parte;
      b.setAttribute("aria-selected", String(aberta));
      b.tabIndex = aberta ? 0 : -1;
    });
    leitor.querySelectorAll(".parte").forEach((p) => p.classList.toggle("aberta", p.dataset.parte === parte));
  };
  leitor.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.historia && b.dataset.historia !== historia) {
      historia = b.dataset.historia;
      paginas.forEach((p) => p.classList.toggle("trocou", p.dataset.historia === historia));
    }
    if (b.dataset.parte) parte = b.dataset.parte;
    mostrar();
  });
  // Setas, Home e End percorrem as abas
  leitor.addEventListener("keydown", (e) => {
    const aba = e.target.closest("[role=tab]");
    if (!aba) return;
    const abas = [...aba.parentElement.children], i = abas.indexOf(aba), n = abas.length;
    const j = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    const alvo = abas[(j + n) % n];
    parte = alvo.dataset.parte;
    mostrar();
    alvo.focus();
  });

  // Cena de Davi: parte do vale inteiro e se aproxima uma vez, quando entra na tela com a imagem pronta.
  const cena = leitor.querySelector('.pagina[data-historia="davi"] .cena');
  const adiantar = () => leitor.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = "eager"));
  if (!("IntersectionObserver" in window) || document.documentElement.classList.contains("estatico")) return;
  cena.classList.add("espera");
  const olho = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    olho.disconnect();
    cena.querySelector("img").decode().catch(() => {}).then(() => {
      requestAnimationFrame(() => cena.classList.remove("espera"));
      adiantar(); // as outras duas cenas ficam prontas para a troca
    });
  }, { threshold: 0.4 });
  olho.observe(cena);
})();
