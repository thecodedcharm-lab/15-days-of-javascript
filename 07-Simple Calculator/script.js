const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;

        if (value === "AC") {
            expression = "";
            display.textContent = "0";
            return;
        }

        if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.textContent = expression || "0";
            return;
        }

        if (value === "=") {
            calculate();
            return;
        }

        expression += value;
        display.textContent = expression;
    });
});

function calculate() {
    try {
        if (!expression) return;

        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        const result = Function('"use strict"; return (' + expression + ')')();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(Number(result.toFixed(10)));
        display.textContent = expression;

    } catch {
        display.textContent = "Error";
        expression = "";
    }
}
