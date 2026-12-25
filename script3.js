
/* =====================================
   1. STAR BACKGROUND
===================================== */

const starsContainer = document.getElementById("stars");

function createStars() {

    for (let i = 0; i < 75; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.textContent = Math.random() > 0.5 ? "✦" : "·";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 4 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        starsContainer.appendChild(star);
    }
}

/* =====================================
   NEXT PAGE BUTTON
===================================== */

const nextPageButton = document.getElementById("nextPageButton");

nextPageButton.addEventListener("click", function () {
    window.location.href = "halaman4.html";
});

/* =====================================
   2. START
===================================== */

createStars();
