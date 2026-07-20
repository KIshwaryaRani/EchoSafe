let callAudio = null;

function triggerCallTimer() {
    const name = document.getElementById("callerName").value || "Maa";
    const delay = parseInt(document.getElementById("delayTimer").value) * 1000;

    // 1. Get the Django static path or fallback to static route
    const ringtonePath = window.RINGTONE_PATH || '/static/assets/ringtone.mp3';

    // 2. Instantiate audio directly on user click gesture
    if (!callAudio) {
        callAudio = new Audio(ringtonePath);
        callAudio.loop = true;
    } else {
        callAudio.src = ringtonePath;
    }

    callAudio.volume = 1.0;

    // 3. Warm-up play & pause to unlock mobile browser audio autoplay
    callAudio.play().then(() => {
        callAudio.pause();
        callAudio.currentTime = 0;
    }).catch(err => {
        console.log("Audio permission warm-up:", err);
    });

    alert(`Fake call scheduled from ${name} in ${delay / 1000} seconds.`);

    // 4. Trigger call display & audio playback after delay
    setTimeout(function () {
        document.getElementById("displayCaller").innerText = name;
        document.getElementById("callOverlay").style.display = "flex";

        const playPromise = callAudio.play();
        if (playPromise !== undefined) {
            playPromise.catch(function(err) {
                console.error("Audio playback error:", err);
            });
        }
    }, delay);
}

function connectCall() {
    if (callAudio) {
        callAudio.pause();
        callAudio.currentTime = 0;
    }
    document.getElementById("displayCaller").innerText = "00:01 (Connected)";
}

function terminateCall() {
    if (callAudio) {
        callAudio.pause();
        callAudio.currentTime = 0;
    }
    document.getElementById("callOverlay").style.display = "none";
}