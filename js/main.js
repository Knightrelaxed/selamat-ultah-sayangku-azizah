/* ==========================================
   BIRTHDAY WEBSITE - MAIN JS
   Core Functionality & Initialization (FIXED)
   ========================================== */

const CONFIG = {
    recipientName: 'Azizah',
    birthDate: '2001-02-23', // Sesuaikan
    currentAge: 25,
    musicEnabled: false,
    musicVolume: 0.3,
    features: {
        confetti: true,
        balloons: true,
        stars: true,
        fireworks: true,
        soundEffects: true
    }
};

const STATE = {
    currentSection: 0,
    allSections: [],
    musicPlaying: false,
    candlesBlown: 0,
    totalCandles: 0,
    giftOpened: false,
    hugSent: false
};

// ==========================================
// NAVIGATION LOGIC (SLIDE SYSTEM)
// ==========================================
function initSlides() {
    STATE.allSections = document.querySelectorAll('.section');
    STATE.currentSection = 0;
    STATE.allSections.forEach((sec, index) => {
        if(index === 0) {
            sec.classList.add('active-slide');
        } else {
            sec.classList.remove('active-slide');
        }
    });
}

function nextSlide() {
    if (STATE.currentSection < STATE.allSections.length - 1) {
        STATE.allSections[STATE.currentSection].classList.remove('active-slide');
        STATE.currentSection++;
        STATE.allSections[STATE.currentSection].classList.add('active-slide');
        playSound('pop'); 
    }
}
window.nextSlide = nextSlide;

// ==========================================
// DOM ELEMENTS
// ==========================================
const DOM = {
    sections: document.querySelectorAll('.section'),
    recipientName: document.getElementById('recipientName'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    balloonsContainer: document.getElementById('balloonsContainer'),
    confettiCanvas: document.getElementById('confettiCanvas'),
    yearsOld: document.getElementById('yearsOld'),
    daysCount: document.getElementById('daysCount'),
    hoursCount: document.getElementById('hoursCount'),
    minutesCount: document.getElementById('minutesCount'),
    secondsCount: document.getElementById('secondsCount'),
    starsContainer: document.getElementById('starsContainer'),
    polaroidGallery: document.getElementById('polaroidGallery'),
    lightbox: document.getElementById('lightbox'),
    lightboxImage: document.getElementById('lightboxImage'),
    lightboxCaption: document.getElementById('lightboxCaption'),
    lightboxClose: document.getElementById('lightboxClose'),
    lightboxPrev: document.getElementById('lightboxPrev'),
    lightboxNext: document.getElementById('lightboxNext'),
    letterEnvelopes: document.querySelectorAll('.letter-envelope'),
    giftBox: document.getElementById('giftBox'),
    openGiftBtn: document.getElementById('openGiftBtn'),
    giftContent: document.getElementById('giftContent'),
    playSongBtn: document.getElementById('playSongBtn'),
    lyricsDisplay: document.getElementById('lyricsDisplay'),
    musicNotes: document.getElementById('musicNotes'),
    candles: document.getElementById('candles'),
    blowCandlesBtn: document.getElementById('blowCandlesBtn'),
    cakeInstructions: document.getElementById('cakeInstructions'),
    wishMessage: document.getElementById('wishMessage'),
    sendHugBtn: document.getElementById('sendHugBtn'),
    fireworksCanvas: document.getElementById('fireworksCanvas'),
    confettiBurstCanvas: document.getElementById('confettiBurstCanvas'),
    restartBtn: document.getElementById('restartBtn'),
    shareBtn: document.getElementById('shareBtn'),
    footerDate: document.getElementById('footerDate'),
    musicToggle: document.getElementById('musicToggle'),
    volumeSlider: document.getElementById('volumeSlider'),
    loadingScreen: document.getElementById('loadingScreen'),
    loadingProgress: document.getElementById('loadingProgress')
};

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    initSlides();
    showLoading();
    setTimeout(() => {
        initPersonalization();
        initHeroSection();
        initCountdown();
        initGallery();
        initLetters();
        initGift();
        initSong();
        initCake();
        initFinale();
        initFooter();
        initMusicPlayer();
        initScrollAnimations();
        hideLoading();
    }, 2000);
});

function showLoading() {
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) { progress = 100; clearInterval(interval); }
        if (DOM.loadingProgress) DOM.loadingProgress.style.width = progress + '%';
    }, 200);
}

function hideLoading() {
    if (DOM.loadingScreen) setTimeout(() => DOM.loadingScreen.classList.add('hidden'), 500);
}

