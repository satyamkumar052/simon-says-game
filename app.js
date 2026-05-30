let gameSeq = [];
let step = 0;

let started = false;
let acceptingInput = false;
let level = 0;
let highscore = 0;

const h2 = document.querySelector("h2");
const startButton = document.querySelector("#start");
const pads = Array.from(document.querySelectorAll(".btn"));

function startGame() {
    if (started) return;
    started = true;
    startButton.disabled = true;
    startButton.textContent = "Playing";
    levelUp();
}

startButton.addEventListener("click", startGame);
document.addEventListener("keydown", (event) => {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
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

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
        acceptingInput = true;
    },250);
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
    
    h2.innerText = `Level ${level}`;

    const next = pads[Math.floor(Math.random() * pads.length)];
    gameSeq.push(next.id);
    gameFlash(next);
}

function checkAnswer(color) {
    if (color !== gameSeq[step]) {
        const score = level - 1;
        const expected = document.getElementById(gameSeq[step]).textContent;
        const pressed = document.getElementById(color).textContent;
        highscore = Math.max(highscore, score);
        h2.innerText = `Game over! Press a key or tap Restart\nExpected ${expected}, you pressed ${pressed}\nYour Score is ${score}\nHighest score is ${highscore}`;
        reset();
        document.body.style.backgroundColor = "red";
        setTimeout(function(){
            document.body.style.backgroundColor = "";
        },150);
        return;
    }

    step++;
    if (step === gameSeq.length) {
        acceptingInput = false;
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
    startButton.textContent = "Restart";
    started = false;
    acceptingInput = false;
    gameSeq = [];
    step = 0;
    level = 0;
}
