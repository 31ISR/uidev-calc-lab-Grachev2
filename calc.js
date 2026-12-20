// поиск эл стр

const allButtons = document.querySelectorAll('.button');

const display = document.getElementById('display');


// хран набор
let expression = '';
const symbolMap = { '−': '-', '×': '*', '÷': '/' };
const operators = ['+', '-', '*', '/'];
function displayDraw() {
    display.textContent = expression || '0';
}

//ac чистит
function handleClear() {
    expression = '';
    displayDraw();
}
function handlePlusMinus() {
    if (!expression) return; 
    expression = expression.startsWith('-') ? expression.slice(1) : '-' + expression;
    displayDraw();
}

//вычисл рез
function handleEquals() {
    if (!expression) return; и//выход

    try {

        if (expression.includes('%')) {
            const [a, b] = expression.split('%');
            expression = String((Number(a) / 100) * Number(b));
        } else {
            const result = eval(expression);
            expression = isFinite(result) ? String(Math.round(result * 1e10) / 1e10) : 'Ошибка';
        }
    } catch {
        expression = 'Ошибка';
    }
    displayDraw();
}
function handleButton(event) {
    const button = event.target.closest('.button');
    if (!button) return;

    const value = button.textContent.trim();

    if (value === 'AC') {
        handleClear();
    } else if (value === '=') {
        handleEquals();
    } else if (value === '+/-') {
        handlePlusMinus();
    } else {
        const char = symbolMap[value] ?? value; 
        const lastChar = expression[expression.length - 1];

        if (operators.includes(char) && operators.includes(lastChar)) {
            expression = expression.slice(0, -1) + char;
        } else {
            expression += char;
        }
        displayDraw();
    }
}
//подкл обработчик6
allButtons.forEach(button => {
    button.addEventListener('click', handleButton);
});