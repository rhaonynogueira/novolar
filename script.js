/* =========================================================
   CONFIGURAÇÕES — edite aqui
   ========================================================= */

// Confirme a chave com a ONG antes de publicar o site.
const CHAVE_PIX = "lardospancinhas@gmail.com";
const INSTAGRAM = "https://www.instagram.com/lardospancinhas/";

// Planos do seu primeiro projeto. Teste cada link antes de publicar.
// panca: tamanho da barriga do jumento no card (1 = normal).
const PLANOS = [
  {
    nome: "Doador Bronze",
    valor: 10,
    itens: ["Ajuda a comprar cerca de 4 kg de ração"],
    cor: "bronze",
    panca: 0.66,
    pagamento: "https://pag.ae/8199X3XKq",
  },
  {
    nome: "Doador Prata",
    valor: 30,
    itens: ["Ração", "Feno"],
    cor: "prata",
    panca: 0.92,
    pagamento: "https://pag.ae/8199YsShH",
  },
  {
    nome: "Doador Ouro",
    valor: 50,
    itens: ["Ração", "Feno", "Petiscos"],
    cor: "ouro",
    panca: 1.2,
    pagamento: "https://pag.ae/8199-8bXb",
    destaque: "Nossa sugestão",
  },
  {
    nome: "Doador Diamante",
    valor: 100,
    itens: ["Ração e feno", "Medicações", "Contas fixas do abrigo"],
    cor: "diamante",
    panca: 1.48,
    pagamento: "https://pag.ae/819a18xTM",
  },
];

// Benefícios que aparecem em todos os planos
const EM_TODOS = ["Certificado digital de adoção", "Atualizações exclusivas"];

/* =========================================================
   Desenho do jumento
   ========================================================= */
function desenharJumento() {
  return `
  <svg viewBox="0 0 400 420" role="img" aria-label="Desenho de um jumento sorridente e barrigudo">
    <ellipse class="j-sombra" cx="200" cy="398" rx="130" ry="14"/>
    <g class="j-corpo">
      <path class="j-rabo" d="M284 300 C 335 292, 345 330, 338 356"/>
      <path class="j-escuro" d="M338 346 c 18 16 10 40 -4 44 c -12 -12 -12 -30 4 -44z"/>
      <ellipse class="j-pelo" cx="200" cy="292" rx="102" ry="94"/>
      <ellipse class="j-claro" cx="200" cy="312" rx="72" ry="64"/>
      <path class="j-umbigo" d="M193 335 q 7 7 14 0"/>
    </g>
    <g>
      <rect class="j-pelo j-contorno" x="140" y="322" width="46" height="74" rx="21"/>
      <rect class="j-pelo j-contorno" x="214" y="322" width="46" height="74" rx="21"/>
      <path class="j-escuro" d="M140 374 h46 v2 a21 21 0 0 1 -21 21 h-4 a21 21 0 0 1 -21 -21z"/>
      <path class="j-escuro" d="M214 374 h46 v2 a21 21 0 0 1 -21 21 h-4 a21 21 0 0 1 -21 -21z"/>
    </g>
    <g class="j-cabeca">
      <g class="j-orelha j-orelha-e">
        <path class="j-pelo" d="M158 112 C 106 96, 74 42, 86 8 C 124 12, 170 54, 182 100 Z"/>
        <path class="j-rosa" d="M154 96 C 123 80, 100 50, 99 28 C 124 36, 152 64, 164 92 Z"/>
      </g>
      <g class="j-orelha j-orelha-d">
        <path class="j-pelo" d="M242 112 C 294 96, 326 42, 314 8 C 276 12, 230 54, 218 100 Z"/>
        <path class="j-rosa" d="M246 96 C 277 80, 300 50, 301 28 C 276 36, 248 64, 236 92 Z"/>
      </g>
      <path class="j-pelo j-contorno" d="M200 82 C 260 82, 282 130, 272 178 C 265 214, 262 262, 200 262 C 138 262, 135 214, 128 178 C 118 130, 140 82, 200 82 Z"/>
      <path class="j-escuro" d="M170 90 C 172 66, 190 62, 192 74 C 198 52, 220 58, 214 76 C 228 66, 240 80, 228 94 C 210 84, 188 84, 170 90 Z"/>
      <ellipse class="j-claro" cx="165" cy="147" rx="21" ry="25"/>
      <ellipse class="j-claro" cx="235" cy="147" rx="21" ry="25"/>
      <g class="j-olhos">
        <ellipse class="j-olho" cx="167" cy="150" rx="10" ry="13"/>
        <ellipse class="j-olho" cx="233" cy="150" rx="10" ry="13"/>
        <circle class="j-brilho" cx="171" cy="145" r="4"/>
        <circle class="j-brilho" cx="237" cy="145" r="4"/>
      </g>
      <ellipse class="j-claro j-contorno" cx="200" cy="222" rx="63" ry="46"/>
      <ellipse class="j-escuro" cx="177" cy="210" rx="7" ry="10" transform="rotate(20 177 210)"/>
      <ellipse class="j-escuro" cx="223" cy="210" rx="7" ry="10" transform="rotate(-20 223 210)"/>
      <path class="j-boca" d="M174 237 Q 200 260 226 237"/>
      <g class="j-flor" transform="translate(252 100)">
        <circle cx="0" cy="-14" r="13"/><circle cx="13" cy="-4" r="13"/><circle cx="8" cy="12" r="13"/>
        <circle cx="-8" cy="12" r="13"/><circle cx="-13" cy="-4" r="13"/>
        <circle class="j-miolo" cx="0" cy="0" r="8"/>
      </g>
    </g>
  </svg>`;
}

