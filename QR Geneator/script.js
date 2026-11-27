let input = document.getElementById('input');
let Btn = document.querySelector('.Btn');
let img = document.querySelector('#img')
console.log(input,Btn,img)

Btn.addEventListener('click',()=>{
    let inputVal = input.value;
    
    if(inputVal === ""){
        alert('Please Enter name, url......')
        return;
    }else{

        img.setAttribute("src",`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputVal}`)
       input.value="";
    }

})