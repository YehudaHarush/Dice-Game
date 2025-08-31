class DiceGame {
  constructor() {
    this.scores = { player1: 0, player2: 0 };
    this.currentRound = 0;
    this.maxRounds = 5;
    this.soundEnabled = true;
    this.history = [];
    this.diceSound = new Audio("./assests/dice-95077.mp3");

    this.initializeElements();
    this.setupEventListeners();
  }

  initializeElements() {
    this.rollButton = document.getElementById("rollDice");
    this.resetButton = document.getElementById("resetGame");
    this.soundButton = document.getElementById("toggleSound");
    this.gameTitle = document.getElementById("gameTitle");
    this.historyList = document.getElementById("historyList");
    this.player1Score = document.querySelector(".player1-score span");
    this.player2Score = document.querySelector(".player2-score span");
    this.roundDisplay = document.querySelector(".rounds span");
  }

  setupEventListeners() {
    this.rollButton.addEventListener("click", () => this.rollDice());
    this.resetButton.addEventListener("click", () => this.resetGame());
    this.soundButton.addEventListener("click", () => this.toggleSound());
  }

  async rollDice() {
    if (this.currentRound > this.maxRounds) {
      this.announceGameWinner();
      return;
    }

    this.rollButton.disabled = true;

    if (this.soundEnabled) {
      this.diceSound.play();
    }

    const dice1 = document.querySelector(".img1");
    const dice2 = document.querySelector(".img2");
    dice1.classList.add("rolling");
    dice2.classList.add("rolling");

    await new Promise((resolve) => setTimeout(resolve, 600));

    const randomNum1 = Math.floor(Math.random() * 6) + 1;
    const randomNum2 = Math.floor(Math.random() * 6) + 1;

    dice1.src = `images/dice${randomNum1}.png`;
    dice2.src = `images/dice${randomNum2}.png`;

    dice1.classList.remove("rolling");
    dice2.classList.remove("rolling");

    this.updateScores(randomNum1, randomNum2);
    this.updateHistory(randomNum1, randomNum2);

    if (randomNum1 > randomNum2) {
      this.scores.player1++;
      this.gameTitle.innerHTML = "🚩 Player 1 Wins Round!";
    } else if (randomNum2 > randomNum1) {
      this.scores.player2++;
      this.gameTitle.innerHTML = "Player 2 Wins Round! 🚩";
    } else {
      this.gameTitle.innerHTML = "Draw!";
    }

    this.updateScoreDisplay();
    this.currentRound++;
    this.roundDisplay.textContent = this.currentRound;

    if (this.currentRound > this.maxRounds) {
      this.announceGameWinner();
    } else {
      this.rollButton.disabled = false;
    }
  }

  updateScores(dice1, dice2) {
    this.player1Score.textContent = this.scores.player1;
    this.player2Score.textContent = this.scores.player2;
  }
  updateHistory(dice1, dice2) {
    const historyEntry = document.createElement("li");
    historyEntry.innerHTML = `Round ${this.currentRound}: <span style="color:red;">Player 1</span> rolled ${dice1}, <span style="color:red;">Player 2</span> rolled ${dice2}`;
    this.historyList.prepend(historyEntry);
  }

  announceGameWinner() {
    this.rollButton.disabled = true;
    if (this.scores.player1 > this.scores.player2) {
      this.gameTitle.innerHTML = "🏆 Player 1 Wins The Game! 🎉";
    } else if (this.scores.player2 > this.scores.player1) {
      this.gameTitle.innerHTML = "🎉 Player 2 Wins The Game! 🏆";
    } else {
      this.gameTitle.innerHTML = "🤝 Game Ended in a Draw! 🤝";
    }
  }

  resetGame() {
    this.scores = { player1: 0, player2: 0 };
    this.currentRound = 0;
    this.updateScoreDisplay();
    this.roundDisplay.textContent = this.currentRound;
    this.gameTitle.innerHTML = "Let's Play!";
    this.historyList.innerHTML = "";
    this.rollButton.disabled = false;
    document.querySelector(".img1").src = "images/dice6.png";
    document.querySelector(".img2").src = "images/dice6.png";
  }

  updateScoreDisplay() {
    this.player1Score.textContent = this.scores.player1;
    this.player2Score.textContent = this.scores.player2;
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    const icon = this.soundButton.querySelector("i");
    icon.className = this.soundEnabled
      ? "fas fa-volume-up"
      : "fas fa-volume-mute";
  }
}

// Initialize the game when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const game = new DiceGame();
});
