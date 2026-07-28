// CONFIGURATION
const FINAL_TEXT = "HAPPY\nBIRTHDAY\nJIFNA";

// REAL-TIME BINARY & TERMINAL SOUND SYNTHESIZER
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// 1. Binary Data Sound Effect
function playBinaryDataBeep() {
    initAudio();
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        const freq = Math.random() * 800 + 600;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.03);
    } catch (e) {}
}

// 2. Terminal Code Typing SFX
function playTerminalTypeSound() {
    initAudio();
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'square';
        const freq = Math.random() * 1200 + 400;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
    } catch (e) {}
}

// 3. Cipher Decryption Glitch SFX
function playCipherGlitchSound() {
    initAudio();
    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sawtooth';
        const startFreq = Math.random() * 1500 + 500;
        osc.frequency.setValueAtTime(startFreq, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.06);

        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.06);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.06);
    } catch (e) {}
}

// 4. Access Granted Sound Effect
function playAccessGrantedSound() {
    initAudio();
    try {
        const now = audioCtx.currentTime;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, index) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + index * 0.08);

            gain.gain.setValueAtTime(0.1, now + index * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.2);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start(now + index * 0.08);
            osc.stop(now + index * 0.08 + 0.2);
        });
    } catch (e) {}
}

// Hacker Boot Terminal Log Content
const hackerLogs = [
    "[+] INITIATING ADVANCED SYSTEM INTRUSION PROTOCOL...",
    "[+] CONNECTING TO TARGET IP: 192.168.1.108",
    "[+] INJECTING BINARY PAYLOAD...",
    "01001000 01000001 01000011 01001011 01001001 01001110 01000111",
    "[!] WARNING: FIREWALL BREACH IN PROGRESS!",
    "[+] OVERRIDING KERNEL MODULES...",
    "[+] EXPLOITING ZERO-DAY VULNERABILITY (CVE-2026-8821)...",
    "[+] DUMPING SYSTEM MEMORY LOCATIONS...",
    "0x00400000 -> ALLOCATED",
    "0x00401000 -> OVERWRITTEN",
    "[+] ACCESSING ENCRYPTED STORAGE VOLUMES...",
    "[+] EXTRACTING USER PROFILE DATA...",
    "01001010 01001001 01000110 01001110 01000001",
    "[+] TARGET IDENTIFIED: JIFNA",
    "[+] INJECTING CELEBRATION PAYLOAD...",
    "[+] DECRYPTING PRIVATE GALLERY & MEMORIES...",
    "[+] OVERRIDE COMPLETE! PREPARING GIFT BAR..."
];

const startOverlay = document.getElementById('start-overlay');
const bootScreen = document.getElementById('boot-screen');
const giftScreen = document.getElementById('gift-screen');
const mainScreen = document.getElementById('main-screen');

const terminalBody = document.getElementById('terminal-body');
const progressBar = document.getElementById('progress-bar');
const percentageText = document.getElementById('percentage');

const giftBoxBtn = document.getElementById('gift-box-btn');
const bgMusic = document.getElementById('bg-music');
const exitBtn = document.getElementById('exit-btn');

const cypherMultiMatrix = document.getElementById('cypher-multi-matrix');
const liveCodeStream = document.getElementById('live-code-stream');
const dynamicWishElem = document.getElementById('dynamic-wish');
const reCelebrateBtn = document.getElementById('re-celebrate-btn');

let currentLog = 0;

// Dynamic Random Characters Glitch for Locked Text
const glitchTextElem = document.querySelector('.glitch-text');
const originalText = "[ SYSTEM LOCKED ]";
const glitchChars = "01!@#$%^&*()_+-=[]{}|;:,.<>?/";

setInterval(() => {
    if (!startOverlay.classList.contains('hidden')) {
        if (Math.random() > 0.6) {
            let scrambled = originalText.split('').map(ch => {
                if (ch === ' ' || ch === '[' || ch === ']') return ch;
                return Math.random() > 0.7 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : ch;
            }).join('');
            glitchTextElem.innerText = scrambled;
            playBinaryDataBeep();
        } else {
            glitchTextElem.innerText = originalText;
        }
    }
}, 120);

// STEP 0: START OVERLAY TO UNLOCK AUDIO
startOverlay.addEventListener('click', () => {
    initAudio();
    playBinaryDataBeep();
    startOverlay.classList.add('hidden');
    bootScreen.classList.remove('hidden');
    runHackerBoot();
});

// STEP 1: RUN HACKER BOOT SCREEN WITH TYPING SFX
function runHackerBoot() {
    if (currentLog < hackerLogs.length) {
        const line = document.createElement('div');
        line.innerText = hackerLogs[currentLog];
        terminalBody.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;

        playTerminalTypeSound();

        currentLog++;
        const progress = Math.floor((currentLog / hackerLogs.length) * 100);
        if (progressBar) progressBar.style.width = progress + "%";
        if (percentageText) percentageText.innerText = progress + "%";

        setTimeout(runHackerBoot, Math.random() * 200 + 250);
    } else {
        setTimeout(revealGiftScreen, 800);
    }
}