function initPersonalization() {
    if (DOM.recipientName) DOM.recipientName.textContent = CONFIG.recipientName;
    if (DOM.yearsOld) DOM.yearsOld.textContent = CONFIG.currentAge;
    if (DOM.footerDate) DOM.footerDate.textContent = new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long' });
    const lyricName = document.getElementById('lyricName');
    if (lyricName) lyricName.textContent = CONFIG.recipientName;
}

// ==========================================
// HERO SECTION
// ==========================================
function initHeroSection() {
    if (CONFIG.features.balloons && DOM.balloonsContainer) generateBalloons(15);
    if (CONFIG.features.confetti && DOM.confettiCanvas) setTimeout(() => { if (typeof startConfetti === 'function') startConfetti(); }, 1000);
    if (DOM.heroSubtitle) typeWriter(DOM.heroSubtitle);
}

function generateBalloons(count) {
    const balloonEmojis = ['🎈', '🎈', '🎈', '🎈', '🎈'];
    for (let i = 0; i < count; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        balloon.textContent = balloonEmojis[i % balloonEmojis.length];
        balloon.style.left = Math.random() * 90 + '%';
        balloon.style.top = Math.random() * 80 + '%';
        balloon.style.animationDelay = Math.random() * 3 + 's';
        balloon.style.animationDuration = (5 + Math.random() * 3) + 's';
        balloon.addEventListener('click', function() {
            this.classList.add('popped');
            playSound('pop');
            setTimeout(() => this.remove(), 300);
        });
        DOM.balloonsContainer.appendChild(balloon);
    }
}

function typeWriter(element) {
    const text = element.innerHTML;
    element.innerHTML = '';
    element.style.opacity = 1;
    let i = 0;
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '<') {
                const closeTag = text.indexOf('>', i);
                element.innerHTML += text.substring(i, closeTag + 1);
                i = closeTag + 1;
            } else {
                element.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, 50);
        }
    }
    type();
}

// ==========================================
// COUNTDOWN SECTION
// ==========================================
function initCountdown() {
    if (CONFIG.features.stars && DOM.starsContainer) generateStars(100);
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

function generateStars(count) {
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (2 + Math.random() * 2) + 's';
        DOM.starsContainer.appendChild(star);
    }
}

function updateCountdown() {
    const diff = new Date() - new Date(CONFIG.birthDate);
    if (DOM.daysCount) DOM.daysCount.textContent = Math.floor(diff / (1000 * 60 * 60 * 24)).toLocaleString();
    if (DOM.hoursCount) DOM.hoursCount.textContent = Math.floor(diff / (1000 * 60 * 60)).toLocaleString();
    if (DOM.minutesCount) DOM.minutesCount.textContent = Math.floor(diff / (1000 * 60)).toLocaleString();
    if (DOM.secondsCount) DOM.secondsCount.textContent = Math.floor(diff / 1000).toLocaleString();
}

