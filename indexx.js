// List of available currencies
const currencies = ["INR", "USD", "EUR", "JPY", "BZD"];

/* Load currency options into dropdowns */
function loadSelectOptions() {
    document.querySelectorAll("select").forEach(select => {
        select.innerHTML = currencies
            .map(val => `<option value="${val}">${val}</option>`)
            .join('');
    });
}

loadSelectOptions();

/* Convert using API */
async function convertCurrency(amount, from, to) {
    try {
        let res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        let data = await res.json();
        return (amount * data.rates[to]).toFixed(2);
    } catch {
        alert("API error. Try again.");
        return "";
    }
}

// Button rotation animation
let rotationAngle = 0;

/* Conversion Handler */
async function convert(event) {
    event.preventDefault();

    let amount = document.getElementById("input").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let output = document.getElementById("output");
    let icon = document.querySelector(".uturn-icon");

    if (!amount || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    output.value = await convertCurrency(amount, from, to);

    // Rotate button
    rotationAngle += 180;
    icon.style.transition = "transform 0.5s ease-in-out";
    icon.style.transform = `rotate(${rotationAngle}deg)`;
}

document.getElementById("currency").addEventListener("submit", convert);
