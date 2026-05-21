function playZen(type) {
    if (!checkPremium()) {
        alert("Бро, это только для элиты! Купи PREMIUM 👑");
        return;
    }

    // Если премиум есть — погнали!
    console.log("Запускаем релакс: " + type);
    
    // Пример с реальным звуком дождя (чтобы не было ошибок загрузки)
    let audio = new Audio('https://www.soundjay.com/nature/rain-01.mp3');
    audio.play().catch(e => console.log("Браузер блокирует звук без клика"));
    
    alert("Zen-режим " + type + " активирован! 🌧");
}

function toggleSDVG() {
    if (!checkPremium()) {
        alert("СДВГ-режим заблокирован 🔒 Нужен PREMIUM");
        return;
    }

    document.body.classList.toggle('sdvg-active');
    alert("СДВГ-режим (быстрые ответы) включен! ⚡️");
}