function criarHTMLCarta(carta){

  return `
    <div class="conteudo-carta">

      <h3 class="nome-carta">
        ${carta.nome}
      </h3>

      <div class="overall-carta">
        ${carta.overall}
      </div>

    </div>
  `;
}

export function colocarCarta(id, carta){

  const slot =
    document.getElementById(id);

  slot.classList.remove("animar");

  slot.innerHTML =
    criarHTMLCarta(carta);

  setTimeout(() => {
    slot.classList.add("animar");
  }, 50);

}