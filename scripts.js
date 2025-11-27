// Game constants
const CHOICES = ['rock', 'paper', 'scissors'];
const CHOICE_IMAGES = {
    rock: 'rock.png',
    paper: 'paper.png',
    scissors: 'scissors.png'
};

// Sound effects (using Web Audio API to create sounds)
const soundEffects = {
    click: null,
    win: null,
    lose: null,
    tie: null
};

// Initialize sounds
function initializeSounds() {
    // Create simple beep sounds using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Click sound - short beep
    soundEffects.click = () => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.frequency.value = 1000;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.1);
    };

    // Win sound - ascending tones
    soundEffects.win = () => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
        
        osc.frequency.setValueAtTime(400, audioContext.currentTime);
        osc.frequency.linearRampToValueAtTime(600, audioContext.currentTime + 0.2);
        osc.frequency.linearRampToValueAtTime(800, audioContext.currentTime + 0.4);
        
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.4);
    };

    // Lose sound - descending tones
    soundEffects.lose = () => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
        
        osc.frequency.setValueAtTime(600, audioContext.currentTime);
        osc.frequency.linearRampToValueAtTime(400, audioContext.currentTime + 0.2);
        osc.frequency.linearRampToValueAtTime(200, audioContext.currentTime + 0.4);
        
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.4);
    };

    // Tie sound - two equal tones
    soundEffects.tie = () => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        osc.frequency.setValueAtTime(500, audioContext.currentTime);
        osc.frequency.setValueAtTime(500, audioContext.currentTime + 0.15);
        osc.frequency.setValueAtTime(600, audioContext.currentTime + 0.15);
        
        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.3);
    };
}

// Game state
let scores = {
    player: 0,
    computer: 0,
    tie: 0
};

// Load scores from localStorage
function loadScores() {
    const saved = localStorage.getItem('rpsScores');
    if (saved) {
        scores = JSON.parse(saved);
        updateScoreDisplay();
    }
}

// Save scores to localStorage
function saveScores() {
    localStorage.setItem('rpsScores', JSON.stringify(scores));
}

// Get computer's random choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[randomIndex];
}

// Determine the winner
function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    }

    return 'computer';
}

// Update score display
function updateScoreDisplay() {
    document.getElementById('playerScore').textContent = scores.player;
    document.getElementById('computerScore').textContent = scores.computer;
    document.getElementById('tieScore').textContent = scores.tie;
}

// Display result
function displayResult(playerChoice, computerChoice, winner) {
    // Update images
    const playerChoiceImg = document.getElementById('playerChoiceImg');
    const computerChoiceImg = document.getElementById('computerChoiceImg');
    
    playerChoiceImg.src = CHOICE_IMAGES[playerChoice];
    computerChoiceImg.src = CHOICE_IMAGES[computerChoice];

    // Add animation class
    playerChoiceImg.classList.remove('active', 'bounce', 'shake');
    computerChoiceImg.classList.remove('active', 'bounce', 'shake');
    
    setTimeout(() => {
        playerChoiceImg.classList.add('active', 'bounce');
        computerChoiceImg.classList.add('active', 'bounce');
    }, 10);

    // Update message
    const resultMessage = document.getElementById('resultMessage');
    resultMessage.classList.remove('win', 'lose', 'tie');
    
    if (winner === 'player') {
        resultMessage.textContent = '🎉 You Win! 🎉';
        resultMessage.className = 'result-message win pulse';
        scores.player++;
        if (soundEffects.win) soundEffects.win();
    } else if (winner === 'computer') {
        resultMessage.textContent = '🤖 Computer Wins! 🤖';
        resultMessage.className = 'result-message lose shake';
        scores.computer++;
        if (soundEffects.lose) soundEffects.lose();
    } else {
        resultMessage.textContent = '🤝 It\'s a Tie! 🤝';
        resultMessage.className = 'result-message tie bounce';
        scores.tie++;
        if (soundEffects.tie) soundEffects.tie();
    }

    // Update scores with animation
    updateScoreDisplay();
    animateScoreUpdate(winner);
    saveScores();
}

// Animate score update
function animateScoreUpdate(winner) {
    if (winner === 'player') {
        const playerScore = document.getElementById('playerScore');
        playerScore.parentElement.classList.remove('score-pop');
        void playerScore.parentElement.offsetWidth; // Trigger reflow
        playerScore.parentElement.classList.add('score-pop');
    } else if (winner === 'computer') {
        const computerScore = document.getElementById('computerScore');
        computerScore.parentElement.classList.remove('score-pop');
        void computerScore.parentElement.offsetWidth; // Trigger reflow
        computerScore.parentElement.classList.add('score-pop');
    } else {
        const tieScore = document.getElementById('tieScore');
        tieScore.parentElement.classList.remove('score-pop');
        void tieScore.parentElement.offsetWidth; // Trigger reflow
        tieScore.parentElement.classList.add('score-pop');
    }
}

// Handle choice button click
function handleChoice(event) {
    const button = event.currentTarget;
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const winner = determineWinner(playerChoice, computerChoice);

    // Play click sound
    if (soundEffects.click) soundEffects.click();

    // Visual feedback - button press animation
    button.classList.add('button-press');
    setTimeout(() => {
        button.classList.remove('button-press');
    }, 300);

    displayResult(playerChoice, computerChoice, winner);
}

// Reset scores
function resetScores() {
    if (confirm('Are you sure you want to reset all scores? This action cannot be undone.')) {
        scores = {
            player: 0,
            computer: 0,
            tie: 0
        };
        updateScoreDisplay();
        saveScores();

        // Clear result display
        document.getElementById('resultMessage').textContent = 'Make your choice!';
        document.getElementById('resultMessage').className = 'result-message';
        document.getElementById('playerChoiceImg').src = '';
        document.getElementById('computerChoiceImg').src = '';
    }
}

// Initialize game
function initGame() {
    // Load saved scores
    loadScores();

    // Initialize sounds
    try {
        initializeSounds();
    } catch (e) {
        console.log('Web Audio API not available:', e);
    }

    // Add event listeners to choice buttons
    const choiceButtons = document.querySelectorAll('.choice-btn');
    choiceButtons.forEach(button => {
        button.addEventListener('click', handleChoice);
    });

    // Add event listener to reset button
    const resetBtn = document.getElementById('resetBtn');
    resetBtn.addEventListener('click', resetScores);
}

// Start game when DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);
