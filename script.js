// ==========================================
// DATA DALAM BAHASA INDONESIA - SUPER LENGKAP
// ==========================================
const alphabetData = {
    A: { icon: '🍎', word: 'Apel' },
    B: { icon: '🏀', word: 'Bola' },
    C: { icon: '🍒', word: 'Ceri' },
    D: { icon: '🦕', word: 'Dinosaurus' },
    E: { icon: '🦅', word: 'Elang' },
    F: { icon: '🐸', word: 'Katak' },
    G: { icon: '🎸', word: 'Gitar' },
    H: { icon: '🏠', word: 'Rumah' },
    I: { icon: '🐟', word: 'Ikan' },
    J: { icon: '🦒', word: 'Jerapah' },
    K: { icon: '🔑', word: 'Kunci' },
    L: { icon: '🦁', word: 'Singa' },
    M: { icon: '🌙', word: 'Bulan' },
    N: { icon: '🥥', word: 'Nanas' },
    O: { icon: '🐙', word: 'Gurita' },
    P: { icon: '🍕', word: 'Piza' },
    Q: { icon: '👑', word: 'Ratu' },
    R: { icon: '🚀', word: 'Roket' },
    S: { icon: '☀️', word: 'Matahari' },
    T: { icon: '🎾', word: 'Tenis' },
    U: { icon: '☂️', word: 'Payung' },
    V: { icon: '🎻', word: 'Biola' },
    W: { icon: '🐋', word: 'Paus' },
    X: { icon: '🎼', word: 'Silofon' },
    Y: { icon: '🪀', word: 'Yoyo' },
    Z: { icon: '🦓', word: 'Zebra' }
};

const numberData = {
    1: { icon: '⭐', word: 'Satu' },
    2: { icon: '🎈', word: 'Dua' },
    3: { icon: '🚗', word: 'Tiga' },
    4: { icon: '🍎', word: 'Empat' },
    5: { icon: '🐟', word: 'Lima' },
    6: { icon: '🦋', word: 'Enam' },
    7: { icon: '🌸', word: 'Tujuh' },
    8: { icon: '🍪', word: 'Delapan' },
    9: { icon: '⚽', word: 'Sembilan' },
    10: { icon: '🎯', word: 'Sepuluh' }
};

const colorData = [
    { name: 'Merah', hex: '#FF0000', emoji: '❤️' },
    { name: 'Biru', hex: '#0000FF', emoji: '💙' },
    { name: 'Hijau', hex: '#00FF00', emoji: '💚' },
    { name: 'Kuning', hex: '#FFFF00', emoji: '💛' },
    { name: 'Oranye', hex: '#FFA500', emoji: '🧡' },
    { name: 'Ungu', hex: '#800080', emoji: '💜' },
    { name: 'Pink', hex: '#FFC0CB', emoji: '💗' },
    { name: 'Cokelat', hex: '#8B4513', emoji: '🤎' },
    { name: 'Hitam', hex: '#000000', emoji: '🖤' },
    { name: 'Putih', hex: '#FFFFFF', emoji: '🤍' }
];

const cheerfulMessages = [
    'Keren banget! 🌟',
    'Hebat sekali! 🎉',
    'Pintar! 🎊',
    'Mantap! 👏',
    'Luar biasa! ⭐',
    'Bagus banget! 💫',
    'Wow! Jago! 🚀',
    'Asyik! Benar! ✨'
];

let currentLetterIndex = 0;
let soundEnabled = true;
let selectedVoice = null;

// ==========================================
// SETUP SUARA BAHASA INDONESIA + ANAK-ANAK
// ==========================================