// ==========================================
// GALLERY SECTION
// ==========================================
let currentImageIndex = 0;
function initGallery() {
    const photos = DOM.polaroidGallery?.querySelectorAll('.polaroid-photo');
    photos?.forEach((photo, index) => photo.addEventListener('click', () => openLightbox(index)));
    DOM.lightboxClose?.addEventListener('click', closeLightbox);
    DOM.lightboxPrev?.addEventListener('click', () => navigateLightbox(-1));
    DOM.lightboxNext?.addEventListener('click', () => navigateLightbox(1));
    DOM.lightbox?.addEventListener('click', (e) => { if (e.target === DOM.lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
        if (DOM.lightbox?.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    const photo = DOM.polaroidGallery?.querySelectorAll('.polaroid-photo')[index];
    if (photo && DOM.lightbox) {
        DOM.lightboxImage.src = photo.querySelector('img').src;
        DOM.lightboxCaption.innerHTML = `<p style="font-size: 1rem; color: #666; margin-bottom: 0.5rem;">${photo.querySelector('.photo-date').textContent}</p><p style="font-size: 1.5rem;">${photo.querySelector('.photo-text').textContent}</p>`;
        DOM.lightbox.classList.add('active');
    }
}

function closeLightbox() { DOM.lightbox?.classList.remove('active'); }
function navigateLightbox(dir) {
    const photos = DOM.polaroidGallery?.querySelectorAll('.polaroid-photo');
    currentImageIndex = (currentImageIndex + dir + photos.length) % photos.length;
    openLightbox(currentImageIndex);
}

// ==========================================
// LETTERS SECTION (FIXED FOR MOBILE SCROLL)
// ==========================================
function initLetters() {
    DOM.letterEnvelopes?.forEach((envelope) => {
        const btn = envelope.querySelector('.open-letter-btn');
        envelope.addEventListener('click', function(e) {
            // Biar ga ketutup kalau dia lagi klik dalem surat
            if (e.target.closest('.letter-content') && envelope.classList.contains('open')) return;
            
            const isOpen = envelope.classList.contains('open');
            if (!isOpen) {
                envelope.classList.add('open');
                if (btn) btn.style.opacity = '0'; // Ilangin tombol estetik
                playSound('paper');
            } else {
                envelope.classList.remove('open');
                if (btn) btn.style.opacity = '1';
            }
        });
    });
}

// ==========================================
// GIFT SECTION (FIXED FOR MOBILE SCROLL)
// ==========================================
function initGift() {
    DOM.openGiftBtn?.addEventListener('click', () => { if (!STATE.giftOpened) openGift(); });
    DOM.giftBox?.addEventListener('click', () => { if (!STATE.giftOpened) openGift(); });
}

function openGift() {
    STATE.giftOpened = true;
    DOM.giftBox?.classList.add('opening');
    playSound('gift');
    
    if (DOM.openGiftBtn) {
        DOM.openGiftBtn.style.opacity = '0';
        DOM.openGiftBtn.style.pointerEvents = 'none';
    }
    
    setTimeout(() => {
        // Hilangkan kado secara fisik biar tempatnya bisa dipake kupon scrollable
        if (DOM.giftBox) DOM.giftBox.style.display = 'none';
        
        if (DOM.giftContent) {
            DOM.giftContent.classList.remove('hidden');
            DOM.giftContent.style.animation = 'zoomIn 0.5s ease';
        }
        if (window.createConfettiBurst) createConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 50);
    }, 1500);
}

// ==========================================
// SONG SECTION
// ==========================================
let songPlaying = false;
function initSong() {
    DOM.playSongBtn?.addEventListener('click', () => { songPlaying ? stopSong() : playSong(); });
}

function playSong() {
    songPlaying = true;
    if (DOM.playSongBtn) {
        DOM.playSongBtn.querySelector('.btn-icon').textContent = '⏸️';
        DOM.playSongBtn.querySelector('.btn-text').textContent = 'Jeda';
    }
    DOM.lyricsDisplay?.querySelectorAll('.lyric-line').forEach((line, index) => {
        setTimeout(() => {
            line.style.animation = 'fadeInUp 0.5s ease forwards';
            line.querySelectorAll('.lyric-word').forEach((word, wordIndex) => {
                setTimeout(() => {
                    word.style.color = 'var(--color-gold)';
                    word.style.transform = 'scale(1.2)';
                    word.style.transition = 'all 0.3s ease';
                    setTimeout(() => word.style.transform = 'scale(1)', 300);
                }, wordIndex * 500);
            });
        }, index * 4000);
    });
    DOM.musicNotes?.querySelectorAll('.note').forEach(note => note.style.animation = 'noteFloat 3s ease-in-out infinite');
}

function stopSong() {
    songPlaying = false;
    if (DOM.playSongBtn) {
        DOM.playSongBtn.querySelector('.btn-icon').textContent = '▶️';
        DOM.playSongBtn.querySelector('.btn-text').textContent = 'Mainkan Lagu';
    }
}

// ==========================================
// CAKE SECTION
// ==========================================
function initCake() {
    STATE.totalCandles = CONFIG.currentAge;
    if (DOM.candles) {
        for (let i = 0; i < STATE.totalCandles; i++) {
            const candle = document.createElement('div');
            candle.className = 'candle lit';
            candle.innerHTML = `<div class="flame"></div><div class="wick"></div><div class="wax"></div>`;
            candle.style.left = `${(i / STATE.totalCandles) * 80 + 10}%`;
            DOM.candles.appendChild(candle);
        }
    }
    DOM.blowCandlesBtn?.addEventListener('click', blowCandles);
}

function blowCandles() {
    const candles = DOM.candles?.querySelectorAll('.candle.lit');
    if (candles?.length > 0) {
        candles.forEach((candle, index) => {
            setTimeout(() => {
                candle.classList.remove('lit');
                candle.classList.add('blown');
                playSound('blow');
                STATE.candlesBlown++;
                const smoke = document.createElement('div');
                smoke.className = 'smoke';
                smoke.style.left = candle.style.left;
                candle.appendChild(smoke);
                setTimeout(() => smoke.remove(), 2000);
            }, index * 100);
        });
        setTimeout(() => {
            if (DOM.wishMessage) { DOM.wishMessage.classList.remove('hidden'); DOM.wishMessage.style.animation = 'zoomIn 0.8s ease'; }
            if (DOM.cakeInstructions) DOM.cakeInstructions.style.opacity = '0';
            if (DOM.blowCandlesBtn) DOM.blowCandlesBtn.style.display = 'none';
            if (window.createConfettiBurst) createConfettiBurst(window.innerWidth / 2, 200, 30);
        }, candles.length * 100 + 500);
    }
}

// ==========================================
// FINALE SECTION
// ==========================================
function initFinale() {
    if (CONFIG.features.fireworks && DOM.fireworksCanvas) setTimeout(() => { if (typeof startFireworks === 'function') startFireworks(); }, 500);
    DOM.sendHugBtn?.addEventListener('click', sendHug);
}

function sendHug() {
    if (!STATE.hugSent) {
        STATE.hugSent = true;
        if (DOM.sendHugBtn) {
            DOM.sendHugBtn.style.animation = 'heartbeat 0.5s ease';
            DOM.sendHugBtn.disabled = true;
            DOM.sendHugBtn.querySelector('.hug-text').textContent = 'Pelukan Terkirim! 💕';
        }
        createHeartBurst();
        if (window.createConfettiBurst) createConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, 100);
        playSound('success');
    }
}

function createHeartBurst() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝'];
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        const angle = (Math.PI * 2 * i) / 30;
        const distance = 100 + Math.random() * 200;
        heart.style.cssText = `position: fixed; left: 50%; top: 50%; font-size: 2rem; pointer-events: none; z-index: 10000; animation: heartBurst 2s ease-out forwards; --tx: ${Math.cos(angle) * distance}px; --ty: ${Math.sin(angle) * distance}px;`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }
}

