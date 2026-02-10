// const rock = document.querySelector(".rock");
// const paper = document.querySelector(".paper");
// const secissor = document.querySelector(".secissor")
// const lableRock = document.querySelector(".rock_label")
// const lablePaper = document.querySelector(".paper_label")
// const lableSecissor = document.querySelector(".Secissor_label")
// const mainDiv = document.querySelector(".main_div")
// const entryPlayer = document.querySelector('.entry_player')
// const submitBtn = document.querySelector(".submit_button")
// const crossBtn = document.querySelector(".cross-btn");
// const setTimer = document.querySelector(".setTimer")
// const option = document.querySelectorAll('.btn_elements')
// let currentAccount, timer;
// setTimer.classList.add("hidden")
// mainDiv.classList.add('hidden')
//lableRock.classList.add("hidden")
//lablePaper.classList.add("hidden")
//lableSecissor.classList.add("hidden")
// rock.addEventListener("click", function () {
//     lableRock.classList.remove('hidden')
//     playGame();
//     //console.log('clicked')
// })
// paper.addEventListener("click", function () {
//     //console.log("paper clicked");
//     lablePaper.classList.remove("hidden")
//     playGame();
// })
// secissor.addEventListener("click", function () {
//     //console.log('secissor clicked');
//     lableSecissor.classList.remove("hidden")
//     game();
// })
//
// const playerChoiceDisplay = document.querySelector('#playerChoice');
// const computerChoiceDisplay = document.querySelector("#computerChoice");
// const gameResultDisplay = document.querySelector("#gameResult")
// const choices = document.querySelectorAll(".choices button");
// let moves = 0;
// let playerScore = 0;
// let computerScore = 0;
// const movesLeft = document.querySelector(".moves")
// choices.forEach(button => button.addEventListener("click", (e) => {
//     const playerSelection = e.target.id;
//     const computerSelection = getComputerChoice();
//     const movesLeft = document.querySelector('.movesleft')
//     moves++;
//     movesLeft.innerText = `moves left:${10 - moves}`;
//     playerChoiceDisplay.textContent = `you chose:${playerSelection}`
//     console.log(playerSelection);
//     computerChoiceDisplay.textContent = `Computer chose:${computerSelection}`
//     console.log(computerSelection);
//     gameResultDisplay.textContent = playRound(playerSelection, computerSelection)
//     console.log(playRound(playerSelection, computerSelection));
//     //function to decide winner
//     const winner = (player, computer) => {
//         const result = document.querySelector(".result");
//         const playerScoreBoard = document.querySelector(".p-count");
//         const computerScoreBoard = document.querySelector(".c-count");
//         playerSelection = playerSelection.toLowerCase();
//         computerSelection = computerSelection.toLowerCase();
//         if (playerSelection === computerSelection) {
//             result.textContent = "tie"
//         }
//         else if (player)
// }
// }))
// function getComputerChoice() {
//     const options = ['rock', 'paper', 'secissors'];
//     const randomIndex = Math.floor(Math.random() * options.length);
//     return options[randomIndex];
// }
// function playRound(playerSelection, computerSelection) {
//     if (playerSelection === computerSelection) {
//         return "It's a tie";
//     }
//     else if ((playerSelection === 'rock' && computerSelection === 'secissors')
//         || (playerSelection === 'paper' && computerSelection === 'rock')
//         || (playerSelection === 'scissors' && computerSelection === 'paper')) {
//         return "you win"
//         playerScore++;
//     }
//     else {
//         return "you lose";
//         computerScore++;
//     }
// }
const game = function () {
    const rockBtn = document.querySelector(".rock")
    const paperBtn = document.querySelector(".paper");
    const scissorBtn = document.querySelector(".scissors");
    const computerOptions = ['rock', 'paper', 'scissors'];
    const playerOptions = [rockBtn, paperBtn, scissorBtn];
    const result = document.querySelector(".result")
    const movesLeft = document.querySelector(".movesleft")
    const playerScoreBoard = document.querySelector(".p-count");
    const computerScoreBoard = document.querySelector(".c-count")
    const chooseMove = document.querySelector(".move");
    const reloadBtn = document.querySelector('.reload');
    const game = document.querySelector(".game");
    const submitBtn = document.querySelector(".submit_button");
    const entryForm = document.querySelector(".entry_player")
    const crossBtn = document.querySelector(".cross-btn")
    const playerName = document.querySelector(".input_palyer_name");
    const head = document.querySelector(".head");
    let playerScore = 0;
    let computerScore = 0;
    let moves = 0;
    game.classList.add("hidden")
    const playGame = function () {
        playerOptions.forEach(Option => {
            Option.addEventListener("click", function () {
                const choiseNumber = Math.floor(Math.random() * 3);
                const computerChoice = computerOptions[choiseNumber];
                moves++;
                movesLeft.innerText = `moves left:${10 - moves}`
                winner(this.innerText, computerChoice)
                console.log(computerChoice);
                console.log(choiseNumber);
                if (moves == 10) gameOver(playerOptions, movesLeft);
            })
        })
        reloadBtn.addEventListener("click", function () {
            window.location.reload();
            console.log('clicked');

        })
        submitBtn.addEventListener("click", function () {
            game.classList.remove("hidden");
            entryForm.classList.add("hidden")
            const inputValue = playerName.value;
            console.log(inputValue);
            head.innerHTML = `<h2>${inputValue}</h2>`
        })
        crossBtn.addEventListener("click", function () {
            alert("!Enter player name");
        })
    }
    //to declare winner
    const winner = function (player, computer) {
        player.toLowerCase();
        computer.toLowerCase();
        if (player === computer) {
            result.textContent = "tie"
        }
        else if (player == 'rock') {
            if (computer == 'paper') {
                result.textContent = 'computer won'
                computerScore++;
                computerScoreBoard.innerText = computerScore;
            }
            else {
                result.textContent = `player${inputValue} won`
                playerScore++;
                playerScoreBoard.innerText = playerScore;
            }
        }
        else if (player == 'scissors') {
            if (computer == 'rock') {
                result.innerText = "computer won"
                computerScore++;
                computerScoreBoard.innerText = computerScore;
            }
            else {
                result.innerText = "player won"
                playerScore++;
                playerScoreBoard.innerText = playerScore;
            }
        }
        else if (player == 'paper') {
            if (computer == 'scissors') {
                result.textContent = 'computer won';
                computerScore++;
                computerScoreBoard.innerText = computerScore;
            }
            else {
                result.innerText = "player won";
                playerScore++;
                playerScoreBoard.innerText = playerScore;
            }
        }
    }
    //to game over
    const gameOver = (playerOptions, movesLeft) => {
        playerOptions.forEach(option => {
            option.style.display = "none"
        })
        chooseMove.innerText = "Game Over!"
        if (playerScore > computerScore) {
            result.innerText = `You win`
        }
        else if (playerScore < computerScore) {
            result.innerText = `You lost the game`
        }
        else {
            result.innerText = `Tie`
        }
    }
    playGame();
}
game();

