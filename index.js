



const display = document.getElementById("display")
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;


function startbtn(){
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        }
        console.log(startTime)
}

function stopbtn(){
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now()-startTime;
        isRunning = false;
    }
}

function resetbtn(){
    clearInterval(timer);
    startTime= 0;
    elapsedTime = 0;
    isRunning = false;
    display.textContent = "00:00:00";
}



function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime/(1000*60*60));
    let minutes = Math.floor(elapsedTime/(1000*60*60));
    let seconds = Math.floor(elapsedTime/(1000*60*60));
    let milliseconds = Math.floor(elapsedTime/(1000*60*60));
    display.textContent = `${hours}:${minutes}:${seconds}:${milliseconds}`
}