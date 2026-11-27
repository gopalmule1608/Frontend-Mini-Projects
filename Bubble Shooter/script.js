let buutons = document.querySelector('.buutons');
let time = document.querySelector('.time');
let userScore = document.querySelector('.userScore');
let target = document.querySelector('.target');
let restar = document.querySelector('.restar');



function getbubble() {
    buutons.innerHTML = '';
    let clutter = '';
    for (let i = 1; i <= 170; i++) {
        clutter += `<div class="bubble">${Math.floor(Math.random() * 10)}</div>`
    }
    buutons.innerHTML = clutter;
}
getbubble()

let score = 0;
function increseScore() {
    score += 10;
    userScore.textContent = score;
}

let timecount = 10;
let cancel = setInterval(function () {
    if (timecount > 0) {
        timecount--;
        time.textContent = timecount;
        console.log(timecount)
    } else {
        clearInterval(cancel)
        buutons.innerHTML = `
        <div class= "kunali">
        <h1>Game Over</h1>
        <h1> your score is :- ${score}</h1> 
       
        </div>
        `
    }
}, 1000)


buutons.addEventListener("click", function (dets) {
    let clickVal = dets.target.textContent;

    if (clickVal === target.textContent) {
        increseScore()
        getTarget()
        getbubble()
    }
})


function getTarget() {
    target.textContent = Math.floor(Math.random() * 10);
}
getTarget()

console.log(target)

