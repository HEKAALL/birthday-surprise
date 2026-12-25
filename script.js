
/* =====================================
   1. COUNTDOWN CONFIGURATION
===================================== */

// Target: 26 December 2026, 00:00 WIB
const targetDate = new Date(
    "2026-12-26T00:00:00+07:00"
).getTime();

// MODE DEVELOPMENT
// true  = tombol NEXT bisa langsung diklik
// false = tombol NEXT menunggu countdown selesai
const DEV_MODE = false;


/* =====================================
   2. GET HTML ELEMENTS
===================================== */

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const nextButton = document.getElementById("nextButton");
const lockIcon = document.getElementById("lockIcon");
const statusText = document.getElementById("status");
const mainContent = document.getElementById("mainContent");

const heartContainer = document.getElementById("hearts");
const starContainer = document.getElementById("stars");


/* =====================================
   3. UPDATE COUNTDOWN
===================================== */

function updateCountdown() {

    const now = Date.now();
    const distance = targetDate - now;

    // Mode development: buka tombol sementara
    if (DEV_MODE) {
        unlockButton();
    }

    // Countdown selesai
    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        unlockButton();

        clearInterval(countdownInterval);
        return;
    }

    // Hitung hari
    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    // Hitung jam
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    // Hitung menit
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    // Hitung detik
    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    // Tampilkan countdown
    daysElement.textContent =
        String(days).padStart(2, "0");

    hoursElement.textContent =
        String(hours).padStart(2, "0");

    minutesElement.textContent =
        String(minutes).padStart(2, "0");

    secondsElement.textContent =
        String(seconds).padStart(2, "0");
}


/* =====================================
   4. UNLOCK NEXT BUTTON
===================================== */

function unlockButton() {

    nextButton.disabled = false;

    nextButton.classList.remove("locked");
    nextButton.classList.add("unlocked");

    lockIcon.textContent = "♡";

    statusText.textContent =
        DEV_MODE
            ? "Development mode — next page unlocked!"
            : "Your special moment has finally arrived!";

    mainContent.classList.add("unlocked");
}


/* =====================================
   5. NEXT BUTTON ACTION
===================================== */

nextButton.addEventListener("click", function () {

    // Jika bukan mode development,
    // tombol hanya bisa dibuka setelah countdown selesai
    if (!DEV_MODE && Date.now() < targetDate) {
        return;
    }

    // Menuju halaman kedua
    window.location.href = "halaman2.html";

});


/* =====================================
   6. CREATE FALLING HEARTS
===================================== */

const heartSymbols = ["♡", "♥", "ღ"];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("heart");

    heart.textContent =
        heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    const duration = Math.random() * 6 + 7;

    heart.style.animationDuration =
        duration + "s";

    heartContainer.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, duration * 1000);

}


/* =====================================
   7. CREATE TWINKLING STARS
===================================== */

function createStars() {

    for (let i = 0; i < 75; i++) {

        const star = document.createElement("span");

        star.classList.add("star");

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        starContainer.appendChild(star);
    }

}


/* =====================================
   8. START ALL EFFECTS
===================================== */

let countdownInterval;

// Buat bintang
createStars();

// Jalankan countdown pertama kali
updateCountdown();

// Update countdown setiap detik
countdownInterval = setInterval(
    updateCountdown,
    1000
);

// Jalankan efek hati jatuh
setInterval(createHeart, 450);
