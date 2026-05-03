const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const questionScreen = document.getElementById("question-screen");
const successScreen = document.getElementById("success-screen");

// YES klik
yesBtn.addEventListener("click", () => {
    questionScreen.classList.add("hidden");
    successScreen.classList.remove("hidden");
});

// nastavíme parent ako referenciu
const container = document.querySelector(".container");
container.style.position = "relative";

// pohyb v rámci kontajnera
function moveButton() {
    const maxX = container.clientWidth - noBtn.offsetWidth;
    const maxY = container.clientHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// klik = vždy sa presunie (nekonečne veľa krát)
noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveButton();
});