// ==========================================
// FOOTER
// ==========================================
function initFooter() {
    DOM.restartBtn?.addEventListener('click', () => {
        STATE.giftOpened = false; STATE.hugSent = false; STATE.candlesBlown = 0;
        STATE.allSections[STATE.currentSection].classList.remove('active-slide');
        STATE.currentSection = 0;
        STATE.allSections[STATE.currentSection].classList.add('active-slide');
    });
    DOM.shareBtn?.addEventListener('click', async () => {
        if (navigator.share) {
            try { await navigator.share({ title: 'Happy Birthday!', text: `Selamat ulang tahun untuk ${CONFIG.recipientName}! 🎂`, url: window.location.href }); } catch (err) {}
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    });
}

// ==========================================
// MUSIC & UTILS
// ==========================================
function initMusicPlayer() {
    const bgMusic = document.getElementById('bgMusic');
    
    // Set volume awal (30% biar nggak terlalu berisik)
    bgMusic.volume = CONFIG.musicVolume;

    // Fungsi klik tombol Mute/Unmute (Tombol bulat di pojok kanan bawah)
    DOM.musicToggle?.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            DOM.musicToggle.querySelector('.music-icon').textContent = '🔊';
            DOM.musicToggle.classList.add('playing');
        } else {
            bgMusic.pause();
            DOM.musicToggle.querySelector('.music-icon').textContent = '🔇';
            DOM.musicToggle.classList.remove('playing');
        }
    });

    // Kontrol slider volume (jika panelnya dibuka)
    DOM.volumeSlider?.addEventListener('input', (e) => {
        CONFIG.musicVolume = e.target.value / 100;
        bgMusic.volume = CONFIG.musicVolume;
    });

    // TRIK AUTO-PLAY: Lagu akan otomatis terputar saat layar disentuh pertama kali
    // (Misal saat dia klik "Buka Selanjutnya" di halaman pertama)
    document.addEventListener('click', function autoPlayMusic() {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                if (DOM.musicToggle) {
                    DOM.musicToggle.querySelector('.music-icon').textContent = '🔊';
                    DOM.musicToggle.classList.add('playing');
                }
            }).catch((err) => {
                console.log("Autoplay diblokir browser, tunggu interaksi user.");
            });
        }
        // Hapus event listener setelah diklik sekali biar nggak dobel-dobel
        document.removeEventListener('click', autoPlayMusic);
    }, { once: true });
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.2, rootMargin: '0px 0px -100px 0px' });
    document.querySelectorAll('.fade-in-on-scroll').forEach(el => observer.observe(el));
}

function playSound(type) {
    if (!CONFIG.features.soundEffects) return;
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode); gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'pop': oscillator.frequency.value = 200; gainNode.gain.setValueAtTime(0.3, audioContext.currentTime); gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1); oscillator.start(audioContext.currentTime); oscillator.stop(audioContext.currentTime + 0.1); break;
            case 'gift': case 'success': oscillator.frequency.value = 500; gainNode.gain.setValueAtTime(0.2, audioContext.currentTime); gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3); oscillator.start(audioContext.currentTime); oscillator.stop(audioContext.currentTime + 0.3); break;
        }
    } catch (e) {}
}

window.BIRTHDAY = { CONFIG, STATE, DOM, playSound, createHeartBurst };
console.log('🎉 Birthday Website Loaded!');