// Global Emergency Trigger (Desktop + Mobile Keyboard Friendly)
// Redirects immediately if ANY digit (0-9) is typed anywhere or inside the input box
function checkAndRedirect(value) {
    if (/\d/.test(value)) {
        window.location.href = "sos.html";
    }
}

// 1. Mobile & Desktop Keyboard Key listener
document.addEventListener("keydown", function (e) {
    if (e.key >= '0' && e.key <= '9') {
        window.location.href = "sos.html";
    }
});

// 2. Input Field Real-time Listener (Crucial for Mobile Keyboards)
document.addEventListener("DOMContentLoaded", function () {
    const cityInput = document.getElementById("cityInput");
    if (cityInput) {
        cityInput.addEventListener("input", function (e) {
            checkAndRedirect(e.target.value);
        });
    }
});

// localStorage database architecture
const EchoDatabase = {
    // Audio Recordings
    saveRecord: function (audioBase64) {
        const records = this.getRecords();
        records.push({
            id: Date.now(),
            timestamp: new Date().toLocaleString(),
            data: audioBase64
        });
        localStorage.setItem("echosafe_evidence_db", JSON.stringify(records));
    },
    getRecords: function () {
        return JSON.parse(localStorage.getItem("echosafe_evidence_db") || "[]");
    },
    clearAllRecords: function () {
        localStorage.removeItem("echosafe_evidence_db");
    },

    // Screenshots
    saveImage: function(base64Str) {
        const images = this.getImages();
        if(images.length >= 4) {
            alert("Maximum limit of 4 screenshots reached!");
            return false;
        }
        images.push(base64Str);
        localStorage.setItem("echosafe_images_db", JSON.stringify(images));
        return true;
    },
    getImages: function() {
        return JSON.parse(localStorage.getItem("echosafe_images_db") || "[]");
    },
    clearAllImages: function() {
        localStorage.removeItem("echosafe_images_db");
    }
};

// Render recorded lists inside vault UI
function renderVaultList() {
    const container = document.getElementById("vaultContainer");
    if (!container) return;

    const items = EchoDatabase.getRecords();

    if (items.length === 0) {
        container.innerHTML = "<p style='color: #94a3b8; text-align:center;'>No emergency files captured yet.</p>";
        return;
    }

    container.innerHTML = "";
    items.forEach(function (item) {
        const wrapper = document.createElement("div");
        wrapper.style.cssText = "background-color: #0f172a; padding: 15px; border-radius: 8px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;";
        wrapper.innerHTML = `
            <div>
                <p style="font-size: 14px; font-weight: bold; color: #38bdf8;">Captured: ${item.timestamp}</p>
            </div>
            <audio controls src="${item.data}"></audio>
        `;
        container.appendChild(wrapper);
    });
}

// Render dynamic image grid previews
function renderSavedImages() {
    const grid = document.getElementById("imageGrid");
    if (!grid) return;

    const images = EchoDatabase.getImages();
    grid.innerHTML = "";

    for (let i = 0; i < 4; i++) {
        const box = document.createElement("div");
        box.className = "preview-box";
        
        if (images[i]) {
            box.innerHTML = `<img src="${images[i]}" alt="Screenshot Evidence">`;
        } else {
            box.innerHTML = `<span style="position: absolute; top:50%; left:50%; transform:translate(-50%, -50%); color:#475569; font-size:12px;">Empty</span>`;
        }
        grid.appendChild(box);
    }
}

// File upload parser
function handleImageUpload() {
    const fileInput = document.getElementById("imageInput");
    const files = Array.from(fileInput.files);
    
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const success = EchoDatabase.saveImage(e.target.result);
            if(success) renderSavedImages();
        };
        reader.readAsDataURL(file);
    });
    fileInput.value = "";
}

function clearVaultData() {
    EchoDatabase.clearAllRecords();
    EchoDatabase.clearAllImages();
    renderVaultList();
    renderSavedImages();
}