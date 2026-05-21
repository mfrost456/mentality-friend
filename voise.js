// --- НАСТРОЙКИ ELEVENLABS ---
const ELEVEN_LABS_KEY = "sk_2eff0a54576b721826adf0fad8345ade1354b46ce1cea869"; 
const VOICE_ID = "EXAVITQu4vr4xnNLs9ra"; 

// --- НАСТРОЙКИ РАСПОЗНАВАНИЯ ГОЛОСА ---
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = 'ru-RU'; [cite: 2026-03-30]
recognition.interimResults = false;
recognition.maxAlternatives = 1;

// --- ФУНКЦИЯ 1: СЛУШАЕМ ТЕБЯ ---
function startVoiceInput() {
    const micIcon = document.querySelector('.fa-microphone');
    try {
        recognition.start();
        micIcon.style.color = '#ff4d4d'; // Иконка краснеет [cite: 2026-03-30]
        micIcon.parentElement.style.boxShadow = '0 0 15px rgba(255, 77, 77, 0.5)';
    } catch (e) {
        console.log("Уже слушаю...");
    }
}

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById('userInput').value = transcript;
    resetMicUI();
    send(); // Сразу отправляем в чат! [cite: 2026-03-30]
};

recognition.onspeechend = () => { recognition.stop(); resetMicUI(); };
recognition.onerror = () => { resetMicUI(); };

function resetMicUI() {
    const micIcon = document.querySelector('.fa-microphone');
    if(micIcon) {
        micIcon.style.color = '';
        micIcon.parentElement.style.boxShadow = '';
    }
}

// --- ФУНКЦИЯ 2: ИИ ГОВОРИТ (ПРЕМИУМ ГОЛОС) ---
async function speakText(text) {
    // Останавливаем системный голос, если он вдруг вякнул
    window.speechSynthesis.cancel(); [cite: 2026-03-30]

    try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
            method: 'POST',
            headers: {
                'accept': 'audio/mpeg',
                'content-type': 'application/json',
                'xi-api-key':  "sk_2eff0a54576b721826adf0fad8345ade1354b46ce1cea869"
            },
            body: JSON.stringify({
                text: text.replace(/[*_#]/g, ''), 
                model_id: "eleven_multilingual_v2",
                voice_settings: { stability: 0.5, similarity_boost: 0.8 }
            })
        });

        if (!response.ok) throw new Error("API Limit");

        const blob = await response.blob();
        const audio = new Audio(URL.createObjectURL(blob));
        audio.play();

    } catch (err) {
        console.error("ElevenLabs error, fallback to system:", err);
        // Запасной вариант (старый голос), если токены кончились [cite: 2026-03-30]
        const utterance = new SpeechSynthesisUtterance(text.replace(/[*_#]/g, ''));
        utterance.lang = 'ru-RU';
        window.speechSynthesis.speak(utterance);
    }
}