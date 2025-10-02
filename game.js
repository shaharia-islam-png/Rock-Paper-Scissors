let playerwinCount = 0;
let computerwinCount = 0;


document.getElementById("rock").onclick = function() {
    const computerChoice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)]
    if (computerChoice === "scissors") {
        playerwinCount++;
    }
    else if (computerChoice === "paper") {
        computerwinCount++;
    }
    document.getElementById("result").textContent = computerChoice === "scissors" ? "You Win!" : computerChoice === "paper" ?"Computer wins!" : "It's a Tie!";
    document.getElementById("player").textContent = "Player: " + playerwinCount;
    document.getElementById("computer").textContent = "Computer: " + computerwinCount;

    
 }

document.getElementById("paper").onclick = function() {
    const computerChoice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)]
    if (computerChoice === "rock") {
        playerwinCount++;
    }
    else if (computerChoice === "scissors") {
        computerwinCount++;
    }
    document.getElementById("result").textContent = computerChoice === "rock" ? "You Win!" : computerChoice === "scissors" ?"Computer wins!" : "It's a Tie!";
    document.getElementById("player").textContent = "Player: " + playerwinCount;
    document.getElementById("computer").textContent = "Computer: " + computerwinCount;

}
document.getElementById("scissors").onclick = function() {
    const computerChoice = ["rock", "paper", "scissors"][Math.floor(Math.random() * 3)]
    if (computerChoice === "paper") {
        playerwinCount++;
    }
    else if (computerChoice === "rock") {
        computerwinCount++;
    }
    document.getElementById("result").textContent = computerChoice === "paper" ? "You Win!": computerChoice === "rock" ?"Computer wins!" : "It's a Tie!";
    document.getElementById("player").textContent = "Player: " + playerwinCount;
    document.getElementById("computer").textContent = "Computer: " + computerwinCount;
}

