// Store the 16 valid hex characters (0-9 and A-F) in an array
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

// Helper function to generate random numbers (provided in guidelines)
function getRandomNumber(max) {
    return Math.floor(Math.random() * max);
}

// Select elements
const btn = document.getElementById("color-btn");
const colorText = document.getElementById("hex-code");
const section = document.getElementById("main-section");

// Use .addEventListener() to attach a 'click' event listener
// Using an arrow function as the argument
btn.addEventListener("click", () => {
    let hexColor = "#";

    // Use a 'for' loop to build the six-character hex string
    for (let i = 0; i < 6; i++) {
        // Generate a random array index value
        const randomIndex = getRandomNumber(hex.length);
        hexColor += hex[randomIndex];
    }

    // Use the generated hex string to change background of <section>
    section.style.backgroundColor = hexColor;

    // Display the current hex code on screen
    colorText.textContent = hexColor;
});