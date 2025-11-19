const cards = document.querySelectorAll(".card-projeto");
const modalProjeto = document.getElementById("modal-projeto");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalImg = document.getElementById("modal-img");
const modalLink = document.getElementById("modal-link");
const closeBtn = document.querySelector(".close-modal"); // correto

cards.forEach(card => {
    card.addEventListener("click", () => {
        modalImg.src = card.dataset.img;
        modalTitle.textContent = card.dataset.title;
        modalDesc.textContent = card.dataset.desc;
        modalLink.href = card.dataset.link;

        modalProjeto.style.display = "flex";
    });
});

closeBtn.addEventListener("click", () => {
    modalProjeto.style.display = "none";
});

// Fechar clicando fora
modalProjeto.addEventListener("click", (e) => {
    if (e.target === modalProjeto) {
        modalProjeto.style.display = "none";
    }
});