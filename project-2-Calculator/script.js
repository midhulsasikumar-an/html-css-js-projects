const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.textContent;

        if (value === 'C') {
            // Clear the input box
            display.value = '';
        } 
        else if (value === '=') {
            // Calculate the result
            try {
                display.value = eval(display.value);
            } catch {
                display.value = 'Error';
            }
        } 
        else {
            // Add button value to display
            display.value += value;
        }
    });
});
