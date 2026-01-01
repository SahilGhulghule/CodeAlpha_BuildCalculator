
const display = document.getElementById('display');


function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {

        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}


document.addEventListener('keydown', (event) => {
    const key = event.key;

 
    if (/[0-9]/.test(key) || key === '.') {
        appendToDisplay(key);
    }

  
    if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    }

    
    if (key === 'Enter' || key === '=') {
        event.preventDefault(); 
        calculate();
    }


    if (key === 'Escape') {
        clearDisplay();
    }


    if (key === 'Backspace') {
        deleteLast();
    }
});