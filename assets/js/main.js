const wordList = ['perro', 'mundo', 'tierra', 'luna', 'coche', 'playa', 'monte', 'casa', 'libro', 'agua', 'fuego', 'cielo', 'nube', 'sol', 'mar', 'rio', 'lago', 'arbol', 'flor', 'campo'];

function switchTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

function updateLength() {
    const value = document.getElementById('lengthSlider').value;
    document.getElementById('lengthValue').textContent = value;
}

function updateWords() {
    const value = document.getElementById('wordsSlider').value;
    document.getElementById('wordsValue').textContent = value;
}

function generatePassword() {
    const length = parseInt(document.getElementById('lengthSlider').value);
    const uppercase = document.getElementById('uppercase').checked;
    const numbers = document.getElementById('numbers').checked;
    const symbols = document.getElementById('symbols').checked;
    const avoidAmbiguous = document.getElementById('avoidAmbiguous').checked;

    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (numbers) chars += '0123456789';
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (avoidAmbiguous) {
        chars = chars.replace(/[0O1lI]/g, '');
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById('passwordOutput').value = password;
    updateStrength(password);
}

function generatePassphrase() {
    const wordCount = parseInt(document.getElementById('wordsSlider').value);
    let passphrase = [];
    
    for (let i = 0; i < wordCount; i++) {
        passphrase.push(wordList[Math.floor(Math.random() * wordList.length)]);
    }

    document.getElementById('passphraseOutput').value = passphrase.join('-');
}

function copyPassword() {
    const input = document.getElementById('passwordOutput');
    input.select();
    document.execCommand('copy');
    alert('Contraseña copiada al portapapeles');
}

function copyPassphrase() {
    const input = document.getElementById('passphraseOutput');
    input.select();
    document.execCommand('copy');
    alert('Passphrase copiada al portapapeles');
}

function updateStrength(password) {
    let strength = 0;
    if (password.length >= 12) strength += 25;
    if (password.length >= 16) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/\d/.test(password)) strength += 12.5;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 12.5;

    const bar = document.getElementById('strengthBar');
    const label = document.getElementById('strengthLabel');

    bar.style.width = strength + '%';
    
    if (strength < 40) {
        bar.style.background = 'var(--color-red)';
        label.textContent = 'Débil';
        label.style.color = 'var(--color-red)';
    } else if (strength < 70) {
        bar.style.background = 'var(--color-yellow)';
        label.textContent = 'Media';
        label.style.color = 'var(--color-yellow)';
    } else {
        bar.style.background = 'var(--color-green)';
        label.textContent = 'Fuerte';
        label.style.color = 'var(--color-green)';
    }
}

function validatePassword() {
    const password = document.getElementById('validateInput').value;
    const result = document.getElementById('validationResult');

    if (password.length === 0) {
        result.style.display = 'none';
        return;
    }

    result.style.display = 'block';

    let strength = 0;
    let score = 0;
    const recommendations = [];

    document.getElementById('validateLength').textContent = password.length + ' caracteres';

    if (password.length >= 12) {
        score += 2;
        strength += 25;
    } else {
        recommendations.push('Incluye mayúsculas');
    }
    
    if (password.length >= 16) {
        score += 1;
        strength += 25;
    }

    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score += 2;
        strength += 25;
    } else if (!/[A-Z]/.test(password)) {
        recommendations.push('Incluye mayúsculas');
    }

    if (/\d/.test(password)) {
        score += 1;
        strength += 12.5;
    } else {
        recommendations.push('Incluye números');
    }

    if (/[^a-zA-Z0-9]/.test(password)) {
        strength += 12.5;
    }

    const bar = document.getElementById('validateStrengthBar');
    const label = document.getElementById('validateStrengthLabel');

    bar.style.width = strength + '%';
    
    if (strength < 40) {
        bar.style.background = 'var(--color-red)';
        label.textContent = 'Débil';
        label.style.color = 'var(--color-red)';
    } else if (strength < 70) {
        bar.style.background = 'var(--color-yellow)';
        label.textContent = 'Media';
        label.style.color = 'var(--color-yellow)';
    } else {
        bar.style.background = 'var(--color-green)';
        label.textContent = 'Fuerte';
        label.style.color = 'var(--color-green)';
    }

    document.getElementById('validateScore').textContent = score + '/7';

    const recList = document.getElementById('recommendationsList');
    recList.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recList.appendChild(li);
    });

    document.getElementById('recommendations').style.display = recommendations.length > 0 ? 'block' : 'none';
}

// Generar contraseña inicial
generatePassword();