function getIndonesianVoice() {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
        console.log('⏳ Menunggu suara dimuat...');
        return;
    }

    console.log('🔊 Daftar suara yang tersedia:');
    voices.forEach((voice, index) => {
        console.log(`${index}. ${voice.name} (${voice.lang})`);
    });

    // Prioritas 1: Cari suara Indonesia wanita/anak
    let voice = voices.find(v => 
        v.lang.includes('id') && 
        (v.name.toLowerCase().includes('female') || 
         v.name.toLowerCase().includes('wanita') ||
         v.name.toLowerCase().includes('woman'))
    );

    // Prioritas 2: Cari suara Indonesia apapun
    if (!voice) {
        voice = voices.find(v => v.lang.includes('id'));
    }

    // Prioritas 3: Gunakan suara default
    if (!voice) {
        voice = voices[0];
        console.log('⚠️ Suara Indonesia tidak ditemukan, menggunakan suara default');
    }

    if (voice) {
        selectedVoice = voice;
        console.log('✅ Suara terpilih:', voice.name);
        speak('Halo! Aku siap membantu kamu belajar!');
    }
}

// Pastikan suara sudah dimuat
if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = getIndonesianVoice;
}

// ==========================================
// INISIALISASI HALAMAN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Halaman dimuat! Memulai...');
    
    // Tunggu sebentar untuk memastikan suara sudah dimuat
    setTimeout(getIndonesianVoice, 100);
    
    generateAlphabet();
    generateNumbers();
    generateColors();
    startColorGame();
    nextCounting();
    setupNavigation();
});

// ==========================================
// NAVIGASI
// ==========================================

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionName = this.getAttribute('data-section');
            showSection(sectionName, this);
        });
    });
}

function showSection(sectionName, clickedButton) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
    
    playSound('pop');
}

// ==========================================
// GENERATE KONTEN
// ==========================================

function generateAlphabet() {
    const grid = document.getElementById('alphabetGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    for (let letter in alphabetData) {
        const data = alphabetData[letter];
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `
            <div class="letter-upper">${letter}</div>
            <div class="letter-lower">${letter.toLowerCase()}</div>
            <div class="letter-icon">${data.icon}</div>
            <div class="letter-word">${data.word}</div>
        `;
        
        card.addEventListener('click', function() {
            speakLetter(letter, data.word);
            this.classList.add('clicked');
            setTimeout(() => this.classList.remove('clicked'), 500);
            showSuccess(getRandomMessage(), `Itu huruf ${letter} untuk ${data.word}!`);
        });
        
        grid.appendChild(card);
    }
    console.log('✅ Huruf berhasil dimuat!');
}

function generateNumbers() {
    const grid = document.getElementById('numbersGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    for (let num in numberData) {
        const data = numberData[num];
        const card = document.createElement('div');
        card.className = 'number-card';
        
        let objectsHTML = '';
        for (let i = 0; i < num; i++) {
            objectsHTML += `<span class="number-object" style="animation-delay: ${i * 0.1}s">${data.icon}</span>`;
        }
        
        card.innerHTML = `
            <div class="number-value">${num}</div>
            <div class="number-objects">${objectsHTML}</div>
            <div class="number-word">${data.word}</div>
        `;
        
        card.addEventListener('click', function() {
            speakNumber(num, data.word);
            showSuccess(getRandomMessage(), `Itu angka ${num}!`);
        });
        
        grid.appendChild(card);
    }
    console.log('✅ Angka berhasil dimuat!');
}

function generateColors() {
    const grid = document.getElementById('colorsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    colorData.forEach(color => {
        const card = document.createElement('div');
        card.className = 'color-card';
        card.innerHTML = `
            <div class="color-display" style="background: ${color.hex}; ${color.name === 'Putih' ? 'border: 4px solid #ccc;' : ''}"></div>
            <div class="color-name">${color.name}</div>
            <div class="color-emoji">${color.emoji}</div>
        `;
        
        card.addEventListener('click', function() {
            speakColor(color.name);
            showSuccess(getRandomMessage(), `Ini warna ${color.name}!`);
        });
        
        grid.appendChild(card);
    });
    console.log('✅ Warna berhasil dimuat!');
}

// ==========================================
// FUNGSI LATIHAN
// ==========================================

