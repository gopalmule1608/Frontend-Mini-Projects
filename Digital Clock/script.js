let time = document.querySelector('.time');
let ampm = document.querySelector('.ampm');
let day = document.querySelector('.day');

const dayName = ["Sunday", "Monday", "Thuesday", "Wednesday", "Thusday", "Friday", "Saturday"]

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]



setInterval(() => {
    let newDate = new Date();
    let dayname = newDate.getDay();
    let monthName = newDate.getMonth();
    let todayDate = newDate.getDate();
    let year = newDate.getFullYear();
    let hrs = newDate.getHours();
    let min = newDate.getMinutes();
    let sec = newDate.getSeconds();

    ampm = hrs < 12 ? ampm.textContent ="AM":"PM" 
    // hrs = ampm === "PM" || hrs !== 12 ? hrs - 12 : hrs;
    hrs = hrs % 12;
    hrs = hrs === 0 ? 12 : hrs;

    hrs = hrs < 10 ? "0" + hrs : hrs; 
    min = min < 10 ? "0" + min : min; 
    sec = sec < 10 ? "0" + sec : sec;
    


    time.textContent = `${hrs}:${min}:${sec}`;

    day.textContent = `${dayName[dayname]}, ${months[monthName]} ${todayDate}/ ${year}`


     
}, 1000)