// STEP 2: REVEAL GIFT BAR SCREEN
function revealGiftScreen() {
    bootScreen.classList.add('hidden');
    giftScreen.classList.remove('hidden');
    playAccessGrantedSound();
}

// STEP 3: CLICK GIFT BAR TO START SONG, PHOTOS & REVEAL CELEBRATION
giftBoxBtn.addEventListener('click', () => {
    if (bgMusic) {
        bgMusic.play().catch(e => console.log("Audio play error"));
    }
    
    giftScreen.classList.add('hidden');
    mainScreen.classList.remove('hidden');

    startLiveCodeStream();
    startMatrixTextDecoding();
    startDynamicWishes();
    startFastCollageAnimation();
    triggerConfetti();
});

// SYSTEM CLOSE / SHUTDOWN HANDLER
exitBtn.addEventListener('click', () => {
    if (bgMusic) {
        bgMusic.pause();
        bgMusic.currentTime = 0;
    }
    
    document.body.innerHTML = `
        <div style="height:100vh; width:100vw; display:flex; justify-content:center; align-items:center; background:#000; color:#00ff00; font-family:monospace; text-align:center;">
            <div>
                <h1 style="color:#ff0055; font-size:22px; margin-bottom:10px;">[ SYSTEM SHUTDOWN COMPLETED ]</h1>
                <p style="color:#888; font-size:13px;">SESSION TERMINATED. YOU CAN CLOSE THIS TAB NOW.</p>
            </div>
        </div>
    `;
});

// CONTINUOUS CODE STREAM
function startLiveCodeStream() {
    setInterval(() => {
        const chars = "0101010101010101 ABCDEF0123456789 %#$@!&*";
        let str = "";
        for (let i = 0; i < 40; i++) {
            str += chars[Math.floor(Math.random() * chars.length)];
        }
        liveCodeStream.innerText = "> " + str;
        playBinaryDataBeep(); 
    }, 80);
}

// MATRIX SYMBOL DECODING FOR "HAPPY BIRTHDAY JIFNA"
function startMatrixTextDecoding() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+#$%&~?/\\|";
    let iterations = 0;
    
    const interval = setInterval(() => {
        cypherMultiMatrix.innerText = FINAL_TEXT
            .split("")
            .map((char, index) => {
                if (char === "\n") return "\n";
                if (index < iterations) {
                    return char;
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");

        playCipherGlitchSound();

        if (iterations >= FINAL_TEXT.length) {
            clearInterval(interval);
        }

        iterations += 1 / 3;
    }, 50);
}

// DYNAMIC ROTATING WISHES
const wishesList = [
    "✨ Wishing you infinite happiness & success! ✨",
    "🚀 May all your system dreams execute perfectly! 🚀",
    "💻 System Status: You are Absolutely Amazing! 💻",
    "🎉 Have a legendary year ahead! 🎉",
    "🔥 Unlimited Joy, Good Health & Wealth! 🔥"
];
let wishIndex = 0;

function startDynamicWishes() {
    setInterval(() => {
        dynamicWishElem.innerText = wishesList[wishIndex];
        wishIndex = (wishIndex + 1) % wishesList.length;
    }, 2200);
}

// FASTER PHOTO COLLAGE ANIMATION
function startFastCollageAnimation() {
    const cards = document.querySelectorAll('.photo-card');
    setInterval(() => {
        cards.forEach((card) => {
            const randomRot = Math.floor(Math.random() * 30) - 15;
            const randomScale = (Math.random() * 0.1 + 0.95).toFixed(2);
            const randomZ = Math.floor(Math.random() * 5) + 1;
            
            card.style.transform = `rotate(${randomRot}deg) scale(${randomScale})`;
            card.style.zIndex = randomZ;
        });
        playBinaryDataBeep();
    }, 600);
}

reCelebrateBtn.addEventListener('click', () => {
    triggerConfetti();
    createFirework();
});

// MATRIX RAIN CANVAS ENGINE
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

const matrixChars = "01010101010101011010101001010101010010101011010101010101010110010011";
const fontSize = 14;
const columns = Math.floor(width / fontSize);
const drops = new Array(columns).fill(1);

function drawMatrixRain() {
    ctx.fillStyle = "rgba(0, 5, 1, 0.08)";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#00ff00";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

// Celebration Particles
let particles = [];
class Particle {
    constructor(x, y) {
        this.x = x || width / 2;
        this.y = y || height / 2;
        this.size = Math.random() * 6 + 2;
        const colors = ["#00ff00", "#00ffff", "#ffffff", "#ffaa00"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = (Math.random() - 0.5) * 12;
        this.speedY = (Math.random() - 0.5) * 12;
        this.opacity = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.02;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
        ctx.restore();
    }
}

function triggerConfetti() {
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle());
    }
}

function createFirework() {
    const rx = Math.random() * width;
    const ry = Math.random() * (height / 2);
    for (let i = 0; i < 50; i++) {
        particles.push(new Particle(rx, ry));
    }
}

function renderLoop() {
    drawMatrixRain();

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(renderLoop);
}

renderLoop();
