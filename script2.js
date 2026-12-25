
/* =====================================
   1. ELEMENTS
===================================== */

const starsContainer = document.getElementById("stars");
const heartsContainer = document.getElementById("hearts");

const waxSeal = document.getElementById("waxSeal");
const envelope = document.getElementById("envelope");
const mainPage = document.getElementById("mainPage");

const birthdayReveal = document.getElementById("birthdayReveal");
const countdownScreen = document.getElementById("countdownScreen");
const countdownNumber = document.getElementById("countdownNumber");
const birthdayScreen = document.getElementById("birthdayScreen");

const continueButton = document.getElementById("continueButton");

const matrixCanvas = document.getElementById("matrixCanvas");


/* =====================================
   2. STARS
===================================== */

function createStars() {

    for (let i = 0; i < 65; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        starsContainer.appendChild(star);
    }
}


/* =====================================
   3. FALLING HEARTS
===================================== */

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";

    const duration = Math.random() * 6 + 8;

    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}


/* =====================================
   4. MATRIX RAIN
===================================== */

const ctx = matrixCanvas.getContext("2d");

const characters = "01アイウエオカキクケコサシスセソ";

const fontSize = 16;

let columns = 0;
let drops = [];

let matrixAnimation;
let matrixRunning = false;

function resizeMatrix() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    matrixCanvas.width = window.innerWidth * dpr;
    matrixCanvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    columns = Math.ceil(window.innerWidth / fontSize);

    drops = Array.from(
        { length: columns },
        () => Math.random() * -40
    );
}

function drawMatrix() {

    ctx.fillStyle = "rgba(2, 9, 20, 0.12)";

    ctx.fillRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const character =
            characters[
                Math.floor(Math.random() * characters.length)
            ];

        ctx.fillStyle = "#21bde8";

        ctx.fillText(
            character,
            i * fontSize,
            drops[i] * fontSize
        );

        if (
            drops[i] * fontSize > window.innerHeight &&
            Math.random() > 0.975
        ) {
            drops[i] = 0;
        }

        drops[i] += 0.45;
    }
}

function animateMatrix() {

    if (!matrixRunning) return;

    drawMatrix();

    matrixAnimation = requestAnimationFrame(animateMatrix);
}

function startMatrix() {

    resizeMatrix();

    matrixRunning = true;

    if (matrixAnimation) {
        cancelAnimationFrame(matrixAnimation);
    }

    animateMatrix();
}


/* =====================================
   5. COUNTDOWN 3 - 2 - 1
===================================== */

function showCountdown() {

    const numbers = ["3", "2", "1"];

    let index = 0;

    countdownScreen.classList.add("show");

    function nextNumber() {

        if (index >= numbers.length) {

            countdownScreen.classList.remove("show");

            setTimeout(() => {
                showBirthdayText();
            }, 500);

            return;
        }

        countdownNumber.textContent = numbers[index];

        countdownNumber.classList.remove("play");

        // Reset animation
        void countdownNumber.offsetWidth;

        countdownNumber.classList.add("play");

        index++;

        setTimeout(nextNumber, 1200);
    }

    nextNumber();
}


/* =====================================
   6. BIRTHDAY TEXT ONE BY ONE
===================================== */

function showBirthdayText() {

    birthdayScreen.classList.add("show");

    const words = document.querySelectorAll(".reveal-word");

    words.forEach((word, index) => {

        setTimeout(() => {

            word.classList.add("show-word");

        }, 500 + (index * 1100));

    });

    // Tombol muncul setelah semua tulisan selesai
    const totalDelay = 500 + (words.length * 1100) + 700;

    setTimeout(() => {

        continueButton.classList.add("show-button");

    }, totalDelay);
}


/* =====================================
   7. OPEN ENVELOPE
===================================== */

let isOpened = false;

waxSeal.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;
    waxSeal.disabled = true;

    envelope.classList.add("envelope-opening");

    mainPage.style.transition = "opacity 0.7s ease";
    mainPage.style.opacity = "0";

    setTimeout(() => {

        mainPage.style.display = "none";

        birthdayReveal.classList.add("active");

        startMatrix();

        setTimeout(() => {

            showCountdown();

        }, 900);

    }, 800);
});


/* =====================================
   8. TAP TO CONTINUE
===================================== */

/* =====================================
   8. TAP TO CONTINUE
===================================== */

continueButton.addEventListener("click", function () {

    window.location.href = "halaman3.html";

});


/* =====================================
   9. WINDOW RESIZE
===================================== */

window.addEventListener("resize", function () {

    if (matrixRunning) {
        resizeMatrix();
    }

});


/* =====================================
   10. START EFFECTS
===================================== */

createStars();

setInterval(createHeart, 1000);
