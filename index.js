const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const ageValue = Number(ageInput.value);

    if (nameValue !== "" && ageValue >= 12 && ageValue <= 80) {
        message.textContent = "Successful registration";
        message.style.color = "green";
    } else {
        message.textContent = "Failed registration";
        message.style.color = "red";
    }
});
