
const API_URL = "https://script.google.com/macros/s/AKfycbxBOTTEhU4QWHLJLmJh-nB0iuiyTjyGRIoMET6c6ez27f2tG72bTlHmRIXR7xuId2pVSQ/exec";

const joinForm = document.getElementById("join-form");
const joinMessage = document.getElementById("join-message");
const memberCount = document.getElementById("member-count");

// Connect the form to Google Sheets
if (joinForm) {
    joinForm.action = API_URL;

    joinForm.addEventListener("submit", function() {
        joinMessage.textContent = "Submitting your membership...";
    });
}

// Get the total number of members
function updateMemberCount() {
    const script = document.createElement("script");

    script.src =
        API_URL + "?callback=shevolutionCountCallback&t=" + Date.now();

    script.onerror = function() {
        memberCount.textContent = "Unavailable";
    };

    script.onload = function() {
        script.remove();
    };

    document.body.appendChild(script);
}

// Receive member count from Google Apps Script
window.shevolutionCountCallback = function(data) {
    if (data && typeof data.count === "number") {
        memberCount.textContent = data.count;
    } else {
        memberCount.textContent = "Unavailable";
    }
};

// Receive registration result
window.addEventListener("message", function(event) {
    const data = event.data;

    if (!data || data.type !== "shevolution-result") {
        return;
    }

    if (data.success) {
        joinMessage.textContent =
            "Thank you! You have successfully joined SHEvolution.";

        joinForm.reset();

        updateMemberCount();

    } else {
        joinMessage.textContent =
            data.message || "Unable to complete registration.";
    }
});

// Load count when the page opens
updateMemberCount();
