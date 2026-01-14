const computerChoiceDisplay = document.getElementById('computer-choice')
const userChoiceDisplay = document.getElementById('user-choice')
const resultDisplay = document.getElementById('result')
const winDisplay = document.getElementById('win')
const lossDisplay = document.getElementById('loss')
const reset = document.getElementById('reset')

const possibleChoices = document.querySelectorAll('.choice')
const controller = new AbortController()

let userChoice
let result
let winNumber = 0
let lossNumber = 0
possibleChoices.forEach(possibleChoice=>possibleChoice.addEventListener('click',(e)=>{
     
    userChoice = e.target.id
    userChoiceDisplay.textContent = userChoice
    generateComputerChoice()
    getResult()
    
} ))

reset.addEventListener('click', resetGame)

function resetGame(){
    winNumber = 0
    lossNumber = 0
    userChoice = null
    computerChoice = null
    result = ''

    winDisplay.textContent = 0
    lossDisplay.textContent = 0
    userChoiceDisplay.textContent = ''
    computerChoiceDisplay.textContent = ''
    resultDisplay.textContent = ''

    possibleChoices.forEach(button=>{
        button.disabled = false
    })

}


function generateComputerChoice(){
    const randomNumber = Math.floor(Math.random()* possibleChoices.length)+1
    
    if (randomNumber === 1){
        computerChoice = 'rock'
    }
    if (randomNumber === 2){
        computerChoice = 'paper'
    }
    if (randomNumber === 3){
        computerChoice = 'scissor'
    }
    computerChoiceDisplay.textContent = computerChoice
}

function getResult(){
    if(computerChoice === userChoice){
        result = 'its a draw!'

    }
    if(computerChoice == 'rock' && userChoice == "paper"){
        result = 'you win!'
        winNumber +=1 

        
    }
    if(computerChoice == 'rock' && userChoice == "scissor"){
        result = 'you lose!'
        lossNumber +=1
        
    }
    if(computerChoice == 'paper' && userChoice == "scissor"){
        result = 'you win!'
        winNumber +=1
        
    }
    if(computerChoice == 'paper' && userChoice == "rock"){
        result = 'you lose!'
        lossNumber +=1 
                
    }
    if(computerChoice == 'scissor' && userChoice == "paper"){
        result = 'you lose!'
        lossNumber +=1
                
    }
    if(computerChoice == 'scissor' && userChoice == "rock"){
        result = 'you win!'
        winNumber +=1
                
    }
    winDisplay.textContent = winNumber
    lossDisplay.textContent = lossNumber
    if (winNumber > 5){

        result  = 'GAME OVER'

        possibleChoices.forEach(button => {
        button.disabled = true
        
        })        
     


    }
    resultDisplay.textContent = result
}