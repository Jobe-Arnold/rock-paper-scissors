let humanScore = 0
let computerScore = 0
let humanChoice = ""
let computerChoice = ""
const numberOfRounds = 5
const roundsToWin = Math.ceil(numberOfRounds/2)

function getComputerChoice() {
	const choice = Math.floor(Math.random() * 3 + 1)
	switch(choice) {
		case 1:
			return "rock"
			break
	case 2:
			return "paper"
			break
	case 3:
			return "scissors"
			break
	default:
			return "gun"
			break
	}
}

function isValidChoice(choice) {
	if (choice === "rock" ||
		choice === "paper" ||
		choice === "scissors") {
				return true
		} else return false
}

function getHumanChoice() {
	let humanChoice = ""
	while (!isValidChoice(humanChoice)) {
		humanChoice = prompt("Enter rock, paper, or scissors").toLowerCase()
	}
	return humanChoice
}

function playRound(humanChoice, computerChoice) {
	console.log(`You chose: ${humanChoice}`)
	console.log(`The computer chose: ${computerChoice}`)
	if (humanChoice === computerChoice) {
			console.log("--TIE--")
	} else {
		switch(humanChoice) {
			case "rock":
			if (computerChoice === "paper") {
				computerScore++
				console.log("--ROUND--LOST--")
				console.log("Paper covers rock")
			} else {
				humanScore++
				console.log("--ROUND--WON--")
				console.log("Rock breaks scissors")
			}
			break
		case "paper":
			if (computerChoice === "rock") {
				humanScore++
				console.log("--ROUND--WON--")
				console.log("Paper covers rock")
			} else {
				computerScore++
				console.log("--ROUND--LOST--")
				console.log("Scissors cut paper")
			}
			break
		case "scissors":
			if (computerChoice === "rock") {
				computerScore++
				console.log("--ROUND--LOST--")
				console.log("Rock breaks scissors")
			} else {
				humanScore++
				console.log("--ROUND--WON--")
				console.log("Scissors cut paper")
			}
		}
	}
}

function displayScore() {
	console.log("")
	console.log("--CURRENT--STANDINGS--")
	console.log(`You: ${humanScore} || xorshift128+: ${computerScore}`)
	console.log("")
}

function playGame() {
	console.log("--ROCK--PAPER--SCISSORS--")
	console.log("Your opponent is xorshift128+")
	console.log(`Best of ${numberOfRounds}`)
	for (let i = 0; i < numberOfRounds; i++) {
		console.log(`--ROUND--${i+1}--`)
		if (humanScore === roundsToWin - 1 || computerScore === roundsToWin - 1) console.log("This one's for all the marbles")
		playRound(getHumanChoice(), getComputerChoice())
		displayScore()
		if (humanScore === roundsToWin || computerScore === roundsToWin) break
	}
	while (humanScore === computerScore) {
		console.log("--TIEBREAKER--ROUND--")
		playRound(getHumanChoice(), getComputerChoice())
	}
	displayScore()
	if (humanScore > computerScore) {
		console.log("--CONGRATULATIONS--YOU--WIN--")
	} else console.log("--YOU--LOSE--")
}

playGame()