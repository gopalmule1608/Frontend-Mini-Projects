let body = document.querySelector('body');
let input = document.querySelector('#input');
let applyBtn = document.querySelector('.applyBtn');
let btn = document.querySelectorAll('.btn');
let randomBtn = document.querySelector('.randomBtn');

let colorArr = ["red", "blue", "green", "yellow", "black", "white", "gray", "orange", "pink", "purple", "brown", "cyan", "magenta", "lime", "navy", "teal", "indigo", "violet", "gold", "silver", "coral"]



btn.forEach((btnon) => {
    let btnColor = btnon.textContent;
    btnon.style.backgroundColor = btnColor;
    btnon.addEventListener('click', () => {
        body.style.backgroundColor = btnColor;
    })
})

randomBtn.addEventListener('click', () => {
    let color = Math.floor(Math.random() * colorArr.length);
    body.style.backgroundColor = `${colorArr[color]}`
})

applyBtn.addEventListener('click', () => {

    if (input.value === "") {
        alert("please enter the color / hexcode etc")
        return;
    }
    let inputVal = input.value.toLowerCase();
    body.style.backgroundColor = `${inputVal}`
    input.value = ""
})