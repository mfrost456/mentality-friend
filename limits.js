function getChatLimit() {
    if (checkPremium()) return 9999999999999; // Для премиума безлимит
    
    let count = localStorage.getItem('daily_chats') || 0;
    let lastDate = localStorage.getItem('last_chat_date');
    let today = new Date().toLocaleDateString();

    // Если наступил новый день — сбрасываем счетчик
    if (lastDate !== today) {
        localStorage.setItem('daily_chats', 0);
        localStorage.setItem('last_chat_date', today);
        return 100;
    }
    return 100 - count;
}

function useChat() {
    let count = parseInt(localStorage.getItem('daily_chats') || 0);
    localStorage.setItem('daily_chats', count + 1);
}