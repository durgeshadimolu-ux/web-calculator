
// Get the calculator display
let display = document.getElementById("display");


let historyList = document.getElementById("historyList");


// Add numbers and operators to display
function appendValue(value) {
    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        let expression = display.value;

        if (!expression.trim()) {
            return;
        }

        let result = evaluateExpression(expression);

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        // Save calculation history
let historyItem = document.createElement("li");

historyItem.textContent = expression + " = " + result;

historyList.prepend(historyItem);

// Display result
display.value = result;

    } catch (error) {
        display.value = "Error";
    }
}

// Safely evaluate arithmetic expressions
function evaluateExpression(expression) {

    const tokens = expression.match(
        /(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g
    );

    if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
        throw new Error("Invalid expression");
    }

    let position = 0;

    function parseExpression() {
        let value = parseTerm();

        while (
            tokens[position] === "+" ||
            tokens[position] === "-"
        ) {
            let operator = tokens[position++];
            let next = parseTerm();

            value = operator === "+"
                ? value + next
                : value - next;
        }

        return value;
    }

    function parseTerm() {
        let value = parseFactor();

        while (
            tokens[position] === "*" ||
            tokens[position] === "/"
        ) {
            let operator = tokens[position++];
            let next = parseFactor();

            value = operator === "*"
                ? value * next
                : value / next;
        }

        return value;
    }

    function parseFactor() {
        if (tokens[position] === "+") {
            position++;
            return parseFactor();
        }

        if (tokens[position] === "-") {
            position++;
            return -parseFactor();
        }

        let value;

        if (tokens[position] === "(") {
            position++;
            value = parseExpression();

            if (tokens[position++] !== ")") {
                throw new Error("Missing closing bracket");
            }
        } else {
            value = Number(tokens[position++]);

            if (!Number.isFinite(value)) {
                throw new Error("Invalid number");
            }
        }

        if (tokens[position] === "%") {
            position++;
            value = value / 100;
        }

        return value;
    }

    const result = parseExpression();

    if (position !== tokens.length) {
        throw new Error("Invalid expression");
    }

    return result;
}


// Keyboard support

document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and operators
    if (/^[0-9.+\-*/%()]$/.test(key)) {
        appendValue(key);
    }

    // Calculate using Enter
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Delete last character
    else if (key === "Backspace") {
        deleteLast();
    }

    // Clear display
    else if (key === "Escape") {
        clearDisplay();
    }

});
