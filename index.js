const input = document.getElementById('inputbox');
const buttons = Array.from(document.querySelectorAll('button'));

let expression = '';

buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerText;

        if (value === '=') {
            try {
                expression = eval(expression).toString();
            } catch (err) {
                expression = 'Error';
            }
            input.value = expression;
            return;
        }

        if (value === 'C' || value === 'AC') {
            expression = '';
            input.value = expression;
            return;
        }

        expression += value;
        input.value = expression;
    });
});