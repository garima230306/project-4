
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {
        navbar.style.boxShadow = "0 5px 25px rgba(15,23,42,0.08)";
    } else {
        navbar.style.boxShadow = "none";
    }

});


,

const startButtons = document.querySelectorAll(".primary-btn, .white-btn");

startButtons.forEach(button => {

    button.addEventListener("click", () => {
,
        if (
            button.textContent.includes("Get Started") ||
            button.textContent.includes("Start")
        ) {
            alert("Welcome to ANVAYA! 🚀");
        }

    });

});

const chatInput = document.querySelector(".chat-input span");
const chatButton = document.querySelector(".chat-input button");

chatButton.addEventListener("click", () => {

    chatInput.textContent = "Question submitted ✓";

    setTimeout(() => {
        chatInput.textContent = "Ask anything...";
    }, 2000);

});


,,,,
const explanationButtons =
    document.querySelectorAll(".explanation-options button");

explanationButtons.forEach(button => {

    button.addEventListener("click", () => {

        explanationButtons.forEach(btn => {
            btn.style.background = "#eef2ff";
        });

        button.style.background = "#c7d2fe";

    });

});



const continueButton =
    document.querySelector(".continue-btn");

continueButton.addEventListener("click", () => {

    alert("Opening your Data Structures learning path...");

});


,,

const resourceLinks =
    document.querySelectorAll(".resource-card a");

resourceLinks.forEach(link => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        alert("Resource section will open here.");

    });

});
,,,,,,,,,,,,,,,,,,
