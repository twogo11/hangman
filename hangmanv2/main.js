const words = ["LION", "BEAR", "WOLF", "DEER", "GOAT", "SEAL", "FROG", "CRAB", "TUNA", "MOLE", "PUMA", "DOVE" , "SEAL" , "COLT" , "FROG"];
const selectedWord = words[Math.floor(Math.random() * words.length)];
let correctLetters = [];
let wrongGuesses = 0;
const maxWrong = 6;

const wordDisplay = document.querySelector(".word_display");
const incorrectText = document.querySelector(".incorrect_guesses");
const keyboardButtons = document.querySelectorAll(".keyboard button");
const hangmanImage = document.querySelector(".hangman-box img");


for (let i = 0; i < selectedWord.length; i++) {
  const li = document.createElement("li");
  li.classList.add("letter");
  wordDisplay.appendChild(li);
}

function updateWordDisplay() {
  const letters = document.querySelectorAll(".word_display .letter");
  for (let i = 0; i < selectedWord.length; i++) {
    if (correctLetters.includes(selectedWord[i])) {
      letters[i].textContent = selectedWord[i];
    } else {
      letters[i].textContent = "";
    }
  }
}

function checkWin() {
  const letters = document.querySelectorAll(".word_display .letter");
  let isComplete = true;
  letters.forEach(letter => {
    if (letter.textContent === "") isComplete = false;
  });
  return isComplete;
}

function endGame(win) {
  setTimeout(() => {
    if (win) {
      alert(" yes you won: " + selectedWord);
    } else {
      alert("Game over: " + selectedWord);
    }
    location.reload();
  }, 500);
}

keyboardButtons.forEach(button => {
  button.addEventListener("click", () => {
    const letter = button.textContent;
    button.disabled = true;

    if (selectedWord.includes(letter)) {
      correctLetters.push(letter);
      updateWordDisplay();

      if (checkWin()) {
        endGame(true);
      }
    } else {
      wrongGuesses++;
      hangmanImage.src = `hangman-${wrongGuesses}.svg`;
      incorrectText.textContent = `Incorrect guesses: ${wrongGuesses}/${maxWrong}`;

      if (wrongGuesses >= maxWrong) {
        endGame(false);
      }
    }
  });
});
