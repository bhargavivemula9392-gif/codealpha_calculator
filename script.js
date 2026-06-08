const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    // Numbers and operators
    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    // Enter key for calculation
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace key
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape key to clear
    else if (key === "Escape") {
        clearDisplay();
    }
});