document.querySelectorAll(".jumento").forEach((el) => {
  el.innerHTML = desenharJumento();
  el.style.setProperty("--panca", el.dataset.panca);
});

/* =========================================================
   Cards dos planos
   ========================================================= */
const real = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const lista = document.getElementById("lista-planos");

PLANOS.forEach((plano) => {
  const card = document.createElement("article");
  card.className = `card card-${plano.cor}${plano.destaque ? " card-destaque" : ""}`;
  card.innerHTML = `
    ${plano.destaque ? `<p class="selo">${plano.destaque}</p>` : ""}
    <div class="card-cena">
      <div class="jumento" style="--panca:${plano.panca}">${desenharJumento()}</div>
    </div>
    <div class="card-corpo">
      <h3>${plano.nome}</h3>
      <p class="preco"><strong>${real(plano.valor)}</strong> <span>por mês</span></p>
      <ul>${[...plano.itens, ...EM_TODOS].map((t) => `<li>${t}</li>`).join("")}</ul>
      <a class="botao" href="${plano.pagamento}" target="_blank" rel="noopener" aria-label="Adotar esse plano: ${plano.nome}">Adotar esse plano</a>
    </div>`;
  lista.appendChild(card);
});

/* =========================================================
   Janela de pagamento
   ========================================================= */
const janela = document.getElementById("janela");
const retorno = document.getElementById("retorno");

document.getElementById("doar-livre").addEventListener("click", () => {
  retorno.textContent = "";
  janela.showModal();
});

document.getElementById("chave-pix").textContent = CHAVE_PIX;
document.getElementById("link-instagram").href = INSTAGRAM;
janela.querySelector(".fechar").addEventListener("click", () => janela.close());
janela.addEventListener("click", (e) => { if (e.target === janela) janela.close(); });

document.getElementById("copiar-pix").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CHAVE_PIX);
    retorno.textContent = "Chave Pix copiada.";
  } catch {
    retorno.textContent = "Não foi possível copiar. Selecione a chave e copie manualmente.";
  }
});

/* =========================================================
   Compartilhar
   ========================================================= */
const compartilhar = document.getElementById("compartilhar");
compartilhar.addEventListener("click", async () => {
  const dados = { title: document.title, text: "Adote um Pancinha!", url: location.href };
  try {
    if (navigator.share) {
      await navigator.share(dados);
    } else {
      await navigator.clipboard.writeText(location.href);
      compartilhar.textContent = "Link copiado";
    }
  } catch { /* a pessoa fechou o menu de compartilhamento */ }
});

/* =========================================================
   Fotos opcionais: esconde o espaço se o arquivo não existir
   ========================================================= */
document.querySelectorAll("img[data-foto]").forEach((img) => {
  const remover = () => (img.closest("figure") || img).remove();
  if (img.complete && img.naturalWidth === 0) remover();
  else img.addEventListener("error", remover);
});

/* =========================================================
   Botão fixo (celular): some na abertura, nos planos e no fim
   ========================================================= */
const fixo = document.querySelector(".fixo");
const visiveis = new Set();
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target));
  fixo.classList.toggle("aparece", visiveis.size === 0);
});
document.querySelectorAll(".abertura, .planos, .fechamento, .rodape").forEach((s) => observador.observe(s));
