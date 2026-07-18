// Speech Recognition Setup
let recognition = null;
let isRecording = false;
let transcript = '';

// DOM Elements
const recordButton = document.getElementById('recordButton');
const transcriptArea = document.getElementById('transcript');
const languageSelect = document.getElementById('language');
const statusText = document.getElementById('statusText');
const soundWave = document.getElementById('soundWave');
const downloadButton = document.getElementById('downloadButton');
const clearButton = document.getElementById('clearButton');
const messageArea = document.getElementById('messageArea');

// Initialize Speech Recognition
function initializeSpeechRecognition() {
    try {
        window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        // Configure recognition
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = languageSelect.value;

        // Recognition event handlers
        recognition.onstart = handleRecognitionStart;
        recognition.onresult = handleRecognitionResult;
        recognition.onerror = handleRecognitionError;
        recognition.onend = handleRecognitionEnd;

        return true;
    } catch (error) {
        showError("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
        return false;
    }
}

// Event Handlers
function handleRecognitionStart() {
    isRecording = true;
    updateUI();
    showSuccess("Recording started! Speak now...");
}

function handleRecognitionResult(event) {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
            finalTranscript += result[0].transcript;
        } else {
            interimTranscript += result[0].transcript;
        }
    }

    if (finalTranscript) {
        transcript += finalTranscript + ' ';
        transcriptArea.value = transcript;
    }
    
    if (interimTranscript) {
        transcriptArea.value = transcript + interimTranscript;
    }

    // Auto-scroll to bottom
    transcriptArea.scrollTop = transcriptArea.scrollHeight;
}

function handleRecognitionError(event) {
    if (event.error === 'no-speech') {
        showError("No speech was detected. Please try again.");
    } else if (event.error === 'audio-capture') {
        showError("No microphone was found. Please check your microphone settings.");
    } else if (event.error === 'not-allowed') {
        showError("Microphone access was denied. Please allow microphone access to use this app.");
    } else {
        showError("An error occurred: " + event.error);
    }
    stopRecording();
}

function handleRecognitionEnd() {
    if (isRecording) {
        recognition.start();
    }
}

// UI Update Functions
function updateUI() {
    recordButton.classList.toggle('recording', isRecording);
    soundWave.classList.toggle('active', isRecording);
    statusText.textContent = isRecording ? "Recording..." : "Click to start recording";
    recordButton.textContent = isRecording ? "⏹" : "⏺";
}

function showMessage(message, className) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    messageDiv.textContent = message;
    
    // Clear existing messages
    messageArea.innerHTML = '';
    messageArea.appendChild(messageDiv);
    
    setTimeout(() => messageDiv.remove(), 5000);
}

function showError(message) {
    showMessage(message, 'error');
}

function showSuccess(message) {
    showMessage(message, 'success');
}

// Recording Control Functions
async function toggleRecording() {
    if (!recognition && !initializeSpeechRecognition()) {
        return;
    }

    if (isRecording) {
        stopRecording();
    } else {
        try {
            // Request microphone permission
            await navigator.mediaDevices.getUserMedia({ audio: true });
            startRecording();
        } catch (error) {
            showError("Could not access microphone. Please grant permission and try again.");
        }
    }
}

function startRecording() {
    try {
        recognition.start();
    } catch (error) {
        showError("Failed to start recording. Please try again.");
    }
}

function stopRecording() {
    isRecording = false;
    recognition.stop();
    updateUI();
    showSuccess("Recording stopped");
}

// Text Management Functions
function downloadTranscript() {
    if (!transcript.trim()) {
        showError("No text to download. Please record something first.");
        return;
    }

    try {
        const selectedLanguage = languageSelect.options[languageSelect.selectedIndex].text;
        const blob = new Blob([transcript], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `speech-to-text_${selectedLanguage}_${new Date().toISOString().slice(0,10)}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        showSuccess("Text downloaded successfully!");
    } catch (error) {
        showError("Failed to download the text. Please try again.");
    }
}

function clearTranscript() {
    transcript = '';
    transcriptArea.value = '';
    showSuccess("Text cleared successfully!");
}

// Event Listeners
recordButton.addEventListener('click', toggleRecording);
downloadButton.addEventListener('click', downloadTranscript);
clearButton.addEventListener('click', clearTranscript);

languageSelect.addEventListener('change', () => {
    if (recognition) {
        const wasRecording = isRecording;
        if (wasRecording) {
            stopRecording();
        }
        recognition.lang = languageSelect.value;
        if (wasRecording) {
            startRecording();
        }
        showSuccess(`Language changed to ${languageSelect.options[languageSelect.selectedIndex].text}`);
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeSpeechRecognition();
    showSuccess("Ready! Select a language and click the microphone to start recording.");
});