var question = [
    { question: "Your Name ?", choices: ["x", "y", "z"], answer: "x" },
    { question: "Your Name ?", choices: ["x", "y", "z"], answer: "y" },
    { question: "Your Name ?", choices: ["x", "y", "z"], answer: "z" },
    { question: "Your Name ?", choices: ["a", "y", "z"], answer: "a" },
    { question: "Your Name ?", choices: ["x", "b", "z"], answer: "b" }
];

var timeleft = 60;
var countdownElement = document.getElementById("count-down");

function startCountdown() {
    var timer = setInterval(function() {
        if (timeleft <= 0) { // Fixed: 'tmeleft' ah 'timeleft' nu maathiyachu
            clearInterval(timer);
            countdownElement.innerText = "Time's up!"; // Time mudunjadhum text maathalaam
        } else {
            // Fixed: Space add panniruken (e.g., "Time left: 60 seconds")
            countdownElement.innerText = "Time left: " + timeleft + " seconds";
            timeleft--;
        }
    }, 1000);
}

startCountdown();

