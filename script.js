// Game State
const state = {
    home: { score: 0, sets: 0, name: 'Home Tigers' },
    away: { score: 0, sets: 0, name: 'Away Eagles' },
    currentSet: 1,
    maxPoints: 25, // Play to 25 points normally
    decidingSetMaxPoints: 15 // 5th set plays to 15
};

// DOM Elements
const elements = {
    homeScore: document.getElementById('home-score'),
    awayScore: document.getElementById('away-score'),
    homeSets: document.getElementById('home-sets'),
    awaySets: document.getElementById('away-sets'),
    currentSet: document.getElementById('current-set'),
    events: document.getElementById('events')
};

// Update DOM
function updateDisplay(teamUpdated) {
    elements.homeScore.textContent = state.home.score;
    elements.awayScore.textContent = state.away.score;
    elements.homeSets.textContent = state.home.sets;
    elements.awaySets.textContent = state.away.sets;
    elements.currentSet.textContent = state.currentSet;

    // Add brief animation to updated score
    if (teamUpdated) {
        const scoreEl = teamUpdated === 'home' ? elements.homeScore : elements.awayScore;
        scoreEl.classList.add('update');
        setTimeout(() => scoreEl.classList.remove('update'), 300);
    }
}

function logEvent(message) {
    elements.events.innerHTML = `<p class="fade-in">${message}</p>`;
}

function checkSetWinner() {
    const pointsToWin = state.currentSet === 5 ? state.decidingSetMaxPoints : state.maxPoints;

    // Must win by 2 points
    if (state.home.score >= pointsToWin && state.home.score - state.away.score >= 2) {
        return 'home';
    }
    if (state.away.score >= pointsToWin && state.away.score - state.home.score >= 2) {
        return 'away';
    }
    return null;
}

function checkMatchWinner() {
    if (state.home.sets === 3) return 'home';
    if (state.away.sets === 3) return 'away';
    return null;
}

// Simulation logic (since it's non-interactive digital signage)
function simulatePoint() {
    const matchWinner = checkMatchWinner();
    if (matchWinner) {
        logEvent(`Match Complete! ${state[matchWinner].name} win ${state[matchWinner].sets}-${state[matchWinner === 'home' ? 'away' : 'home'].sets}`);
        // Reset after a long delay
        setTimeout(resetMatch, 10000);
        return;
    }

    // Randomly award a point (slight advantage to home team for demo)
    const winningTeam = Math.random() < 0.55 ? 'home' : 'away';
    state[winningTeam].score++;

    // Generate some random event text
    const actions = ['Spike!', 'Block!', 'Ace!', 'Kill!', 'Tip!'];
    const action = actions[Math.floor(Math.random() * actions.length)];
    logEvent(`${state[winningTeam].name} scores! (${action})`);

    updateDisplay(winningTeam);

    const setWinner = checkSetWinner();
    if (setWinner) {
        state[setWinner].sets++;
        logEvent(`Set ${state.currentSet} goes to ${state[setWinner].name}!`);

        const isMatchWinner = checkMatchWinner();

        if (!isMatchWinner) {
            // Move to next set after delay
            setTimeout(() => {
                state.currentSet++;
                state.home.score = 0;
                state.away.score = 0;
                logEvent(`Starting Set ${state.currentSet}`);
                updateDisplay();
            }, 5000);
        } else {
            updateDisplay();
        }
    }
}

function resetMatch() {
    state.home.score = 0;
    state.away.score = 0;
    state.home.sets = 0;
    state.away.sets = 0;
    state.currentSet = 1;
    logEvent('New Match Starting!');
    updateDisplay();
}

// Start simulation loop
setInterval(() => {
    // Only simulate if we aren't waiting between sets/matches
    const setWinner = checkSetWinner();
    const matchWinner = checkMatchWinner();

    if (!setWinner && !matchWinner) {
        simulatePoint();
    }
}, 3000); // Point every 3 seconds for demonstration purposes

// Initial setup
updateDisplay();