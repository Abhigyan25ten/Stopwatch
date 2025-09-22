window.onload=function(){
    var seconds=0;
    var milliseconds=0;
    var appendsmillisecond=document.getElementById("milliseconds");
    var appendsecond = document.getElementById("seconds");
    var buttonStart = document.getElementById("button-start");
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-reset");
    var Interval;
    buttonStart.onclick=function(){
        clearInterval(Interval);
        Interval=setInterval(startTimer,10);
    }
    buttonStop.onclick = function () {
        clearInterval(Interval);
    }
    buttonReset.onclick = function () {
        clearInterval(Interval)
        seconds ="00";
        milliseconds ="00";
        appendsmillisecond.innerHTML=milliseconds
        appendsecond.innerHTML=seconds
    }
    function startTimer(){
        milliseconds++;
        if(milliseconds<=9){
            appendsmillisecond.innerHTML="0"+milliseconds
        }
        if (milliseconds > 9) {
            appendsmillisecond.innerHTML =milliseconds;
        }
        if (milliseconds > 99) {
            seconds++;
            appendsecond.innerHTML="0"+seconds
            milliseconds=0;
            appendsmillisecond.innerHTML = "0" + 0;
        }
        if (milliseconds > 9) {
            appendsecond.innerHTML = seconds;
        }
    }   
}