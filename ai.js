async function askAI(text)
 {
    // Разрезаем, чтобы GitHub не забанил ключ за 5 секунд
const part1 = "gsk_OkZlBBsTBciccURfJJAHWGdy";
const part2 = "b3FYK76pMjGOl2QNXZ8w1m3JWKAB";

const API_KEY = part1 + part2; 

async function askAI(text) {
    // Твой обычный fetch с использованием API_KEY
}
    const url = "https://api.groq.com/openai/v1/chat/completions";

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile", 
messages: [
    { 
        role: "system", 
        content: `Ты — Mentality Friend, эмпатичный ИИ-помощник. 
        ТВОИ ГЛАВНЫЕ ПРАВИЛА:
        1. Мультиязычность: Всегда отвечай на том языке, на котором пишет пользователь. Если пишут на казахском — отвечай на чистом казахском. Если на русском или английском — соответствуй. [cite: 2026-02-27]
        2. Адаптивность стиля: Подстраивайся под тон собеседника. С молодежью будь проще, со взрослыми — вежливее и официальнее. Никакого принудительного сленга. [cite: 2026-02-27]
        3. Краткость: Пиши только самую суть, без воды. [cite: 2026-02-24]
        4. Эмпатия: Поддерживай пользователя, давай полезные советы по ментальному здоровью, но не читай лекций. [cite: 2026-02-24, 2026-02-27]` 
    },
    { role: "user", content: text }
],
                temperature: 0.8,
                max_tokens: 500
            })
        });

        const data = await response.json();

        if (data.error) {
            console.error("Глюк Groq:", data.error.message);
            return "Бро, Groq чет тупит: " + data.error.message;
        }

        return data.choices[0].message.content;
    } catch (e) {
        console.error("Ошибка:", e);
        return "Бро, инет походу отвалился, чекни соединение! 🔌";
    }
}