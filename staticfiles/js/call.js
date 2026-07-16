const callAudio = new Audio('assets/ringtone.mp3');
callAudio.loop = true;

function triggerCallTimer() {
    const name = document.getElementById("callerName").value;
    const delay = parseInt(document.getElementById("delayTimer").value) * 1000;

    alert(`Fake call scheduled from ${name} in ${delay / 1000} seconds.`);

    setTimeout(function () {
        document.getElementById("displayCaller").innerText = name;
        document.getElementById("callOverlay").style.display = "flex";
        
        callAudio.play().catch(function(err) {
            console.log("Audio waiting for interactive gesture permissions:", err);
        });
    }, delay);
}

function connectCall() {
    callAudio.pause();
    callAudio.currentTime = 0;
    document.getElementById("displayCaller").innerText = "00:01 (Connected)";
}

function terminateCall() {
    callAudio.pause();
    callAudio.currentTime = 0;
    document.getElementById("callOverlay").style.display = "none";
}