let primeraCarta = null;
let segundaCarta = null;
let bloqueo = false;

// 2 PARES
const baseURL = "imagenes/";
const nombres = ["img1.jpg", "img2.jpg"];
const imagenes = nombres.map(nombre => baseURL + nombre);

const tablero = document.getElementById("tablero");

// POSICIONES EN LAS 4 ESQUINAS
const posiciones = [
    { top: "5%", left: "5%" },      // arriba izquierda
    { top: "5%", right: "5%" },     // arriba derecha
    { bottom: "5%", left: "5%" },   // abajo izquierda
    { bottom: "5%", right: "5%" }   // abajo derecha
];

function crearTablero() {

    const cartas = imagenes.concat(imagenes);
    cartas.sort(() => Math.random() - 0.5);

    cartas.forEach((imagen, index) => {

        const carta = document.createElement("div");
        carta.classList.add("carta");
        carta.dataset.imagen = imagen;

        // POSICIONAR EN ESQUINAS
        carta.style.top = posiciones[index].top || "";
        carta.style.left = posiciones[index].left || "";
        carta.style.right = posiciones[index].right || "";
        carta.style.bottom = posiciones[index].bottom || "";

        const frente = document.createElement("div");
        frente.classList.add("frente");

        const atras = document.createElement("div");
        atras.classList.add("atras");

        const img = document.createElement("img");
        img.src = imagen;

        atras.appendChild(img);

        carta.appendChild(frente);
        carta.appendChild(atras);

        carta.addEventListener("click", () => {

            if (bloqueo) return;
            if (carta === primeraCarta || carta.classList.contains("volteada")) return;

            carta.classList.add("volteada");

            if (!primeraCarta) {

                primeraCarta = carta;

            } else {

                segundaCarta = carta;
                bloqueo = true;

                if (primeraCarta.dataset.imagen === segundaCarta.dataset.imagen) {

                    primeraCarta = null;
                    segundaCarta = null;
                    bloqueo = false;

                } else {

                    setTimeout(() => {
                        primeraCarta.classList.remove("volteada");
                        segundaCarta.classList.remove("volteada");

                        primeraCarta = null;
                        segundaCarta = null;
                        bloqueo = false;
                    }, 800);
                }
            }
        });

        tablero.appendChild(carta);
    });
}

crearTablero();
