
/* =====================================
   1. STAR BACKGROUND
===================================== */

const starsContainer = document.getElementById("stars");

if (starsContainer) {
    for (let i = 0; i < 85; i++) {
        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        star.style.animationDuration = (2 + Math.random() * 3) + "s";

        starsContainer.appendChild(star);
    }
}


/* =====================================
   2. PHOTO LIGHTBOX
===================================== */

const photoCards = document.querySelectorAll(".memory-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

photoCards.forEach(card => {
    card.addEventListener("click", () => {
        if (!lightbox || !lightboxImage) return;

        lightboxImage.src = card.dataset.photo;
        lightbox.classList.add("show");
    });
});

function hideLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("show");
    lightboxImage.src = "";
}

if (closeLightbox) {
    closeLightbox.addEventListener("click", hideLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            hideLightbox();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideLightbox();
    }
});


/* =====================================
   3. PLAYLIST - 5 SONGS
===================================== */

const songs = [
    {
        title: "Perfect",
        artist: "Ed Sheeran",
        src: "assets/lagu1.mp3"
    },
    {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        src: "assets/lagu2.mp3"
    },
    {
        title: "Hingga Tua Bersama",
        artist: "Rizky Febian",
        src: "assets/lagu3.mp3"
    },
    {
        title: "About You",
        artist: "The 1975",
        src: "assets/lagu4.mp3"
    },
    {
        title: "Janji Suci",
        artist: "Yovie & Nuno",
        src: "assets/lagu5.mp3"
    }
];


/* =====================================
   4. PLAYER ELEMENTS
===================================== */

const audioPlayer = document.getElementById("audioPlayer");

const playButton = document.getElementById("playButton");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const trackItems = document.querySelectorAll(".track");

let currentSongIndex = 0;


/* =====================================
   5. FORMAT TIME
===================================== */

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


/* =====================================
   6. LOAD SONG
===================================== */

function loadSong(index) {

    if (index < 0 || index >= songs.length) return;

    currentSongIndex = index;

    const song = songs[currentSongIndex];

    audioPlayer.pause();

    audioPlayer.src = song.src;
    audioPlayer.load();

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    progress.value = 0;

    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    trackItems.forEach((track, i) => {
        track.classList.toggle(
            "active",
            i === currentSongIndex
        );
    });
}


/* =====================================
   7. PLAY SONG
===================================== */

async function playSong() {

    try {
        await audioPlayer.play();

        playButton.textContent = "Ⅱ";

    } catch (error) {

        playButton.textContent = "▶";

        console.error("Gagal memutar musik:", error.name, error.message);

        if (error.name === "NotAllowedError") {
            console.log(
                "Chrome memblokir autoplay. Tekan tombol Play untuk memulai musik."
            );
        } else {
            console.error("Sumber audio:", audioPlayer.currentSrc);
            console.error("Detail audio:", audioPlayer.error);
        }
    }
}


/* =====================================
   8. PAUSE SONG
===================================== */

function pauseSong() {

    audioPlayer.pause();

    playButton.textContent = "▶";
}


/* =====================================
   9. PLAY / PAUSE BUTTON
===================================== */

playButton.addEventListener("click", () => {

    if (audioPlayer.paused) {
        playSong();
    } else {
        pauseSong();
    }

});


/* =====================================
   10. NEXT SONG
===================================== */

function nextSong() {

    const nextIndex = (currentSongIndex + 1) % songs.length;

    loadSong(nextIndex);

    playSong();
}


/* =====================================
   11. PREVIOUS SONG
===================================== */

function previousSong() {

    if (audioPlayer.currentTime > 3) {

        audioPlayer.currentTime = 0;

        return;
    }

    const previousIndex =
        (currentSongIndex - 1 + songs.length) % songs.length;

    loadSong(previousIndex);

    playSong();
}


nextButton.addEventListener("click", nextSong);
prevButton.addEventListener("click", previousSong);


/* =====================================
   12. CLICK TRACK LIST
===================================== */

trackItems.forEach(track => {

    track.addEventListener("click", () => {

        const index = Number(track.dataset.index);

        if (!Number.isInteger(index)) return;

        loadSong(index);

        playSong();

    });

});


/* =====================================
   13. AUDIO PROGRESS
===================================== */

audioPlayer.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audioPlayer.duration);

});


audioPlayer.addEventListener("timeupdate", () => {

    if (!audioPlayer.duration) return;

    const percentage =
        (audioPlayer.currentTime / audioPlayer.duration) * 100;

    progress.value = percentage;

    currentTime.textContent = formatTime(audioPlayer.currentTime);

});


progress.addEventListener("input", () => {

    if (!audioPlayer.duration) return;

    audioPlayer.currentTime =
        (progress.value / 100) * audioPlayer.duration;

});


/* =====================================
   14. AUDIO PLAYER EVENTS
===================================== */

audioPlayer.addEventListener("play", () => {
    playButton.textContent = "Ⅱ";
});

audioPlayer.addEventListener("pause", () => {
    playButton.textContent = "▶";
});

audioPlayer.addEventListener("ended", () => {
    nextSong();
});

audioPlayer.addEventListener("error", () => {

    console.error("Audio gagal dimuat.");
    console.error("File:", audioPlayer.currentSrc);
    console.error("Error:", audioPlayer.error);

    playButton.textContent = "▶";
});


/* =====================================
   15. NEXT PAGE
===================================== */

const nextPageButton = document.getElementById("nextPageButton");

nextPageButton.addEventListener("click", () => {

    window.location.href = "halaman5.html";

});


/* =====================================
   16. INITIALIZE
===================================== */

// Langsung siapkan lagu pertama
loadSong(0);

// Coba autoplay saat halaman dibuka
window.addEventListener("load", () => {
    playSong();
});
