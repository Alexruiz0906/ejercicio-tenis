const scoreTable = document.getElementById("tbody");
let scorePlayer1 = document.getElementById("scorePlayer1");
let scorePlayer2 = document.getElementById("scorePlayer2");
let gamesPlayer1 = document.getElementById("gamesPlayer1");
let gamesPlayer2 = document.getElementById("gamesPlayer2");
let setPlayer1 = document.getElementById("setPlayer1");
let setPlayer2 = document.getElementById("setPlayer2");
const btns = document.querySelectorAll("button");
const ganador = document.getElementById("GANADOR")
let puntosPlayer1 = 0;
let puntosPlayer2 = 0;
let juegosPlayer1 = 0;
let juegosPlayer2 = 0;
let setsPlayer1 = 0;
let setsPlayer2 = 0;
const puntos = ["0", "15", "30", "40 "];

function mostrarPuntos() {
    if (puntosPlayer1 >= 3 && puntosPlayer2 >= 3) {
        if (puntosPlayer1 === puntosPlayer2) {
            scorePlayer1.innerHTML = "40";
            scorePlayer2.innerHTML = "40";
        } else if (puntosPlayer1 > puntosPlayer2) {
            scorePlayer1.innerHTML = "Ad";
            scorePlayer2.innerHTML = "40";
        } else {
            scorePlayer1.innerHTML = "40";
            scorePlayer2.innerHTML = "Ad";
        }
    } else {
        scorePlayer1.innerHTML = puntos[puntosPlayer1];
        scorePlayer2.innerHTML = puntos[puntosPlayer2];
    }
}
function ganarJuego(jugador) {
    if (jugador === 1) {
        juegosPlayer1++;
        gamesPlayer1.innerHTML = juegosPlayer1;
    } else {
        juegosPlayer2++;
        gamesPlayer2.innerHTML = juegosPlayer2;
    }
    if (juegosPlayer1 >= 6 && juegosPlayer1 - juegosPlayer2 >= 2) {
        ganarSet(1);
    } else if (juegosPlayer2 >= 2 && juegosPlayer2 - juegosPlayer1 >= 2) {
        ganarSet(2);
    }

    puntosPlayer1 = 0;
    puntosPlayer2 = 0;
}
function sumarPuntos(jugador) {
    if (jugador === 1) {
        puntosPlayer1++;
    } else {
        puntosPlayer2++;
    }
    if (puntosPlayer1 >= 4 && puntosPlayer1 - puntosPlayer2 >= 2) {
        ganarJuego(1);
    } else if (puntosPlayer2 >= 4 && puntosPlayer2 - puntosPlayer1 >= 2) {
        ganarJuego(2);
    }
    mostrarPuntos();
}
function ganarSet(jugador) {
    if (jugador === 1) {
        setsPlayer1++;
        setPlayer1.innerHTML = setsPlayer1;
    } else {
        setsPlayer2++;
        setPlayer2.innerHTML = setsPlayer2;
    }
    juegosPlayer1 = 0
    juegosPlayer2 = 0
    gamesPlayer1.innerHTML = 0
    gamesPlayer2.innerHTML = 0
    
    if(setsPlayer1 === 3){
        ganarPartido(1)
    }
    else if(setsPlayer2 === 3){
        ganarPartido(2)
    }

}
function ganarPartido(jugador){
    if (jugador === 1){
        ganador.innerHTML = "GANADOR JUGADOR 1"
    }
    else{
        ganador.innerHTML = "GANADOR JUGADOR 2"
    }
}
btns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
        if (btn.classList.contains("btnPlayer1")) {
            sumarPuntos(1);
        } else if (btn.classList.contains("btnPlayer2")) {
            sumarPuntos(2);
        }
    });
});
