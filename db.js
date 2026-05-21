// Инициализация базы данных
const firebaseConfig = {
    apiKey: "ТВОЙ_API_KEY",
    databaseURL: "https://твой-проект.firebaseio.com",
    projectId: "твой-проект",
    appId: "твой-app-id"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Функция для сохранения сообщения в облако
async function saveMessageToCloud(role, text) {
    const chatRef = database.ref('chats/session_1'); // Можно менять ID сессии
    await chatRef.push({
        role: role,
        content: text,
        timestamp: Date.now()
    });
}