const modalEstrela = document.querySelector(".cont-editar-estrela");

const btnCloseModalEstrela = document.querySelector(".close-modal-qtdEstrela").addEventListener("click", () => {
    modalEstrela.classList.toggle("ativo");
});

const btnContModalEstrela = document.getElementById("btn-estrela").addEventListener("click", () => {
    modalEstrela.classList.toggle("ativo");
});

window.addEventListener('click', (event) => {
    if (event.target === modalEstrela) {
        modalEstrela.classList.remove("ativo");
    }
});