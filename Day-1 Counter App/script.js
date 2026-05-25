let currentCount = document.querySelector("h2");

let decreaseBtn = document.querySelector("#dec");
let resetBtn = document.querySelector("#reset");
let increaseBtn = document.querySelector("#inc");

let count = 0;

decreaseBtn.addEventListener("click",function(){
    count = count-1;
    currentCount.innerText = count;
});

increaseBtn.addEventListener("click",function(){
    count = count+1;
    currentCount.innerText = count;
});

resetBtn.addEventListener("click",function(){
    count = 0;
    currentCount.innerText = count;
});