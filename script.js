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
const correctDisplay = document.getElementById('correct');
const incorrectDisplay = document.getElementById('incorrect');
const startButton = document.getElementById('start-btn');

// Game variables
let timeLeft = 60;
let timer;
let isPlaying = false;
let correctChars = 0;
let incorrectChars = 0;
let currentText = '';
let currentCharIndex = 0;

// Initialize the game
function init() {
    currentText = getRandomText();
    displayText();
    textInput.value = '';
    timeLeft = 60;
    currentCharIndex = 0;
    correctChars = 0;
    incorrectChars = 0;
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
            html += `<span class="text-green-500">${char}</span>`;
        } else if (index === currentCharIndex) {
            html += `<span class="bg-yellow-200">${char}</span>`;
        } else {
            html += char;
        }
    });
    
    textDisplay.innerHTML = html;
    
    // Auto-scroll to current character
    const currentCharElement = textDisplay.querySelector('span.bg-yellow-200');
    if (currentCharElement) {
        currentCharElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Update game statistics
function updateStats() {
    timeDisplay.textContent = timeLeft;
    wpmDisplay.textContent = Math.round((correctChars / 5) * (60 / (60 - timeLeft)) || 0);
    correctDisplay.textContent = correctChars;
    incorrectDisplay.textContent = incorrectChars;
}

// Check the typed character
function checkChar(char) {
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