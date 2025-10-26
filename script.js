function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function playRound(playerSelection, computerSelection) {
    const p = playerSelection.toLowerCase();
    const c = computerSelection.toLowerCase();
  
    if (p === c) {
      return { outcome: "tie", message: `Tie — both chose ${p}.` };
    }
  
    const winConditions = {
      rock: "scissors",
      paper: "rock",
      scissors: "paper"
    };
  
    if (winConditions[p] === c) {
      return { outcome: "win", message: `You win! ${p} beats ${c}.` };
    } else {
      return { outcome: "lose", message: `You lose! ${c} beats ${p}.` };
    }
  }

    const playerScoreEl = document.getElementById("playerScore");
    const computerScoreEl = document.getElementById("computerScore");
    const roundCountEl = document.getElementById("roundCount");
    const roundResultEl = document.getElementById("roundResult");
    const choiceBtns = document.querySelectorAll(".choice");
    const resetBtn = document.getElementById("resetBtn");

    const MAX_ROUNDS = 5;
    let playerScore = 0;
    let computerScore = 0;
    let roundCount = 0;
    let gameOver = false;

    function updateScoreboard() {
        playerScoreEl.textContent = playerScore;
        computerScoreEl.textContent = computerScore;
        roundCountEl.textContent = roundCount;
      }


    function handleChoice(playerChoice) {
        if (gameOver) return;
    
        const computerChoice = getComputerChoice();
        const result = playRound(playerChoice, computerChoice);
    
        roundCount += 1;
        if (result.outcome === "win") playerScore += 1;
        else if (result.outcome === "lose") computerScore += 1;
    
        roundResultEl.textContent = `${result.message} (Round ${roundCount})`;
        updateScoreboard();
    
        if (roundCount >= MAX_ROUNDS) {
        gameOver = true;
        setTimeout(() => {
            if (playerScore > computerScore) {
            roundResultEl.textContent = `You won the game ${playerScore} to ${computerScore}!`;
            } else if (playerScore < computerScore) {
            roundResultEl.textContent = `You lost the game ${playerScore} to ${computerScore}.`;
            } else {
            roundResultEl.textContent = `It's a tie overall ${playerScore} to ${computerScore}.`;
            }
        }, 500);
        }
    }

        choiceBtns.forEach(btn => {
            btn.addEventListener("click", () => {
            handleChoice(btn.dataset.choice);
            });
        });

        resetBtn.addEventListener("click", () => {
            playerScore = 0;
            computerScore = 0;
            roundCount = 0;
            gameOver = false;
          
            roundResultEl.textContent = "Choose Rock, Paper, or Scissors to start!";
            updateScoreboard();
          });

          updateScoreboard();