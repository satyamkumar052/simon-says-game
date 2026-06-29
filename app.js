let gameSeq = [];
let step = 0;

let started = false;
let acceptingInput = false;
let level = 0;
let highscore = 0;
const scoreKey = "simon-says.best";
try {
    const savedScore = Number(localStorage.getItem(scoreKey));
    if (Number.isSafeInteger(savedScore) && savedScore > 0) highscore = savedScore;
} catch {
    // Keep the in-memory score if browser storage is unavailable.
}

const h2 = document.querySelector("h2");
const startButton = document.querySelector("#start");
const pace = document.querySelector("#pace");
const speeds = {
    slow: { flash: 600, gap: 300 },
    normal: { flash: 350, gap: 180 },
    fast: { flash: 220, gap: 130 },
};
const pads = Array.from(document.querySelectorAll(".btn"));

function startGame() {
    if (started) return;
    started = true;
    h2.classList.remove("game-over");
    startButton.disabled = true;
    pace.disabled = true;
    startButton.textContent = "Playing";
    levelUp();
}

startButton.addEventListener("click", startGame);
document.addEventListener("keydown", (event) => {
    if (event.target === pace || event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
    if (!started) {
        if (event.key.length === 1 || event.key === "Enter") {
            event.preventDefault();
            startGame();
        }
        return;
    }

    if (/^[1-4]$/.test(event.key)) {
        pads[Number(event.key) - 1].click();
    }
});

function playSequence(index = 0) {
    const timing = speeds[pace.value];
    const pad = document.getElementById(gameSeq[index]);
    pad.classList.add("flash");
    setTimeout(() => {
        pad.classList.remove("flash");
        if (index + 1 < gameSeq.length) {
            // Leave a gap so two flashes on the same pad are distinct.
            setTimeout(() => playSequence(index + 1), timing.gap);
        } else {
            h2.innerText = `Level ${level} · Your turn`;
            acceptingInput = true;
        }
    }, timing.flash);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() { 
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    step = 0;
    level++;
    
    h2.innerText = `Level ${level} · Watch`;

    const next = pads[Math.floor(Math.random() * pads.length)];
    gameSeq.push(next.id);
    playSequence();
}

function checkAnswer(color) {
    if (color !== gameSeq[step]) {
        const score = level - 1;
        const expected = document.getElementById(gameSeq[step]).textContent;
        const pressed = document.getElementById(color).textContent;
        h2.innerText = `Game over! Press a key or tap Restart\nExpected ${expected}, you pressed ${pressed}\nYour Score is ${score}\nHighest score is ${highscore}`;
        reset();
        h2.classList.add("game-over");
        return;
    }

    step++;
    if (step === gameSeq.length) {
        acceptingInput = false;
        if (level > highscore) {
            highscore = level;
            try {
                localStorage.setItem(scoreKey, String(highscore));
            } catch {
                // Private browsing can prevent writes.
            }
        }
        h2.innerText = `Level ${level} complete`;
        setTimeout(levelUp, 750);
    }
}

function btnPress() {
    if (!acceptingInput) return;

    userFlash(this);
    checkAnswer(this.id);
}

for (const btn of pads) {
    btn.addEventListener("click",btnPress);
}

function reset() {
    startButton.disabled = false;
    pace.disabled = false;
    startButton.textContent = "Restart";
    started = false;
    acceptingInput = false;
    gameSeq = [];
    step = 0;
    level = 0;
}
