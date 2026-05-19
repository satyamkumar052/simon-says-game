let gameSeq = [];
let userSeq = [];

let started = false;
let acceptingInput = false;
let level = 0;
let highscore = 0;

let h2 = document.querySelector("h2");

let  color = ["yellow","red","green","purple"];

document.addEventListener("keypress",function(){
    if(started == false) {
        console.log("Game Started");
        started = true;
        
        levelUp();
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
    userSeq = [];
    level++;
    
    h2.innerText = `Level ${level}`;

    let randidx = Math.floor(Math.random()*4);
    let randcol = color[randidx];
    let randbtn = document.querySelector(`.${randcol}`);
    gameSeq.push(randcol);
    gameFlash(randbtn);
}
  
function checkAnswer(idx) {
    if (userSeq[idx] !== gameSeq[idx]) {
        const score = level - 1;
        highscore = Math.max(highscore, score);
        h2.innerText = `Game Over! Press any key to start\nYour Score is ${score}\nHighest score is ${highscore}`;
        reset();
        document.body.style.backgroundColor = "red";
        setTimeout(function(){
            document.body.style.backgroundColor = "";
        },150);
        return;
    }

    if (userSeq.length === gameSeq.length) {
        acceptingInput = false;
        setTimeout(levelUp, 750);
    }
}

function btnPress() {
    if (!acceptingInput) return;

    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);
    checkAnswer(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (const btn of allbtns) {
    btn.addEventListener("click",btnPress);
}

function reset() {
    started = false;
    acceptingInput = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
