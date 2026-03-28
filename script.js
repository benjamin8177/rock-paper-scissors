let userScore = 0;
let compScore = 0;

const userScoreSpan = document.getElementById("user-score");
const compScoreSpan = document.getElementById("comp-score");
const resultMessage = document.getElementById("action-message");

function getComputerChoice() {
    const choices = ['r', 'p', 's'];
    const randomNumber = Math.floor(Math.random() * 3);
    return choices[randomNumber];
}

function convertToWord(letter) {
    if (letter === 'r') return "Tosh";
    if (letter === 'p') return "Qog'oz";
    return "Qaychi";
}

function win(userChoice, computerChoice) {
    userScore++;
    userScoreSpan.innerHTML = userScore;
    resultMessage.innerHTML = `${convertToWord(userChoice)} (Siz) yengdi ${convertToWord(computerChoice)} (Kompyuter). Siz Yutdingiz! 🎉`;
    document.getElementById(userChoice).classList.add('green-glow');
    setTimeout(() => document.getElementById(userChoice).classList.remove('green-glow'), 500);
}

function lose(userChoice, computerChoice) {
    compScore++;
    compScoreSpan.innerHTML = compScore;
    resultMessage.innerHTML = `${convertToWord(userChoice)} (Siz) mag'lub bo'ldi ${convertToWord(computerChoice)} (Kompyuter). Siz Yutqazdingiz... 😥`;
    document.getElementById(userChoice).classList.add('red-glow');
    setTimeout(() => document.getElementById(userChoice).classList.remove('red-glow'), 500);
}

function draw(userChoice, computerChoice) {
    resultMessage.innerHTML = `${convertToWord(userChoice)} (Siz) teng bo'ldi ${convertToWord(computerChoice)} (Kompyuter). Durang! 🤝`;
    document.getElementById(userChoice).classList.add('gray-glow');
    setTimeout(() => document.getElementById(userChoice).classList.remove('gray-glow'), 500);
}

window.playGame = function(userChoice) {
    const computerChoice = getComputerChoice();
    switch (userChoice + computerChoice) {
        case "rs":
        case "pr":
        case "sp":
            win(userChoice, computerChoice);
            break;
        case "rp":
        case "ps":
        case "sr":
            lose(userChoice, computerChoice);
            break;
        case "rr":
        case "pp":
        case "ss":
            draw(userChoice, computerChoice);
            break;
    }
}
