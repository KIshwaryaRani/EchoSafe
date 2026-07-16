let mediaRecorder;
let audioSegments = [];

// Start capture
async function startAudioCapture() {
    const statusBox = document.getElementById("recorderStatus");
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(stream);
        audioSegments = [];

        mediaRecorder.ondataavailable = function (event) {
            audioSegments.push(event.data);
        };

        mediaRecorder.onstop = function () {
            const audioBlob = new Blob(audioSegments, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.readAsDataURL(audioBlob);
            reader.onloadend = function () {
                EchoDatabase.saveRecord(reader.result);
                statusBox.innerText = "Status: Recording Saved to Persistent Vault!";
            };
        };

        mediaRecorder.start();
        statusBox.innerText = "Status: 🔴 RECORDING AUDIO IN BACKGROUND...";
    } catch (err) {
        statusBox.innerText = "Error: Microphone Permission Denied!";
    }
}

// Stop capture
function stopAudioCapture() {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
    }
}

// Fetch user geolocation coordinates
let globalCoordinates = null;

function fetchGPSLocation() {
    const locBox = document.getElementById("locationStatus");
    if (navigator.geolocation) {
        locBox.innerText = "Fetching live coordinates...";
        navigator.geolocation.getCurrentPosition(
            function (pos) {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                globalCoordinates = { lat, lng };
                const mapLink = `https://www.google.com/maps?q=${lat},${lng}`;
                locBox.innerHTML = `Lat: ${lat.toFixed(4)} | Lng: ${lng.toFixed(4)}<br><br><a href="${mapLink}" target="_blank" style="color: #a78bfa; text-decoration: underline;">View Live Pin</a>`;
            },
            function () {
                locBox.innerText = "Error: Location access denied.";
            }
        );
    } else {
        locBox.innerText = "Geolocation is not supported by this browser.";
    }
}

// Directly launch native device caller without blockages
function handleEmergencyCall() {
    const dialNum = document.getElementById("dialTarget").value.trim() || "112";
    window.location.href = `tel:${dialNum}`;
}

// Pre-fill and instantly open native SMS messaging app with custom text + GPS link
function prepareSOS_SMS() {
    const trustedContact = document.getElementById("trustedContact").value.trim() || "9876543210";
    const userSituation = document.getElementById("situationInput").value.trim();
    
    let locationText = "";
    if (globalCoordinates) {
        locationText = ` My location: https://www.google.com/maps?q=${globalCoordinates.lat},${globalCoordinates.lng}`;
    }

    // Combine standard emergency phrasing with custom inputs
    let situationText = "I am in distress and require immediate assistance.";
    if (userSituation) {
        situationText = `ALERT: ${userSituation}.`;
    }

    const rawMessage = `${situationText}${locationText}`;
    
    window.location.href = `sms:${trustedContact}?body=${encodeURIComponent(rawMessage)}`;
}