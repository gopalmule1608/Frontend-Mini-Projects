let input = document.getElementById('input');
let addBtn = document.querySelector('.addBtn');
let ulList = document.querySelector('.ulList');
let remove = document.querySelectorAll('.remove')
let box = document.querySelector('.box')
let buttons = document.querySelectorAll('.btn')
console.log(buttons)



addBtn.addEventListener('click', addTOdo)

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTOdo();
    }
})

function reInterVal() {
    let editVal = prompt('enter edit Value');
}


function addTOdo() {
    let val = input.value;
    if (val === '') {
        return alert('Enter a task');
    }
    let div = document.createElement('div');
    div.classList.add('li-div')

    div.innerHTML = `<li class ='liText'>${val}</li>
                        <div class="btnsDiv">
                            <input type="checkbox" class="checkbox">
                            <p class ='edit'>🖊️</p>
                            <p class ='remove'>❌</p>
                        </div>`
    ulList.appendChild(div)

    let checkbox = div.querySelector('.checkbox')
    let liText = div.querySelector('.liText')
    let remove = div.querySelector('.remove');
    let edit = div.querySelector('.edit')


    checkbox.addEventListener('change', function () {
        liText.classList.toggle('line-through');
    })

    remove.addEventListener('click', function () {
        box.style.display = 'block'
        buttons.forEach((e) => {
            e.addEventListener('click', function () {
                if (e.value === 'yes') {
                    div.remove()
                    box.style.display = 'none'
                } else if (e.value === 'cancel') {
                    box.style.display = 'none'
                }
            })
        })



    })

    edit.addEventListener('click', function () {
        let editVal = prompt('enter edit Value');
        if (editVal === '') {
            return alert('do not set blank value')
        } else {

            liText.textContent = editVal;
        }

    })

    input.value = "";
};

