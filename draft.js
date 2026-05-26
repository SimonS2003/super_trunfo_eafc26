import { cartas } from "./cartas.js";

const areaCartas =
  document.getElementById("areaCartas");

// ----------------------
// ESTADO
// ----------------------

let indiceAtual = 0;

let cartasFinalizadas = [
  null,
  null,
  null,
  null,
  null
];

// 🔥 cartas disponíveis
let cartasDisponiveis = [...cartas];

let slotAtual = {
  carta: gerarCarta(),
  sorteios: 5
};

// ----------------------
// GERAR CARTA SEM REPETIR
// ----------------------

function gerarCarta(){

  // cartas restantes que ainda NÃO foram salvas
  const cartasRestantes =
    cartasDisponiveis.filter(carta => {

      return !cartasFinalizadas.some(cartaSalva =>
        cartaSalva &&
        cartaSalva.nome === carta.nome
      );
    });

  const random =
    Math.floor(Math.random() * cartasRestantes.length);

  return cartasRestantes[random];
}

// ----------------------
// RENDER
// ----------------------

function render(){

  document
  .querySelectorAll(".tooltip-sortear")
  .forEach(t => {
    t.style.opacity = "0";
  });

  areaCartas.innerHTML = "";

  for(let i = 0; i < 5; i++){

    // ----------------------
    // CARTA SALVA
    // ----------------------

    if(cartasFinalizadas[i]){

      const carta = cartasFinalizadas[i];

      areaCartas.innerHTML += `
        <div class="carta salva">

          <h3>${carta.nome}</h3>

          <div class="overall">
            ${carta.overall}
          </div>

          <p>SALVA</p>

        </div>
      `;

      continue;
    }

    // ----------------------
    // SLOT ATUAL
    // ----------------------

    if(i === indiceAtual){

      const carta = slotAtual.carta;

     areaCartas.innerHTML += `
  
  <div class="slot-carta">

    <div class="carta ativa">

      <h3>${carta.nome}</h3>

      <div class="overall">
        ${carta.overall}
      </div>

      <p>Pace: ${carta.pace}</p>
      <p>Shooting: ${carta.shooting}</p>
      <p>Passing: ${carta.passing}</p>
      <p>Dribbling: ${carta.dribbling}</p>
      <p>Defending: ${carta.defending}</p>
      <p>Physical: ${carta.physical}</p>

      <button
        class="btn-salvar"
        onclick="salvar()"
      >
        Salvar
      </button>

    </div>

    <!-- SETA -->
    <button
      class="btn-sortear"
      onclick="sortear()"
    >
    </button>

  </div>
`;

      continue;
    }

    // ----------------------
    // SLOT VAZIO
    // ----------------------

    areaCartas.innerHTML += `
      <div class="carta vazia">

        <h2>?</h2>

      </div>
    `;
  }

  // ----------------------
  // SALVA NO LOCALSTORAGE
  // ----------------------

  if(indiceAtual >= 5){

    localStorage.setItem(
      "cartasDoJogador",
      JSON.stringify(cartasFinalizadas)
    );

  }
  ativarTooltip();
}

// ----------------------
// SORTEAR
// ----------------------

window.sortear = function(){

  if(slotAtual.sorteios <= 0){

    salvar();
    return;
  }

  let novaCarta = gerarCarta();

  // evita repetir a MESMA carta atual
  while(novaCarta.nome === slotAtual.carta.nome){

    novaCarta = gerarCarta();
  }

  slotAtual.carta = novaCarta;

  slotAtual.sorteios--;

  if(slotAtual.sorteios <= 0){

    salvar();
    return;
  }

  render();
}

// ----------------------
// SALVAR
// ----------------------

window.salvar = function(){

  cartasFinalizadas[indiceAtual] =
    slotAtual.carta;

  indiceAtual++;

  if(indiceAtual < 5){

    slotAtual = {
      carta: gerarCarta(),
      sorteios: 5
    };
  }

  render();
}

function ativarTooltip(){

  const btnsSortear =
    document.querySelectorAll(".btn-sortear");

  btnsSortear.forEach(btn => {

    const tooltip =
  document.createElement("div");

tooltip.classList.add("tooltip-sortear"); 

    tooltip.innerText =
  `Sortear: (${slotAtual.sorteios})`;

    tooltip.style.position = "fixed";
    tooltip.style.background = "#111";
    tooltip.style.color = "white";
    tooltip.style.padding = "5px 10px";
    tooltip.style.borderRadius = "8px";
    tooltip.style.fontSize = "12px";
    tooltip.style.pointerEvents = "none";
    tooltip.style.opacity = "0";
    tooltip.style.transition = "0.2s";
    tooltip.style.zIndex = "999";

    document.body.appendChild(tooltip);

    btn.addEventListener("mousemove", e => {

  tooltip.innerText =
    `Sortear: (${slotAtual.sorteios})`;

  tooltip.style.left =
    e.clientX + 15 + "px";

  tooltip.style.top =
    e.clientY + 15 + "px";

  tooltip.style.opacity = "1";
});

    btn.addEventListener("mouseleave", () => {

      tooltip.style.opacity = "0";
    });

  });

}



// ----------------------
// INICIAR
// ----------------------

render();