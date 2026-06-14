// fungsi buka amplop
function openEnvelope() {
    goToScene('letter-scene');
    startSlideshow(); 
    
    // -- play musik --
    const lagu = document.getElementById('bgm');
    
    // start dari 01:54 (114 detik)
    lagu.currentTime = 115; 
    
    lagu.addEventListener('timeupdate', function() {
        if (lagu.currentTime >= 228) {
            lagu.pause(); // stop lagu
        }
    });

    // volume 40%
    lagu.volume = 0.4;
    
    // play musik
    lagu.play(); 
    // -----------------------------------

    // jeda 0.5 detik sebelum mulai ngetik 
    setTimeout(typeWriter, 500); 
}

// === efek ketikan ===
const suratText = "shazyank! pie is here!><\n\nSelamat hari spesial untuk kita berdua yaa sayang! \nLewat surat ini, pie mau ucapin rasa syukur yang luar biasa. \nTerima kasih untuk semua tawa, cerita, dan waktu yang udah kita habisin bareng. \n\nPie bersyukur dan akan selalu bersyukur punya shaz di hidupnya pie pokoknya.\nSemoga kita bisa terus bikin banyak kenangan indah ke depannya ya. \nBahagia selalu sama pie ya shaz hehe\n\nI LOVE YOU THE MOST!. <3 <3";

let charIndex = 0;

function typeWriter() {
    // cek masih ada huruf yang perlu diketik atau ngga
    if (charIndex < suratText.length) {
        document.getElementById("typed-text").textContent += suratText.charAt(charIndex);
        charIndex++;
        
        // kecepatan ketikan
        setTimeout(typeWriter, 100); 
    } else {
    }
}

// ganti scene
function goToScene(sceneId) {
    // hide dulu semua scene
    const scenes = document.querySelectorAll('.scene');
    scenes.forEach(scene => scene.classList.remove('active'));
    
    // tampilin scene yang dimau
    document.getElementById(sceneId).classList.add('active');
}

// fungsi menampilkan tiket
function showTicket() {
    goToScene('ticket-scene');
}

// logic slideshow foto
let slideIndex = 0;
let slideInterval;

function startSlideshow() {
    const slides = document.querySelectorAll('.slide');
    if(slides.length === 0) return;

    slideInterval = setInterval(() => {
        slides.forEach(slide => slide.classList.remove('active'));
        slideIndex++;
        if (slideIndex >= slides.length) {
            slideIndex = 0;
        }
        slides[slideIndex].classList.add('active');
    }, 2500); 
}

// fungsi respon jawaban button pool date
function handleResponse(answer) {
    const msgElement = document.getElementById('response-message');
    msgElement.classList.remove('hidden');

    if (answer === 'mau') {
        msgElement.innerHTML = "ah kurang excited nih 😾";
        msgElement.style.backgroundColor = "rgba(255, 100, 100, 0.5)"; 
    } else if (answer === 'MAUUUU') {
        msgElement.innerHTML = "yeay pool date coming soon! i love you shazyankku! 🤍‼️";
        msgElement.style.backgroundColor = "rgba(0, 200, 100, 0.5)"; 
    }
}