function nextLetter() {
    currentLetterIndex = (currentLetterIndex + 1) % Object.keys(alphabetData).length;
    const letter = Object.keys(alphabetData)[currentLetterIndex];
    const display = document.getElementById('practiceLetterDisplay');
    
    if (display) {
        display.textContent = letter;
        speakLetter(letter, alphabetData[letter].word);
    }
}

function nextCounting() {
    const display = document.getElementById('countingDisplay');
    if (!display) return;
    
    const randomNum = Math.floor(Math.random() * 10) + 1;
    const data = numberData[randomNum];
    
    display.innerHTML = '';
    
    for (let i = 0; i < randomNum; i++) {
        const item = document.createElement('div');
        item.className = 'counting-item';
        item.style.animationDelay = `${i * 0.15}s`;
        item.textContent = data.icon;
        display.appendChild(item);
    }
    
    setTimeout(() => {
        speakNumber(randomNum, data.word);
    }, randomNum * 150 + 300);
}

function startColorGame() {
    const mysteryColor = document.getElementById('mysteryColor');
    const optionsContainer = document.getElementById('colorOptions');
    
    if (!mysteryColor || !optionsContainer) return;
    
    const currentColorIndex = Math.floor(Math.random() * colorData.length);
    const correctColor = colorData[currentColorIndex];
    
    mysteryColor.style.background = correctColor.hex;
    mysteryColor.style.border = correctColor.name === 'Putih' ? '6px solid #ccc' : '6px solid #4ecdc4';
    
    let options = [correctColor];
    while (options.length < 3) {
        const randomColor = colorData[Math.floor(Math.random() * colorData.length)];
        if (!options.includes(randomColor)) {
            options.push(randomColor);
        }
    }
    options.sort(() => Math.random() - 0.5);
    
    optionsContainer.innerHTML = '';
    options.forEach(color => {
        const option = document.createElement('div');
        option.className = 'color-option';
        option.style.background = color.hex;
        if (color.name === 'Putih') {
            option.style.border = '4px solid #ccc';
        }
        
        option.addEventListener('click', function() {
            if (color === correctColor) {
                this.classList.add('correct');
                speakColor(color.name);
                showSuccess('Benar!', `Itu warna ${color.name}! 🎨`);
                setTimeout(startColorGame, 2000);
            } else {
                playSound('wrong');
                this.style.opacity = '0.3';
                speak('Coba lagi ya!');
            }
        });
        
        optionsContainer.appendChild(option);
    });
}

// ==========================================
// FUNGSI SUARA (TEXT-TO-SPEECH)
// ==========================================

function speak(text) {
    if (!soundEnabled) return;
    
    try {
        window.speechSynthesis.cancel(); // Stop suara sebelumnya
        
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = 'id-ID';
        speech.rate = 0.85; // Sedikit lebih lambat
        speech.pitch = 1.3; // Pitch lebih tinggi (suara lebih anak-anak)
        speech.volume = 1.0;
        
        if (selectedVoice) {
            speech.voice = selectedVoice;
        }
        
        window.speechSynthesis.speak(speech);
    } catch (error) {
        console.log('⚠️ Suara tidak didukung:', error);
    }
}

function speakLetter(letter, word) {
    speak(`${letter}. ${word}`);
}

function speakNumber(number, word) {
    speak(`${word}. Angka ${number}`);
}

function speakColor(colorName) {
    speak(`Ini warna ${colorName}`);
}

// ==========================================
// EFEK SUARA
// ==========================================

