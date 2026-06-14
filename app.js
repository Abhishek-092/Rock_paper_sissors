// Game State
let playerScore = 0;
let cpuScore = 0;
let currentStreak = 0;
let isPlaying = false;
let soundEnabled = true;

// Sound System (Web Audio API)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(freq, type, duration, delay = 0) {
    if (!soundEnabled) return;
    setTimeout(() => {
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.error("Audio error", e);
        }
    }, delay * 1000);
}

function playWinSound() {
    playTone(330, 'sine', 0.1, 0);
    playTone(440, 'sine', 0.1, 0.08);
    playTone(554, 'sine', 0.15, 0.16);
    playTone(659, 'sine', 0.3, 0.24);
}

function playLoseSound() {
    playTone(220, 'sawtooth', 0.15, 0);
    playTone(180, 'sawtooth', 0.2, 0.15);
    playTone(150, 'sawtooth', 0.4, 0.3);
}

function playDrawSound() {
    playTone(293.66, 'triangle', 0.15, 0);
    playTone(293.66, 'triangle', 0.15, 0.15);
}

function playTickSound() {
    playTone(400, 'sine', 0.05, 0);
}

function playSelectSound() {
    playTone(523.25, 'sine', 0.08, 0);
}

// Choices mapping
const emojiMap = {
    rock: '👊',
    paper: '✋',
    scissors: '✌️'
};

// DOM elements
const playerScoreEl = document.getElementById('player-score');
const cpuScoreEl = document.getElementById('cpu-score');
const winStreakEl = document.getElementById('win-streak');
const playerHand = document.getElementById('player-hand');
const cpuHand = document.getElementById('cpu-hand');
const playerLabel = document.getElementById('player-choice-label');
const cpuLabel = document.getElementById('cpu-choice-label');
const gameStatus = document.getElementById('game-status');
const countdownEl = document.getElementById('countdown');
const logContainer = document.getElementById('log-container');
const resetBtn = document.getElementById('reset-game');
const soundToggle = document.getElementById('sound-toggle');
const soundOnIcon = document.getElementById('sound-on-icon');
const soundOffIcon = document.getElementById('sound-off-icon');

// Sound control
soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
        soundOnIcon.classList.remove('hidden');
        soundOffIcon.classList.add('hidden');
    } else {
        soundOnIcon.classList.add('hidden');
        soundOffIcon.classList.remove('hidden');
    }
});

// Setup click handlers for weapons
const buttons = document.querySelectorAll('.choice-btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (isPlaying) return;
        const choice = btn.dataset.choice;
        playSelectSound();
        runRound(choice);
    });
});

// Reset logic
resetBtn.addEventListener('click', () => {
    playerScore = 0;
    cpuScore = 0;
    currentStreak = 0;
    playerScoreEl.textContent = '0';
    cpuScoreEl.textContent = '0';
    winStreakEl.textContent = '0';
    
    playerHand.textContent = '👊';
    cpuHand.textContent = '👊';
    playerLabel.textContent = 'Ready';
    cpuLabel.textContent = 'Ready';
    
    gameStatus.textContent = 'CHOOSE YOUR WEAPON';
    countdownEl.textContent = '';
    
    logContainer.innerHTML = '<div class="empty-log">Battle has not commenced yet.</div>';
    playTone(600, 'sine', 0.3);
});

// Game logic round runner
function runRound(playerChoice) {
    isPlaying = true;
    
    // Reset hands to rock for the shaking animation
    playerHand.textContent = '👊';
    cpuHand.textContent = '👊';
    playerLabel.textContent = 'Counting...';
    cpuLabel.textContent = 'Counting...';
    
    // Add shaking classes
    playerHand.classList.add('shaking-player');
    cpuHand.classList.add('shaking-cpu');
    
    let count = 3;
    countdownEl.textContent = count;
    gameStatus.textContent = 'CLASH IN...';
    playTickSound();

    const interval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownEl.textContent = count;
            playTickSound();
        } else {
            clearInterval(interval);
            
            // Remove shaking
            playerHand.classList.remove('shaking-player');
            cpuHand.classList.remove('shaking-cpu');
            countdownEl.textContent = 'GO!';
            
            evaluateWinner(playerChoice);
        }
    }, 450);
}

function evaluateWinner(playerChoice) {
    // CPU Random Choice
    const choices = ['rock', 'paper', 'scissors'];
    const cpuChoice = choices[Math.floor(Math.random() * 3)];
    
    // Show choices
    playerHand.textContent = emojiMap[playerChoice];
    cpuHand.textContent = emojiMap[cpuChoice];
    playerLabel.textContent = playerChoice;
    cpuLabel.textContent = cpuChoice;
    
    let result = '';
    
    if (playerChoice === cpuChoice) {
        result = 'draw';
    } else if (
        (playerChoice === 'rock' && cpuChoice === 'scissors') ||
        (playerChoice === 'paper' && cpuChoice === 'rock') ||
        (playerChoice === 'scissors' && cpuChoice === 'paper')
    ) {
        result = 'win';
    } else {
        result = 'lose';
    }
    
    // Handle results
    if (result === 'win') {
        playerScore++;
        currentStreak++;
        gameStatus.textContent = 'YOU WON! 🎉';
        gameStatus.style.color = 'var(--win-color)';
        playWinSound();
    } else if (result === 'lose') {
        cpuScore++;
        currentStreak = 0;
        gameStatus.textContent = 'YOU LOST 😢';
        gameStatus.style.color = 'var(--lose-color)';
        playLoseSound();
    } else {
        gameStatus.textContent = "IT'S A DRAW! 🤝";
        gameStatus.style.color = 'var(--draw-color)';
        playDrawSound();
    }
    
    // Update score board
    playerScoreEl.textContent = playerScore;
    cpuScoreEl.textContent = cpuScore;
    winStreakEl.textContent = currentStreak;
    
    // Log Match
    addLog(playerChoice, cpuChoice, result);
    
    // Allow player to click again after a small pause
    setTimeout(() => {
        isPlaying = false;
        gameStatus.style.color = 'var(--text-primary)';
        countdownEl.textContent = '';
    }, 1200);
}

function addLog(playerChoice, cpuChoice, result) {
    const emptyLog = logContainer.querySelector('.empty-log');
    if (emptyLog) {
        emptyLog.remove();
    }
    
    const logItem = document.createElement('div');
    logItem.className = 'log-item';
    
    const playerText = playerChoice.toUpperCase();
    const cpuText = cpuChoice.toUpperCase();
    
    let resultClass = '';
    let resultLabel = '';
    
    if (result === 'win') {
        resultClass = 'win';
        resultLabel = 'WIN';
    } else if (result === 'lose') {
        resultClass = 'lose';
        resultLabel = 'LOSE';
    } else {
        resultClass = 'draw';
        resultLabel = 'DRAW';
    }
    
    logItem.innerHTML = `
        <span class="log-result ${resultClass}">${resultLabel}</span>
        <span class="log-details">${playerText} vs ${cpuText}</span>
    `;
    
    logContainer.insertBefore(logItem, logContainer.firstChild);
}
