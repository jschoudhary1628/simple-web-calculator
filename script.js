// Get the calculator display element
const display = document.getElementById('display');

// Variable to store the current expression
let currentExpression = '';

// Function to append a number or decimal point to the display
function appendNumber(num) {
    currentExpression += num;
    display.value = currentExpression;
}

// Function to append an operator (+, -, *, /)
function appendOperator(operator) {
    // Basic check to prevent starting with an operator or double operators
    if (currentExpression === '' && operator !== '-') {
        return; 
    }
    const lastChar = currentExpression.slice(-1);
    // Replace the last operator if a new one is clicked (except for negative sign)
    if ('+-*/'.includes(lastChar) && operator !== '-') {
        currentExpression = currentExpression.slice(0, -1) + operator;
    } else {
        currentExpression += operator;
    }
    display.value = currentExpression;
}

// Function to perform the calculation
function calculate() {
    try {
        // Use the built-in eval() function to evaluate the expression string
        // NOTE: While simple for this project, eval() can be a security risk in complex apps
        let result = eval(currentExpression); 
        
        // Fix potential floating point issues (e.g., 0.1 + 0.2 = 0.30000000000000004)
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(10));
        }

        display.value = result;
        currentExpression = String(result); // Set the result as the new starting point
    } catch (error) {
        display.value = 'Error';
        currentExpression = '';
    }
}

// Function to clear the display
function clearDisplay() {
    currentExpression = '';
    display.value = '';
}
