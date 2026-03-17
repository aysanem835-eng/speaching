
function toggleMusic() {
    var music = document.getElementById("bgMusic");
    var icon = document.getElementById("musicIcon");
    var text = document.getElementById("musicText");

    if (music.paused) {
        music.play();
        icon.innerHTML = "🔊";
        text.innerHTML = "Music ON";
        music.volume = 0.3; // Musiqa juda baland bo'lib ketmasligi uchun (0.0 dan 1.0 gacha)
    } else {
        music.pause();
        icon.innerHTML = "🔇";
        text.innerHTML = "Music OFF";
    }
}

// Sahifaga birinchi marta bosganda musiqani avtomatik boshlashga urinish
document.body.addEventListener('click', function() {
    var music = document.getElementById("bgMusic");
    // Agar musiqa hali boshlanmagan bo'lsa
    if (music.paused && music.currentTime === 0) {
        // Bu qism brauzer ruxsatiga qarab ishlaydi
    }
}, { once: true });
