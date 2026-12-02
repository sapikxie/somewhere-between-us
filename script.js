// ======================================
// ELEMENT WEBSITE
// ======================================

const gameScreen = document.getElementById("gameScreen");
const transitionScreen = document.getElementById("transitionScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");

const flowers = document.querySelectorAll(".flower");
const counter = document.getElementById("counter");
const basketContent = document.querySelector(".basket-content");
const gameModal = document.getElementById("gameModal");

const toTransition = document.getElementById("toTransition");
const toEnvelope = document.getElementById("toEnvelope");
const openLetter = document.getElementById("openLetter");


// ======================================
// BACKSOUND
// ======================================

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {
    backgroundMusic.volume = 0.35;
    backgroundMusic.loop = true;
}


// ======================================
// PINDAH HALAMAN
// ======================================

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach((item) => {
        item.classList.remove("active");
    });

    screen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ======================================
// MINI GAME MENGUMPULKAN BUNGA
// ======================================

let collectedFlowers = 0;
const totalFlowers = flowers.length;

flowers.forEach((flower) => {

    flower.addEventListener("click", () => {

        if (flower.classList.contains("collected")) {
            return;
        }

        flower.classList.add("collected");

        collectedFlowers++;

        counter.textContent = `${collectedFlowers} / ${totalFlowers}`;

        const flowerEmoji = document.createElement("span");
        flowerEmoji.textContent = flower.textContent;

        basketContent.appendChild(flowerEmoji);

        if (collectedFlowers === totalFlowers) {

            setTimeout(() => {
                gameModal.classList.add("show");
            }, 600);

        }

    });

});


// ======================================
// TOMBOL CONTINUE
// ======================================

toTransition.addEventListener("click", () => {

    gameModal.classList.remove("show");

    showScreen(transitionScreen);

});


// ======================================
// TOMBOL MENUJU AMPLOP
// ======================================

toEnvelope.addEventListener("click", () => {

    showScreen(envelopeScreen);

});


// ======================================
// MEMBUKA SURAT + MEMUTAR MUSIK
// ======================================

openLetter.addEventListener("click", () => {

    showScreen(letterScreen);

    if (backgroundMusic) {
        backgroundMusic.play().catch((error) => {
            console.log("Musik belum bisa diputar:", error);
        });
    }

});


// ======================================
// FOTO DAN PLACEHOLDER
// ======================================

document.querySelectorAll(".photo-frame img").forEach((img) => {

    const placeholder = img.nextElementSibling;

    function checkImage() {

        if (img.complete && img.naturalWidth > 0) {
            placeholder.style.display = "none";
            img.style.display = "block";
        } else {
            placeholder.style.display = "flex";
            img.style.display = "none";
        }

    }

    img.addEventListener("load", checkImage);
    img.addEventListener("error", checkImage);

    checkImage();

});