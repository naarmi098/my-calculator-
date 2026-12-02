
let display = document.getElementById("display");
let historyList = document.getElementById("history");

// Display numbers
function appendValue(value) {
    display.value += value;
}

// Clear calculator
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteNumber() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        let expression = display.value;

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        // Display result
        display.value = result;

        // Save history in browser
        saveHistory(expression, result);

    } catch (error) {
        display.value = "Error";
    }
}

// Save calculation history
function saveHistory(expression, result) {
    let history = JSON.parse(
        localStorage.getItem("history")
    ) || [];

    let record = {
        calculation: expression,
        result: result
    };

    history.push(record);

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    showHistory();
}

// Display history
function showHistory() {
    let history = JSON.parse(
        localStorage.getItem("history")
    ) || [];

    historyList.innerHTML = "";

    history.forEach(function(item) {
        let li = document.createElement("li");

        li.textContent =
            item.calculation + " = " + item.result;

        historyList.appendChild(li);
    });
}

// Load history when page opens
showHistory();


// MATRIX RAIN BACKGROUND

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 16;

const columns = Math.floor(canvas.width / fontSize);

const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {

    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff41";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const character = letters.charAt(
            Math.floor(Math.random() * letters.length)
        );

        ctx.fillText(
            character,
            i * fontSize,
            drops[i] * fontSize
        );

        if (drops[i] * fontSize > canvas.height &&
            Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// Adjust background when window size changes
window.addEventListener("resize", function () {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

