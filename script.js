const lower = 1;
const upper = 100;
let numberToGuess;
let attempts;

function startGame() {
    numberToGuess = Math.floor(Math.random() * (upper - lower + 1)) + lower;
    attempts = 0;

    document.getElementById("lower-bound").textContent = lower;
    document.getElementById("upper-bound").textContent = upper;
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = attempts;
    document.getElementById("userGuess").value = "";

    const playAgainBtn = document.getElementById("play-again");
    if (playAgainBtn) {
        playAgainBtn.style.display = "none";
    }
}

function checkGuess() {
    const userGuess = parseInt(document.getElementById("userGuess").value);
    attempts++;
    document.getElementById("attempts").textContent = attempts;

    if (isNaN(userGuess) || userGuess < lower || userGuess > upper) {
        document.getElementById("message").textContent = "Please enter a valid number between 1 and 100!";
    } else if (userGuess < numberToGuess) {
        document.getElementById("message").textContent = "Too low! Try again.";
    } else if (userGuess > numberToGuess) {
        document.getElementById("message").textContent = "Too high! Try again.";
    } else {
        document.getElementById("message").textContent = Congratulations! You guessed it in ${attempts} attempts.;

        const playAgainBtn = document.getElementById("play-again");
        if (playAgainBtn) {
            playAgainBtn.style.display = "inline-block";
        }
    }

    document.getElementById("userGuess").value = "";
}

startGame();


