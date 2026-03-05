const flipSound = document.getElementById("flipSound");
const pages = document.querySelectorAll(".page");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentPage = 0;

function fadeOutAudio(audio) {

    let fadeInterval = setInterval(() => {

        if (audio.volume > 0.05) {
            audio.volume -= 0.05;
        } else {
            audio.pause();
            audio.currentTime = 0;
            audio.volume = 0.5;
            clearInterval(fadeInterval);
        }

    }, 100);
}

function playCurrentPageAudio() {
    const activePage = pages[currentPage];
    if (!activePage) return;

    // Fade out all other audios
    document.querySelectorAll(".page-audio").forEach(audio => {
        if (!audio.paused) fadeOutAudio(audio);
    });

    // Select all audios for the current page
    const audios = activePage.querySelectorAll(".page-audio");

    audios.forEach((audio, index) => {
        audio.volume = 0;
        audio.play().catch(() => {}); // play silently if autoplay is blocked

        // Set target volume per audio
        // You can adjust these as needed
        let targetVolume = 0.6;      // default for main audio
        if (index === 1) targetVolume = 0.5; // second audio lower
        if (index === 2) targetVolume = 0.2; // third audio even lower

        // Smooth fade in
        const fadeIn = setInterval(() => {
            if (audio.volume < targetVolume) {
                audio.volume = Math.min(audio.volume + 0.02, targetVolume);
            } else {
                clearInterval(fadeIn);
            }
        }, 100);
    });
}

const pageIndicator = document.createElement("div");
pageIndicator.classList.add("page-indicator");
document.body.appendChild(pageIndicator);

function updatePageIndicator() {
    pageIndicator.textContent = `Pahina ${currentPage + 1} ng ${pages.length}`;
}

function showPage(index) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const page = pages[index];
    page.classList.add("active");

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === pages.length - 1;

    updatePageIndicator();

    playCurrentPageAudio(); // play audio once
}

nextBtn.addEventListener("click", () => {

    if (currentPage < pages.length - 1) {

        currentPage++;

        flipSound.currentTime = 0;
        flipSound.play();

        showPage(currentPage);
    }
});

prevBtn.addEventListener("click", () => {

    if (currentPage > 0) {

        currentPage--;

        flipSound.currentTime = 0;
        flipSound.play();

        showPage(currentPage);
    }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
});

// Initial page
showPage(currentPage);