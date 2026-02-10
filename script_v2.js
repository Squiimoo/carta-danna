const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");
const btnNo = document.getElementById("btn-no");
const btnSi = document.getElementById("btn-si");
const modal = document.getElementById("mensaje-final");

document.addEventListener("click", (e) => {
    // Abrir/Cerrar sobre
    if (e.target.matches(".sobre") || e.target.matches(".solapa-derecha") || e.target.matches(".solapa-izquierda") || e.target.matches(".corazon")) {
        envoltura.classList.toggle("abierto");
        if (!envoltura.classList.contains("abierto")) {
            carta.classList.remove("abierta");
            envoltura.classList.remove("desactivar-sobre");
        }
    } 
    // Sacar carta
    else if (e.target.closest(".sobre")) {
        if (!carta.classList.contains("abierta")) {
            carta.classList.add("mostrar-carta");
            setTimeout(() => {
                carta.classList.remove("mostrar-carta");
                carta.classList.add("abierta");
            }, 600);
            envoltura.classList.add("desactivar-sobre");
        } else {
            // Solo bajar la carta si no es un botón
            if (!e.target.closest(".botones")) {
                carta.classList.remove("abierta");
                carta.classList.add("cerrando-carta");
                envoltura.classList.remove("desactivar-sobre");
                setTimeout(() => {
                    carta.classList.remove("cerrando-carta");
                    btnNo.style.transform = `translate(0px, 0px)`;
                }, 600);
            }
        }
    } 
});

// Botón No evasivo
const moverBoton = () => {
    const x = Math.random() * 100 - 50;
    const y = Math.random() * 100 - 50;
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
};
btnNo.addEventListener("mouseover", moverBoton);
btnNo.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverBoton();
});

// Botón Sí
btnSi.addEventListener("click", () => {
    modal.style.display = "flex";
});

function cerrarMensaje() {
    modal.style.display = "none";
}