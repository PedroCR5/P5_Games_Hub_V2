import { temaMemoryInicial } from "../main";
import { gameOca } from "./laOca/laOca";
import { gameMemory } from "./memory/memory";
import { gameTresEnRaya, initializationCells, printTresEnRaya, printTresEnRayaTable } from "./tresEnRaya/tresEnRaya";

export function selectOrReturnGame() { // Entrar en el juego al pulsar en la pantalla principal
  let tresEnRayaClickAJugar = document.getElementById("tresEnRayaSelect");
  tresEnRayaClickAJugar.addEventListener('click', () => {
    document.getElementById("tresEnRaya").style.display = "flex";
    document.getElementById("divNav").style.display = "none";
    printTresEnRayaTable();
    initializationCells();
  });

  let laOcaClickAJugar = document.getElementById("laOcaSelect");
  laOcaClickAJugar.addEventListener('click', () => {
    document.getElementById("laOca").style.display = "flex";
    document.getElementById("divNav").style.display = "none";
  });

  let memoryClickAJugar = document.getElementById("memorySelect");
  memoryClickAJugar.addEventListener('click', () => {
    document.getElementById("memory").style.display = "flex";
    document.getElementById("divNav").style.display = "none";
  });

  // Volver a la pantalla principal para cambiar de juego o reiniciar el mismo
  let tresEnRayaClickOtroJuego = document.getElementById("tresEnRayaReturnToNav");
  tresEnRayaClickOtroJuego.addEventListener('click', () => {
    document.getElementById("tresEnRaya").style.display = "none";
    document.getElementById("divNav").style.display = "flex";
  });

  let laOcaClickOtroJuego = document.getElementById("laOcaReturnToNav");
  laOcaClickOtroJuego.addEventListener('click', () => {
    document.getElementById("laOca").style.display = "none";
    document.getElementById("divNav").style.display = "flex";
    document.getElementById("buttonPlayersContainer").remove();
    gameOca();
  });

  let memoryClickOtroJuego = document.getElementById("memoryReturnToNav");
  memoryClickOtroJuego.addEventListener('click', () => {
    document.getElementById("memory").style.display = "none";
    document.getElementById("divNav").style.display = "flex";
    gameMemory(`${temaMemoryInicial}`);
  });
}