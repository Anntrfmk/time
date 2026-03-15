const items=document.querySelectorAll(".countdownitem > h4");
const countdownElement=document.querySelector(".countdown");
//дата щотчика місяці рахує з 0
let countdownDate = new Date(2026, 5, 24, 20, 54, 0).getTime();


function getCountdownTime(){
    //отримати час теперешній
    const now =new Date ().getTime();
    //найти різницю між теперешнім часом і вказаним
    const distance=countdownDate - now
    // 1s =1000ms
    //1m=60s
    //1h=60m
    //1d=24h

    //створюєм перемінні в ms
    const oneDay=24*60*60*1000;
    const oneHour=60*60*1000;
    const oneMin=60*1000;

    // підрахунок (Math.floor- округлення)
    let days = Math.floor(distance/oneDay);
    let hours= Math.floor((distance%oneDay)/oneHour);
    let minutes=Math.floor((distance%oneHour)/oneMin);
    let seconds=Math.floor((distance%oneMin)/1000);

    //масив з змінними
    const values=[days, hours, minutes,seconds];

    //додати значення змінних на сторінку
    items.forEach(function(item,index){
        item.textContent=values[index];
   
    });
    if (distance<0){
        clearInterval(countdown);
        //переписуєм html
        countdownElement.innerHTML ="<h4 class='expired'>sale started!</h4>"

    }
}

//оновлення кожну секунду
let countdown=setInterval(getCountdownTime, 1000);
//ініціалізація теперешнього часу
getCountdownTime();


