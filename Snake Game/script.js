let game_board = document.querySelector('.game-board');
let buttons = document.querySelectorAll('.btn');
let score = document.querySelector('.score');


let boxSize = 30;

let cols = Math.floor(game_board.clientWidth / boxSize);
let rows = Math.floor(game_board.clientHeight / boxSize);


let blocks = [];

let direction = 'down';
let scores = 0;

let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };

let sanke = [{
    x: 4, y: 8
},
    // {
    //     x: 4, y: 9
    // }, {
    //     x: 4, y: 10
    // }
]


for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        let box = document.createElement('div')
        box.classList.add('box')
        // box.textContent = `${i}-${j}`;
        game_board.appendChild(box)
        blocks[`${i}-${j}`] = box;
    }
}

function drawSnake() {
    sanke.forEach((elem) => {
        blocks[`${elem.x}-${elem.y}`].classList.add('fill')
    })
}



setInterval(() => {
    blocks[`${food.x}-${food.y}`].classList.add('food')
    let head;
    if (direction == 'left') {
        head = { x: sanke[0].x, y: sanke[0].y - 1 };
    } else if (direction == 'right') {
        head = { x: sanke[0].x, y: sanke[0].y + 1 };
    }
    else if (direction == 'up') {
        head = { x: sanke[0].x - 1, y: sanke[0].y };
    }
    else if (direction == 'down') {
        head = { x: sanke[0].x + 1, y: sanke[0].y };
    }
    sanke.forEach((elem) => {
        blocks[`${elem.x}-${elem.y}`].classList.remove('fill')
    })


    let isCollision = false;

    for (let i = 1; i < sanke.length; i++) {
        if (head.x === sanke[i].x && head.y === sanke[i].y) {
            isCollision = true;
            break;
        }
    }

    if (isCollision) {
        alert("Game Over");
        window.location.reload();
    }

    sanke.unshift(head)
    sanke.pop()



    if (sanke[0].x === food.x && sanke[0].y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        sanke.unshift(head)
        scores++;
        score.textContent = scores;

    }





    if (sanke[0].x < 0 || sanke[0].y < 0 || sanke[0].x >= rows || sanke[0].y >= cols) {
        alert()
        window.location.reload()
    }

    drawSnake()
}, 100)


window.addEventListener('keydown', (e) => {

    // console.log(e.key)
    if (e.key === 'ArrowLeft' || e.key === 'a') {
        direction = 'left'
    } else if (e.key === 'ArrowDown' || e.key === 's') {
        direction = 'down'
    } else if (e.key === 'ArrowRight' || e.key === 'd') {
        direction = 'right'
    } else if (e.key === 'ArrowUp' || e.key === 'w') {
        direction = 'up'
    }
})

buttons.forEach((e) => {
    e.addEventListener('click', (e) => {
        let val = e.target.value;
        direction = val;
    })
})