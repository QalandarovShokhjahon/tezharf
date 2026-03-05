// Sample texts for typing test
const sampleTexts = [
    "Dasturlash - bu zamonaviy dunyoda eng kerakli kasblardan biridir.",
    "JavaScript - bu kuchli va o'rganish oson dasturlash tili hisoblanadi.",
    "Har kuni yangi narsalarni o'rganish hayotingizni yaxshilashga yordam beradi.",
    `O'zbekiston Osiyoning markazida joylashgan go'zal mamlakatdir.
    Daryolari, tog'lari va yashil tabiati bilan mashhur.`,
    `Sun'iy intellekt jamiyatimizni tubdan o'zgartirib yuboradi.
    U bizning ish uslubimiz va yashash tarzimizni o'zgartirayotgani aniq.`
];

// DOM elements
const textDisplay = document.getElementById('text-display');
const textInput = document.getElementById('text-input');
const timeDisplay = document.getElementById('time');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const correctDisplay = document.getElementById('correct');
const incorrectDisplay = document.getElementById('incorrect');
const startButton = document.getElementById('start-btn');
const themeToggle = document.getElementById('theme-toggle');
const progressFill = document.getElementById('progress-fill');
const easyBtn = document.getElementById('easy-btn');
const mediumBtn = document.getElementById('medium-btn');
const hardBtn = document.getElementById('hard-btn');

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});

// Difficulty buttons
[easyBtn, mediumBtn, hardBtn].forEach(btn => btn.addEventListener('click', (e) => {
    difficulty = e.target.id.replace('-btn', '');
    [easyBtn, mediumBtn, hardBtn].forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    setDifficultyTime();
}));

function setDifficultyTime() {
    const times = { easy: 30, medium: 60, hard: 120 };
    timeLeft = times[difficulty];
    updateStats();
}

// Game variables
let timeLeft = 60;
let timer;
let isPlaying = false;
let correctChars = 0;
let incorrectChars = 0;
let currentText = '';
let currentCharIndex = 0;
let difficulty = 'medium'; // easy, medium, hard
let totalChars = 0;
let bestWPM = parseInt(localStorage.getItem('bestWPM')) || 0;
let bestAccuracy = parseInt(localStorage.getItem('bestAccuracy')) || 0;

// Initialize the game
function init() {
    currentText = getRandomText();
    displayText();
    textInput.value = '';
    setDifficultyTime();
    mediumBtn.classList.add('active');
    currentCharIndex = 0;
    correctChars = 0;
    incorrectChars = 0;
    totalChars = 0;
    updateStats();
}

// Get random text from sample texts
function getRandomText() {
    return sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
}

// Display the text with proper formatting
function displayText() {
    let html = '';
    const chars = currentText.split('');
    
    chars.forEach((char, index) => {
        if (index < currentCharIndex) {
            html += `<span style="color: var(--correct-color)">${char}</span>`;
        } else if (index === currentCharIndex) {
            html += `<span style="background-color: var(--current-bg)">${char}</span>`;
        } else {
            html += char;
        }
    });
    
    textDisplay.innerHTML = html;
    
    // Auto-scroll to current character
    const currentCharElement = textDisplay.querySelector('span[style*="background-color"]');
    if (currentCharElement) {
        currentCharElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Update game statistics
function updateStats() {
    timeDisplay.textContent = timeLeft;
    const currentWPM = Math.round((correctChars / 5) * (60 / (60 - timeLeft)) || 0);
    wpmDisplay.textContent = currentWPM;
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    accuracyDisplay.textContent = accuracy;
    correctDisplay.textContent = correctChars;
    incorrectDisplay.textContent = incorrectChars;
    const maxTime = { easy: 30, medium: 60, hard: 120 }[difficulty];
    const progress = (timeLeft / maxTime) * 100;
    progressFill.style.width = progress + '%';
}

// Check the typed character
function checkChar(char) {
    totalChars++;
    if (char === currentText[currentCharIndex]) {
        correctChars++;
        currentCharIndex++;
        
        // If all characters are typed correctly
        if (currentCharIndex === currentText.length) {
            clearInterval(timer);
            textInput.disabled = true;
            isPlaying = false;
            startButton.textContent = 'Qayta boshlash';
            startButton.disabled = false;
        }
    } else {
        incorrectChars++;
    }
    
    displayText();
    updateStats();
}

// Start the game
function startGame() {
    if (isPlaying) return;
    
    isPlaying = true;
    textInput.disabled = false;
    textInput.focus();
    startButton.disabled = true;
    
    init();
    
    // Start the countdown
    timer = setInterval(() => {
        timeLeft--;
        updateStats();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            textInput.disabled = true;
            isPlaying = false;
            startButton.textContent = 'Qayta boshlash';
            startButton.disabled = false;
            
            // Save best scores
            const maxTime = { easy: 30, medium: 60, hard: 120 }[difficulty];
            const finalWPM = Math.round((correctChars / 5) / (maxTime / 60) || 0);
            const finalAccuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
            
            if (finalWPM > bestWPM) {
                bestWPM = finalWPM;
                localStorage.setItem('bestWPM', bestWPM);
            }
            if (finalAccuracy > bestAccuracy) {
                bestAccuracy = finalAccuracy;
                localStorage.setItem('bestAccuracy', bestAccuracy);
            }
        }
    }, 1000);
}

// Event listeners
startButton.addEventListener('click', () => {
    if (!isPlaying) {
        startGame();
    } else {
        clearInterval(timer);
        isPlaying = false;
        startButton.textContent = 'Boshlash';
        textInput.disabled = true;
    }
});

textInput.addEventListener('input', (e) => {
    if (!isPlaying) return;
    
    const inputText = e.target.value;
    const currentChar = inputText[inputText.length - 1];
    
    if (currentChar) {
        checkChar(currentChar);
        e.target.value = '';
    }
});

// Initialize the game on page load
init();