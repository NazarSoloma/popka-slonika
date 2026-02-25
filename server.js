function register() {
    const user = document.getElementById('userInp').value.trim();
    const pass = document.getElementById('passInp').value;
    const status = document.getElementById('status'); // Твоя красная надпись

    // 1. Проверка ника (минимум 4 символа)
    if (user.length < 4) {
        status.textContent = "Ник должен быть от 4 символов!";
        status.style.color = "#ff4d4d";
        return;
    }

    // 2. УПРОЩЕННАЯ ПРОВЕРКА ПАРОЛЯ
    const hasNumber = /\d/; // Регулярное выражение только для цифры

    if (pass.length < 8) {
        status.textContent = "Пароль должен быть не меньше 8 символов!";
        status.style.color = "#ff4d4d";
        return;
    }

    if (!hasNumber.test(pass)) {
        status.textContent = "В пароле должна быть хотя бы одна цифра!";
        status.style.color = "#ff4d4d";
        return;
    }

    // Если дошли сюда — всё отлично, отправляем данные
    status.textContent = "Проверка пройдена...";
    status.style.color = "#aaa";
    socket.emit('register user', { username: user, password: pass });
}