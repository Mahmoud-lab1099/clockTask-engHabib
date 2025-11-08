

function clock (){

const date = new Date ();

let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

const fullclock = `${hours}:${minutes}:${seconds}`

const day = date.getDate();
const month = date.getMonth() + 1;
const year = date.getFullYear() ;

const fullDate = `${day} : ${month} : ${year}` ;





document.querySelector(".clock").textContent = fullclock;
document.querySelector(".date").textContent = fullDate;


}setInterval(clock, 1000);
clock ()


const box = document.querySelector(".mainDiv");
const box2 = document.querySelector(".smallDiv");



const gradients = [
  "linear-gradient(135deg, #ff6a00, #ee0979)",
  "linear-gradient(135deg, #00c3ff, #ffff1c)",
  "linear-gradient(135deg, #8e2de2, #4a00e0)",
  "linear-gradient(135deg, #11998e, #38ef7d)",
  "linear-gradient(135deg, #fc5c7d, #6a82fb)"
];
const gradients2 = [
    
    "linear-gradient(135deg, #fc5c7d, #6a82fb)",
    "linear-gradient(135deg, #8e2de2, #4a00e0)",
    "linear-gradient(135deg, #00c3ff, #ffff1c)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #ff6a00, #ee0979)",
    
  ];

let index = 0;

function changeBackground() {
  box.style.background = gradients[index];
  box2.style.background = gradients2[index];
  index = (index + 1) % gradients.length;   
  index = (index + 1) % gradients2.length;
}


changeBackground();


setInterval(changeBackground, 3000);