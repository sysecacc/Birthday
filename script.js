let isPlaying = false;

// OPEN PAGE
function openPage() {
    document.getElementById("opening").style.display = "none";
    document.getElementById("content").classList.remove("hidden");

    const music = document.getElementById("music");
    music.play();
    isPlaying = true;

    const btn = document.getElementById("musicBtn");
    btn.classList.remove("hidden");
    btn.innerHTML = "🔊";
}

// COUNTDOWN
const birthday = new Date("2025-01-10T00:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = birthday - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML =
            "He turned into 22! 🎂";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("countdown").innerHTML =
        days + " hari " + hours + " jam " + minutes + " menit lagi";
}, 1000);

// HEART ANIMATION
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";

    const icons = ["💗","💖","💞","🤍"];
    heart.innerHTML = icons[Math.floor(Math.random() * icons.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 300);

// TOGGLE MUSIC
function toggleMusic() {
    const music = document.getElementById("music");
    const btn = document.getElementById("musicBtn");

    if (music.paused) {
        music.play();
        btn.innerHTML = "🔊";
        isPlaying = true;
    } else {
        music.pause();
        btn.innerHTML = "🔇";
        isPlaying = false;
    }
}

// SPARKLE EFFECT
document.addEventListener("click", function (e) {
    // Don't create sparkles when clicking modal
    if (e.target.closest('.modal')) return;
    
    const sparkle = document.createElement("div");
    sparkle.className = "sparkle";
    sparkle.innerHTML = "✨";

    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";
    sparkle.style.fontSize = "22px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 800);
});

// MODAL FUNCTIONS
function openModal() {
    document.getElementById("loveModal").classList.remove("hidden");
}

function answerYes() {
    document.getElementById("loveModal").innerHTML = `
        <div class="modal-box">
            <h2>YEEEAY 😘💗</h2>
            <p>Selamat Dapat Hug Online! <br>(ss kirim wa ya!)</p>
            
            <button onclick="closeModal()" style="margin-top: 15px;">Tutup</button>
        </div>
    `;
}

function answerNo() {
    alert("yaudahlah gausah lagi chat an");
    closeModal();
}

function closeModal() {
    document.getElementById("loveModal").classList.add("hidden");
}