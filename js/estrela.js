function createStars() {
    const sky = document.getElementById("sky");
    const qtd = localStorage.getItem("qtdEstrela");

    if (!qtd) {
        return;
    }

    sky.innerHTML = "";

    for (let i = 0; i < qtd; i++) {
        const star = document.createElement("div");
        star.classList.add("star");

        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${Math.random() * window.innerWidth}px`;
        star.style.top = `${Math.random() * window.innerHeight}px`;

        const hue = Math.floor(Math.random() * 360); // 0–360
        star.style.backgroundColor = `hsl(${hue}, 100%, 80%)`;

        star.style.animationDuration = `${Math.random() * 2 + 1}s`;

        sky.appendChild(star);
    }

}

const salvarQtd = () => {
    const qtd = document.querySelector(".valorEstrela").value;
    if (!qtd) {
        alert("Digite algum valor para gerar as estrelas");
    }

    localStorage.setItem("qtdEstrela", qtd);

    createStars();
}

window.onload = () => {
    createStars();
};