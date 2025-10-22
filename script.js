
const totalFocus = 0.4 * 60 ;
const totalBreak = 0.1 * 60 ;
const totalRest = 0.2 * 60 ;
let time = totalFocus ;
let mode = "focus" ; 
let timerId = null ;
let isRunning = false;
let focusCount = 0 ;


const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const startIcon = startBtn.querySelector("i");
const resetBtn = document.getElementById("reset-btn");
const resetIcon = resetBtn.querySelector("i")
const focusBtn = document.getElementById("focus-btn");
const breakBtn = document.getElementById("break-btn");
const timerCard = document.getElementById("timer-card");
const restBtn = document.getElementById("rest-btn");


const focusAlarm = new Audio("./assets/sound/focus-alarm.mp3");
const breakAlarm = new Audio("./assets/sound/break-alarm.mp3");


function updateDisplay(){
    const minute = Math.floor(time / 60).toString().padStart(2,"0");
    const second = Math.floor(time % 60).toString().padStart(2,"0");
    timerEl.textContent = `${minute} : ${second}` ;
}

updateDisplay();



function showMessage(msg) {
  const message = document.getElementById("simple-msg");
  const msgText = document.getElementById("msg-text");
  message.classList.remove("hidden"); // نمایش پیام
  msgText.textContent = msg;
}

// بستن پیام با کلیک روی ×
document.getElementById("msg-close").addEventListener("click", () => {
  document.getElementById("simple-msg").classList.add("hidden");
});



if (mode === "focus") {
  focusBtn.classList.add("active");
  breakBtn.classList.remove("active");
  restBtn.classList.remove("active");

} else if (mode === "break") {
  focusBtn.classList.remove("active");
  restBtn.classList.remove("active");
  breakBtn.classList.add("active");
} else{
   focusBtn.classList.remove("active");
   breakBtn.classList.remove("active");
   restBtn.classList.add("active");
}



function updateRingColor() {
  timerEl.classList.remove("ring-green-600", "ring-blue-600", "ring-red-600", "shadow-green-500", "shadow-blue-500", "shadow-red-500" );
  timerEl.classList.add( "ring-8", "ring-offset-4" );
   if (mode === "focus") {
    timerEl.classList.add("ring-8", "ring-offset-4", "ring-green-600", "shadow-xl", "shadow-green-500");
  } else if (mode === "break") {
    timerEl.classList.add("ring-8", "ring-offset-4", "ring-blue-600", "shadow-xl", "shadow-blue-500");
  } else {
    timerEl.classList.add("ring-8", "ring-offset-4", "ring-red-600", "shadow-xl", "shadow-red-500")
  }
  
}

updateRingColor()


function startTime(){
     timerId = setInterval(()=>{
            time--;
            updateDisplay();

            if(time <= 0){
                clearInterval(timerId);
                isRunning = false;

                if(mode === "focus"){
                  focusCount ++ ;
                  console.log("focus count:" , focusCount )
                  if (focusCount === 4){
                    mode = "rest" ;
                    time = totalRest ;
                    restBtn.classList.add("active");
                    focusBtn.classList.remove("active");
                    breakBtn.classList.remove("active");
                    showMessage("its rest time ");
                    focusCount = 0
                  }else{
                    mode = "break" ; 
                    time = totalBreak ;
                    breakBtn.classList.add("active");
                    focusBtn.classList.remove("active");
                    breakAlarm.play();
                    showMessage("its break time ");
                  }
                }else {
                    mode = "focus" ;
                    time = totalFocus ;
                    focusBtn.classList.add("active");
                    breakBtn.classList.remove("active");
                    restBtn.classList.remove("active");
                    focusAlarm.play();
                    showMessage("its focus time");
                }
                updateDisplay();
                updateRingColor();
                    startIcon.classList.replace("fa-pause", "fa-play");
                return;
            }
        },1000);
}

startBtn.addEventListener("click",()=>{
    if (isRunning){
        clearInterval(timerId);
        isRunning = false;
        startIcon.classList.replace("fa-pause", "fa-play");
    }else{
       startTime();
        isRunning = true;
                startIcon.classList.replace("fa-play", "fa-pause");

    }
});


resetBtn.addEventListener("click", ()=>{
    clearInterval(timerId);
    isRunning=false;
    time = (mode === "focus" ? totalFocus: totalBreak );
    startIcon.classList.replace("fa-pause", "fa-play");

    updateDisplay()
});


focusBtn.addEventListener("click",()=>{
    mode = "focus" ;
    focusBtn.classList.add("active");
    breakBtn.classList.remove("active");
    restBtn.classList.remove("active")
    clearInterval(timerId);
    isRunning= false;
    time = totalFocus ;
    startIcon.classList.replace("fa-pause", "fa-play");
    updateDisplay();
    updateRingColor();
});

breakBtn.addEventListener("click",()=>{
    mode= 'break' ;
    focusBtn.classList.remove("active")
    restBtn.classList.remove("active")

    breakBtn.classList.add("active");
    clearInterval(timerId);
    isRunning= false;
    time = totalBreak ;
    startIcon.classList.replace("fa-pause", "fa-play");
    updateDisplay();
    updateRingColor();
})

restBtn.addEventListener("click",()=>{
    mode = "rest" ;
    restBtn.classList.add("active")
    focusBtn.classList.remove("active");
    breakBtn.classList.remove("active");
    clearInterval(timerId);
    isRunning= false;
    time = totalFocus ;
    startIcon.classList.replace("fa-pause", "fa-play");
    updateDisplay();
    updateRingColor();
});

// save in localStorage

localStorage.setItem('pomodoroSetting', JSON.stringify({focus : 2 , break:0.5}));

const setting = JSON.parse(localStorage.getItem('pomodoroSetting') || {focus:2 , break:0.5})