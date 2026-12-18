
console.log("Portfolio website loaded!");

// Dark and light mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "Dark Mode";
    } else {
        themeBtn.textContent = "Light Mode";
    }
});

// Project details

const detailButtons = document.querySelectorAll(".detailsBtn");

detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const projectName = button.parentElement.querySelector("h3").textContent;

        alert("You selected: " + projectName);
    });
});
