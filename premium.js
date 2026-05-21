function checkPremium() {
    const expiry = localStorage.getItem('premium_expiry');
    if (!expiry) return false;
    return new Date().getTime() < parseInt(expiry);
}

function activatePremium() {
    const threeDays = 3 * 24 * 60 * 60 * 1000; // 3 дня
    const expiryDate = new Date().getTime() + threeDays;
    localStorage.setItem('premium_expiry', expiryDate);
    alert("Бро, PREMIUM активирован на 3 дня! ✨");
    location.reload(); 
}

// Теперь эта функция видна для HTML!
function buyPremium() {
    // Используем ключ 'points', как в твоем updatePointsDisplay
    let points = parseInt(localStorage.getItem('points')) || 0;

    if (points >= 70) {
        points -= 70;
        localStorage.setItem('points', points);
        activatePremium();
    } else {
        alert("Бро, мало баллов! Заходи в календарь каждый день. 🦾🌙");
    }
    updatePointsDisplay();
}

function updatePointsDisplay() {
    let points = localStorage.getItem('points') || 0;
    const display = document.getElementById('user-points');
    if (display) display.innerText = points;
}