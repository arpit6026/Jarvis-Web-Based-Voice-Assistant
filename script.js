let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

// ---------------- SPEAK ----------------
function speak(text) {
    window.speechSynthesis.cancel(); // 🔴 VERY IMPORTANT
    let speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
}

// ---------------- GREETING ----------------
function wishMe() {
    let hour = new Date().getHours();
    if (hour < 12) speak("Good morning sir");
    else if (hour < 16) speak("Good afternoon sir");
    else speak("Good evening sir");
}

// ---------------- SPEECH RECOGNITION ----------------
let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.interimResults = false;

recognition.onresult = (event) => {
    let transcript = event.results[0][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
};

recognition.onend = () => {
    recognition.start(); // 🔁 Auto restart
};

recognition.onerror = (e) => {
    console.error(e);
};

// ---------------- BUTTON ----------------
btn.addEventListener("click", () => {
    wishMe();
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
});

// ---------------- COMMANDS ----------------
function takeCommand(message) {

    if (message.includes("hello") || message.includes("hey")) {
        speak("Hello sir, how can I help you?");
    }

    else if (message.includes("who are you")) {
        speak("I am Jarvis, your virtual assistant.");
    }

    else if (message.includes("open youtube")) {
        speak("Opening YouTube");
        window.open("https://youtube.com", "_blank");
    }

    else if (message.includes("open google")) {
        speak("Opening Google");
        window.open("https://google.com", "_blank");
    }

    else if (message.includes("open whatsapp")) {
        speak("Opening WhatsApp Web");
        window.open("https://web.whatsapp.com", "_blank");
    }

    else if (message.includes("time")) {
        let time = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
        speak(`The time is ${time}`);
    }

    else if (message.includes("stop")) {
        speak("Stopping voice assistant");
        recognition.stop();
        btn.style.display = "flex";
        voice.style.display = "none";
    }

    else {
        speak(`Searching for ${message}`);
        window.open(`https://www.google.com/search?q=${message}`, "_blank");
    }
}