function playSound(type) {
    if (!soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        if (type === 'pop') {
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        } else if (type === 'wrong') {
            oscillator.frequency.value = 200;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        }
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (error) {
        console.log('⚠️ Audio tidak didukung:', error);
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('soundToggle');
    
    if (btn) {
        btn.textContent = soundEnabled ? '🔊' : '🔇';
        btn.classList.toggle('muted');
    }
    
    if (soundEnabled) {
        speak('Suara dinyalakan!');
    }
}

// ==========================================
// PESAN DAN ANIMASI
// ==========================================

function getRandomMessage() {
    return cheerfulMessages[Math.floor(Math.random() * cheerfulMessages.length)];
}

function showSuccess(title, message) {
    const successDiv = document.getElementById('successAnimation');
    const titleElement = document.getElementById('successTitle');
    const messageElement = document.getElementById('successMessage');
    
    if (titleElement) titleElement.textContent = title || 'Hebat!';
    if (messageElement) messageElement.textContent = message || 'Kamu Pintar!';
    
    successDiv.classList.add('show');
    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 1500);
}

// ==========================================
// FUNGSI PERMAINAN - MEMORY GAME
// ==========================================

function startMemoryGame() {
    const modal = document.getElementById('gameModal');
    const content = document.getElementById('gameContent');
    
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const cards = [...letters, ...letters].sort(() => Math.random() - 0.5);
    
    content.innerHTML = `
        <h2 style="font-family: 'Fredoka One'; color: #667eea; text-align: center; font-size: 2.5em; margin-bottom: 30px;">
            🧠 Permainan Memori Huruf
        </h2>
        <p style="text-align: center; color: #ff6b6b; font-size: 1.3em; margin-bottom: 20px;">
            Cocokkan huruf yang sama ya! 😊
        </p>
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; max-width: 600px; margin: 0 auto;">
            ${cards.map((letter, index) => `
                <div class="memory-card" data-letter="${letter}" data-index="${index}" 
                     style="background: white; border: 4px solid #4ecdc4; border-radius: 15px; 
                     padding: 30px; text-align: center; cursor: pointer; font-size: 2.5em; 
                     font-family: 'Fredoka One'; color: #667eea; min-height: 100px; 
                     display: flex; align-items: center; justify-content: center;">
                    ?
                </div>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    initMemoryGame();
}

function initMemoryGame() {
    let flippedCards = [];
    let matchedPairs = 0;
    
    document.querySelectorAll('.memory-card').forEach(card => {
        card.addEventListener('click', function() {
            if (flippedCards.length < 2 && !this.classList.contains('flipped')) {
                const letter = this.dataset.letter;
                this.textContent = letter;
                this.classList.add('flipped');
                this.style.background = '#ffe66d';
                flippedCards.push(this);
                
                speak(letter);
                
                if (flippedCards.length === 2) {
                    setTimeout(() => {
                        if (flippedCards[0].dataset.letter === flippedCards[1].dataset.letter) {
                            flippedCards.forEach(c => {
                                c.style.background = '#4ecdc4';
                                c.style.color = 'white';
                            });
                            matchedPairs++;
                            playSound('pop');
                            speak('Cocok!');
                            
                            if (matchedPairs === 8) {
                                setTimeout(() => {
                                    speak('Wah! Kamu berhasil! Semuanya cocok!');
                                    showSuccess('Yeay! 🎊', 'Kamu Menang!');
                                    setTimeout(closeModal, 2000);
                                }, 500);
                            }
                        } else {
                            flippedCards.forEach(c => {
                                c.textContent = '?';
                                c.style.background = 'white';
                                c.classList.remove('flipped');
                            });
                            playSound('wrong');
                            speak('Coba lagi');
                        }
                        flippedCards = [];
                    }, 1000);
                }
            }
        });
    });
}

// ==========================================
// FUNGSI PERMAINAN - QUIZ GAME
// ==========================================

function startQuizGame() {
    const modal = document.getElementById('gameModal');
    const content = document.getElementById('gameContent');
    
    const randomLetter = Object.keys(alphabetData)[Math.floor(Math.random() * 26)];
    const correctWord = alphabetData[randomLetter].word;
    const correctIcon = alphabetData[randomLetter].icon;
    
    let wrongWords = Object.values(alphabetData)
        .filter(d => d.word !== correctWord)
        .map(d => d.word)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2);
    
    const allOptions = [correctWord, ...wrongWords].sort(() => Math.random() - 0.5);
    
    content.innerHTML = `
        <h2 style="font-family: 'Fredoka One'; color: #667eea; text-align: center; font-size: 2.5em; margin-bottom: 30px;">
            ❓ Kuis Cepat
        </h2>
        <div style="text-align: center; margin: 40px 0;">
            <p style="font-size: 2em; color: #ff6b6b; font-weight: bold; margin-bottom: 20px;">
                Benda apa ini ya? 🤔
            </p>
            <div style="font-size: 8em; margin: 30px 0;">
                ${correctIcon}
            </div>
        </div>
        <div style="display: grid; gap: 15px; max-width: 400px; margin: 0 auto;">
            ${allOptions.map(word => `
                <button class="quiz-option" data-word="${word}" 
                        style="background: white; border: 4px solid #4ecdc4; border-radius: 15px; 
                        padding: 20px; font-family: 'Fredoka One'; font-size: 1.5em; 
                        color: #667eea; cursor: pointer; transition: all 0.3s;">
                    ${word}
                </button>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    speak('Benda apa ini ya?');
    
    document.querySelectorAll('.quiz-option').forEach(btn => {
        btn.addEventListener('click', function() {
            const selectedWord = this.dataset.word;
            
            if (selectedWord === correctWord) {
                this.style.background = '#4ecdc4';
                this.style.color = 'white';
                showSuccess('Pintar! 🎉', `Benar! Itu ${correctWord}!`);
                speak(`Benar! Itu ${correctWord}. Huruf ${randomLetter}`);
                setTimeout(closeModal, 2500);
            } else {
                this.style.background = '#ff6b6b';
                this.style.color = 'white';
                this.style.opacity = '0.5';
                this.disabled = true;
                playSound('wrong');
                speak('Salah. Coba lagi ya!');
            }
        });
        
        btn.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// ==========================================
// FUNGSI PERMAINAN - TRACING GAME
// ==========================================

function startTracingGame() {
    const modal = document.getElementById('gameModal');
    const content = document.getElementById('gameContent');
    
    content.innerHTML = `
        <h2 style="font-family: 'Fredoka One'; color: #667eea; text-align: center; font-size: 2.5em; margin-bottom: 30px;">
            ✏️ Tebalkan Huruf
        </h2>
        <div style="text-align: center;">
            <p style="font-size: 1.5em; color: #ff6b6b; margin-bottom: 20px;">
                Tebalkan hurufnya dengan jari atau mouse ya! 😊
            </p>
            <canvas id="tracingCanvas" width="500" height="400" 
                    style="border: 6px solid #4ecdc4; border-radius: 20px; 
                    background: white; cursor: crosshair; touch-action: none; max-width: 100%;">
            </canvas>
            <div style="margin-top: 20px; display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                <button onclick="clearCanvas()" 
                        style="background: #ff6b6b; color: white; border: none; 
                        border-radius: 15px; padding: 15px 30px; font-family: 'Fredoka One'; 
                        font-size: 1.2em; cursor: pointer;">
                    🗑️ Hapus
                </button>
                <button onclick="nextTracingLetter()" 
                        style="background: #4ecdc4; color: white; border: none; 
                        border-radius: 15px; padding: 15px 30px; font-family: 'Fredoka One'; 
                        font-size: 1.2em; cursor: pointer;">
                    ➡️ Huruf Berikutnya
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    setTimeout(() => {
        initTracingCanvas();
        const letter = Object.keys(alphabetData)[currentLetterIndex];
        speak(`Ayo tebalkan huruf ${letter}`);
    }, 100);
}

function initTracingCanvas() {
    const canvas = document.getElementById('tracingCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let isDrawing = false;
    
    // Gambar huruf outline
    ctx.font = 'bold 300px Arial';
    ctx.fillStyle = '#f0f0f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const letter = Object.keys(alphabetData)[currentLetterIndex];
    ctx.fillText(letter, canvas.width / 2, canvas.height / 2);
    
    // Setup gambar
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    
    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        
        if (e.touches) {
            return {
                x: (e.touches[0].clientX - rect.left) * scaleX,
                y: (e.touches[0].clientY - rect.top) * scaleY
            };
        }
        return {
            x: (e.clientX - rect.left) * scaleX,
            y: (e.clientY - rect.top) * scaleY
        };
    }
    
    function startDrawing(e) {
        isDrawing = true;
        const pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }
    
    function draw(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const pos = getPos(e);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }
    
    function stopDrawing() {
        isDrawing = false;
    }
    
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);
}

function clearCanvas() {
    const canvas = document.getElementById('tracingCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Gambar ulang huruf outline
    ctx.font = 'bold 300px Arial';
    ctx.fillStyle = '#f0f0f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const letter = Object.keys(alphabetData)[currentLetterIndex];
    ctx.fillText(letter, canvas.width / 2, canvas.height / 2);
    
    speak('Sudah dihapus!');
}

function nextTracingLetter() {
    currentLetterIndex = (currentLetterIndex + 1) % 26;
    clearCanvas();
    const letter = Object.keys(alphabetData)[currentLetterIndex];
    showSuccess('Bagus! 👏', `Sekarang huruf ${letter}!`);
    speak(`Sekarang tebalkan huruf ${letter}`);
}

// ==========================================
// FUNGSI PERMAINAN - COUNTING GAME
// ==========================================

function startCountingGame() {
    const modal = document.getElementById('gameModal');
    const content = document.getElementById('gameContent');
    
    const randomNum = Math.floor(Math.random() * 10) + 1;
    const data = numberData[randomNum];
    
    content.innerHTML = `
        <h2 style="font-family: 'Fredoka One'; color: #667eea; text-align: center; font-size: 2.5em; margin-bottom: 30px;">
            🔢 Hitung Benda!
        </h2>
        <div style="text-align: center; margin: 40px 0;">
            <p style="font-size: 2em; color: #ff6b6b; font-weight: bold; margin-bottom: 30px;">
                Ada berapa ${data.icon} ini ya? 🤔
            </p>
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; margin: 40px 0; min-height: 150px;">
                ${Array(randomNum).fill(data.icon).map((icon, i) => `
                    <span style="font-size: 4em; animation: bounceIn ${0.3 + i * 0.1}s ease backwards;">
                        ${icon}
                    </span>
                `).join('')}
            </div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px; max-width: 500px; margin: 0 auto;">
            ${[1,2,3,4,5,6,7,8,9,10].map(num => `
                <button class="count-option" data-num="${num}" 
                        style="background: white; border: 4px solid #4ecdc4; border-radius: 15px; 
                        padding: 20px; font-family: 'Fredoka One'; font-size: 2em; 
                        color: #667eea; cursor: pointer; transition: all 0.3s;">
                    ${num}
                </button>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    speak('Ada berapa benda ya?');
    
    document.querySelectorAll('.count-option').forEach(btn => {
        btn.addEventListener('click', function() {
            const selectedNum = parseInt(this.dataset.num);
            
            if (selectedNum === randomNum) {
                this.style.background = '#4ecdc4';
                this.style.color = 'white';
                showSuccess('Benar! 🎉', `Itu angka ${randomNum}!`);
                speak(`Benar! Ada ${data.word} ${data.icon}`);
                
                setTimeout(() => {
                    closeModal();
                    setTimeout(startCountingGame, 500);
                }, 2500);
            } else {
                this.style.background = '#ff6b6b';
                this.style.color = 'white';
                this.style.opacity = '0.5';
                this.disabled = true;
                playSound('wrong');
                speak('Coba hitung lagi ya!');
            }
        });
        
        btn.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(1.1)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// ==========================================
// CLOSE MODAL
// ==========================================

function closeModal() {
    const modal = document.getElementById('gameModal');
    if (modal) {
        modal.classList.remove('active');
    }
}