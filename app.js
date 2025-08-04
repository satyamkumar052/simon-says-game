let gameSeq = [];
let userSeq = [];

let started = false;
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
    console.log(gameSeq);
    gameFlash(randbtn);
}
  
function chackAns(idx) {

    if(userSeq[idx] === gameSeq[idx]) {
        if(userSeq.length == gameSeq.length)  {
            setTimeout(levelUp,750);
        } 
    } else {
        if(highscore>level){
            highscore = highscore;
        } else {
            highscore = level;
        }
        h2.innerText = `Game Over! Press any key to start\nYour Score is ${level}\nHighest score is ${highscore}`;
        reset();
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "#fff";
        },150);
    }
    
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");

    userSeq.push(userColor);
    chackAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns) {
    btn.addEventListener("click",btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}