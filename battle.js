import { gerarMao } from "./battle_functions/gerar_mao.js";
import { colocarCarta } from "./battle_functions/colocar_carta.js";

const cartas =
  JSON.parse(
    localStorage.getItem("cartasDoJogador")
  ) || [];

const maoJogador =
  document.querySelector(".mao-jogador");

let rodadaEmAndamento = false;

function cartaAleatoria(){

  return cartas[
    Math.floor(Math.random() * cartas.length)
  ];

}

function jogarRodada(cartaJogador){

  maoJogador.innerHTML = "";

  if(rodadaEmAndamento) return;

rodadaEmAndamento = true;

  /* JOGADOR */
  colocarCarta("carta3", cartaJogador);

  /* CPU TOPO */
  setTimeout(() => {

    colocarCarta(
      "carta1",
      cartaAleatoria()
    );

  }, 500);

  /* CPU DIREITA */
  setTimeout(() => {

    colocarCarta(
      "carta2",
      cartaAleatoria()
    );

  }, 1000);

  /* CPU ESQUERDA */
  setTimeout(() => {

    colocarCarta(
      "carta4",
      cartaAleatoria()
    );

  }, 1500);

  /* NOVA MÃO */
  setTimeout(() => {

    rodadaEmAndamento = false;

  }, 2500);

}

rodadaEmAndamento = false;
gerarMao(
  cartas,
  maoJogador,
  jogarRodada
);