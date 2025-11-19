const menu = document.querySelector('.menu');
const btn = document.querySelector('.btn');

btn.addEventListener('click', () =>{
    menu.classList.toggle('fechar');
})

const btnModal = document.querySelector('.btn-modal-curriculo');
const modal = document.querySelector('.modal-curriculo');

btnModal.addEventListener("click", () => {
    modal.classList.toggle('ativo');
})

const btnClose = document.querySelector('.btn-close-modal').addEventListener("click", () => {
    modal.classList.remove("ativo");
})