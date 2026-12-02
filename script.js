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

const backgroundMusic = document.getElementById("backgroundMusic");

// ======================================
// BACKSOUND
// ======================================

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
// MINI GAME BUNGA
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
// MENUJU AMPLOP
// ======================================

toEnvelope.addEventListener("click", () => {
    showScreen(envelopeScreen);
});

// ======================================
// MEMBUKA SURAT + HUJAN AENII
// ======================================

openLetter.addEventListener("click", () => {

    // Pindahkan hujan Aenii keluar dari halaman surat
    // agar tidak terpotong oleh kertas surat.

    const rain = document.querySelector(".aenii-rain");

    if (rain) {
        document.body.appendChild(rain);
    }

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
