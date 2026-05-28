const startBtn = document.querySelector("#start");
const stoptBtn = document.querySelector("#stop");
const resetBtn = document.querySelector("#reset");
const secunt = document.querySelector("#number");
const milisecund = document.querySelector("#milisecund");

let interval = null;
let sec = 0;
let milisec = 0;

const displayNum = () => {
  secunt.innerText = sec;
  milisecund.innerText = milisec < 10 ? "0" + milisec : milisec;
};

startBtn.addEventListener("click", () => {
  if (interval) {
    return null;
  }
  interval = setInterval(() => {
    if (milisec >= 100) {
      milisec = 0;
      sec++;
    }

    milisec++;
    displayNum();
    console.log(`Прошло ${sec} секунд.`);
  }, 10);
  //   interval = setInterval(() => {
  //      sec++
  //     displayNum();
  //     console.log(`Прошло ${sec} секунд.`);
  //   }, 1000);
  stoptBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    console.log(`Стоп на ${sec}.${milisec} секундах.`);
  });
  resetBtn.addEventListener("click", () => {
    if (interval !== null) {
      clearInterval(interval);
      interval = null;
    }
    sec = 0;
    milisec = 0;
    displayNum();
    console.log(`Обнуление.`);
  });
});
