export function gerarMao(
  cartas,
  maoJogador,
  jogarRodada
){

  maoJogador.innerHTML = "";

  const cartasValidas =
    cartas.filter(c => c);

  for(let i = 0; i < cartasValidas.length; i++){

    const carta = cartasValidas[i];

    const div =
      document.createElement("div");

    div.classList.add("carta-escolha");

    div.innerHTML = `
      <h3>${carta.nome}</h3>

      <div class="overall-escolha">
        ${carta.overall}
      </div>
    `;

    div.onclick = () => {
      jogarRodada(carta);
    };

    maoJogador.appendChild(div);
  }

}