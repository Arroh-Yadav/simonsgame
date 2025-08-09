let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","green","purple"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

let highscore=0;
let score=document.createElement("h2");

score.classList.add("score");
document.querySelector("body").append(score);

document.addEventListener("keypress",function() {
    if(started==false) {
       
        started=true;

        levelup();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    },200);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    },200);
}

function levelup() {
    userSeq=[];
    
    level++;
    h2.innerHTML=`level ${level}`;

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randbtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randbtn);
    gameSeq.push(randColor);
   
    gameFlash(randbtn);
};

function checkAns(idx) {
    // console.log("curr level :", level);
    if(userSeq[idx]===gameSeq[idx]) {
        if(userSeq.length==gameSeq.length) {
            setTimeout(levelup,1000);
        }
    } else {
        h2.innerHTML=(`Game Over ! Your score was level <b>${level-1}</b> <br> Press any key to start again.`);
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor="white";
        },150);
        if(highscore<level) {
            highscore=level-1;          
        }
        score.innerText=`Highest score: level ${highscore}`;
        reset();
    }
 
};
score.innerText=`Highest score: level ${highscore}`;


function btnPress() {

    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(gameSeq);
    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
 for(btn of allBtns) {
    btn.addEventListener("click",btnPress);
 };

 function reset() {
    highscore=level-1;
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
 }
