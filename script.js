
// global values:
let totalFocus = 25 * 60 ;
let totalBreak = 5* 60 ;
let totalRest =  30* 60 ;
let time = totalFocus ;
let mode = "focus" ; 
let timerId = null ;
let isRunning = false;
let focusCount = 0 ;

// select items:
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const startIcon = startBtn.querySelector("i");
const resetBtn = document.getElementById("reset-btn");
const resetIcon = resetBtn.querySelector("i")
const focusBtn = document.getElementById("focus-btn");
const breakBtn = document.getElementById("break-btn");
const timerCard = document.getElementById("timer-card");
const restBtn = document.getElementById("rest-btn");
const focusInc = document.getElementById("focus-inc");
const focusDec = document.getElementById("focus-dec");
const focusValue = document.getElementById("focus-value");
const breakInc = document.getElementById("break-inc");
const breakDec = document.getElementById("break-dec");
const breakValue = document.getElementById("break-value");
const restInc = document.getElementById("rest-inc");
const restDec = document.getElementById("rest-dec");
const restValue = document.getElementById("rest-value");
const customizeSection = document.getElementById("customize-section");
const setting = document.getElementById("setting");
const closeBtn = document.getElementById("close-btn")
const info = document.getElementById("info");
const okBtn = document.getElementById('okBtn');
const backdrop = document.getElementById('modalBackdrop');
const infoSection = document.getElementById('infoSection');

const focusAlarm = new Audio("./assets/sound/focus-alarm.mp3");
const breakAlarm = new Audio("./assets/sound/break-alarm.mp3");


// a function to format and display value
function updateDisplay(){
    const minute = Math.floor(time / 60).toString().padStart(2,"0");
    const second = Math.floor(time % 60).toString().padStart(2,"0");
    timerEl.textContent = `${minute} : ${second}` ;
}
updateDisplay();

// set focus
focusInc.addEventListener("click", () => {
  mode = "focus";
  updateRingColor();
    focusBtn.classList.add("active");
    breakBtn.classList.remove("active");
    restBtn.classList.remove("active");
    totalFocus += 60;
    time = totalFocus;
    focusValue.value = Math.floor(totalFocus / 60);
    updateDisplay();
});

focusDec.addEventListener("click", () => {
  if(totalFocus >1){
    mode = "focus";
  updateRingColor();
    focusBtn.classList.add("active");
    breakBtn.classList.remove("active");
    restBtn.classList.remove("active");
     totalFocus -= 60; 
    time = totalFocus;
    focusValue.value = Math.floor(totalFocus / 60);
    updateDisplay();
  }
   
});


// set break
breakInc.addEventListener("click", () => {
  mode = "break";
  updateRingColor();
    breakBtn.classList.add("active");
    focusBtn.classList.remove("active");
    restBtn.classList.remove("active");
    totalBreak += 60;
    time = totalBreak;
    breakValue.value = Math.floor(totalBreak / 60);
    updateDisplay();
}); 

breakDec.addEventListener("click", () => {
  if(totalBreak >1){
  mode = "break";
  updateRingColor();
    breakBtn.classList.add("active");
    focusBtn.classList.remove("active");
    restBtn.classList.remove("active");
    totalBreak -= 60;
    time = totalBreak;
    breakValue.value = Math.floor(totalBreak / 60);
    updateDisplay();
  }
}); 

// set rest
restInc.addEventListener("click", () => {
  mode = "rest";
  updateRingColor();
    restBtn.classList.add("active");
    focusBtn.classList.remove("active");
    breakBtn.classList.remove("active");
    totalRest += 60;
    time = totalRest;
    restValue.value = Math.floor(totalRest / 60);
    updateDisplay()
});

restDec.addEventListener("click", () => {
  if(totalRest > 1){
  mode = "rest";
  updateRingColor();
    restBtn.classList.add("active");
    focusBtn.classList.remove("active");
    breakBtn.classList.remove("active");
    totalRest -= 60;
    time = totalRest;
    restValue.value = Math.floor(totalRest / 60);
    updateDisplay();
    }
});


// trigger inputs and toggle between the buttons
const inputs = document.querySelectorAll("input");
inputs.forEach((input)=>{
  input.addEventListener("focus", (e)=>{
    if(e.target.id === "focus-value"){
        mode= "focus";
        focusBtn.classList.add("active");
        breakBtn.classList.remove("active");
        restBtn.classList.remove("active");
          updateRingColor();
              updateDisplay();
    }else if(e.target.id === "break-value"){
      mode = "break" ;
        focusBtn.classList.remove("active");
        breakBtn.classList.add("active");
        restBtn.classList.remove("active");
          updateRingColor();
          updateDisplay();
    }else {
      mode="rest" ;
      updateRingColor();
        focusBtn.classList.remove("active");
        breakBtn.classList.remove("active");
        restBtn.classList.add("active");
          updateDisplay();
              updateDisplay();
    }
  })

  // type a custom value in the input :
  input.addEventListener("input", (e)=>{
    const value = parseInt(e.target.value) ;
    if(value<=0 || isNaN(value)) return ;
    if (mode === "focus"){
      totalFocus = value *60 ;
      time = totalFocus ;
      updateDisplay();
    }else if ( mode === "break"){
      totalBreak = value *60;
      time = totalBreak ;
      updateDisplay()
    }else {
       totalRest = value *60;
       time = totalRest ;
       updateDisplay()
    }
  })
})

// play notification and show a short message when the mode changed:
function showMessage(msg) {
  const message = document.getElementById("simple-msg");
  const msgText = document.getElementById("msg-text");
  message.classList.remove("hidden"); // نمایش پیام
  msgText.textContent = msg;
}

document.getElementById("msg-close").addEventListener("click", () => {
  document.getElementById("simple-msg").classList.add("hidden");
});


// set the active buttons acording to the modes  :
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
    time = totalRest ;
    startIcon.classList.replace("fa-pause", "fa-play");
    updateDisplay();
    updateRingColor();
});


// show/hidden customize section
setting.addEventListener("click",()=>{
  customizeSection.classList.remove("hidden");
})

closeBtn.addEventListener("click",()=>{
  customizeSection.classList.add("hidden")
})


// open/close backdrop


  
  info.addEventListener('click', ()=>{
      backdrop.classList.remove('hidden');
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.add('hidden'); ;
  });

  okBtn.addEventListener('click', ()=>{
     backdrop.classList.add('hidden');
  });

  


// save in localStorage

// localStorage.setItem('pomodoroSetting', JSON.stringify({focus : 2 , break:0.5}));

// const setting = JSON.parse(localStorage.getItem('pomodoroSetting') || {focus:2 , break:0.5})