let randomNumber =parseInt(Math.random()*100 + 1)

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')

const p = document.createElement('p')

let prevGuess = []
let numGuess = 1

let playGame = true

if(playGame){
    submit.addEventListener('click', function(e){
     e.preventDefault()
    const guess = parseInt(userInput.value)
    validateGuess(guess)
    })
}

function validateGuess(guess){
if(guess === 0){
    alert("please dont to enter 0")
}
else if(isNaN(guess)){
    alert("please enter a valid number")
}
else if(userInput.value ===''){
    alert("please enter any valid number")
}else if(guess >100){
    alert("please enter a number less than 100")
}else{
    prevGuess.push(guess)
    if(numGuess === 10){
        displayGuess(guess)
        displayMessage(`Game Over. Random No. was ${randomNumber}`)
        endGame()
    }else{
        displayGuess(guess)
        checkGuess(guess)
    }
    
}
}

function checkGuess(guess){
if(guess === randomNumber){
    displayMessage("you guess it right")
    endGame()
}else if(guess < randomNumber){
    displayMessage('No. is too low')
}else if(guess > randomNumber){
    displayMessage('No. is too high')
}
}

function displayGuess(guess){
userInput.value = ''
guessSlot.innerHTML += `${guess},  `
numGuess++
remaining.innerHTML = `${11-numGuess}`
}

function displayMessage(message){
lowOrHi.innerHTML = `<h2>${message}</h2>`
}


function endGame(){
userInput.value = ''
userInput.setAttribute('disabled','')
p.classList.add('button')
p.innerHTML = `<h1 id = "newGame"> start New game</h1>`;
startOver.appendChild(p)
playGame = false
newGame()
}

function newGame(){
const newGameBtn = document.querySelector('#newGame')
newGameBtn.addEventListener('click',function (e){
    randomNumber =parseInt(Math.random()*10 + 1)
    prevGuess = []
    numGuess = 1
    guessSlot.innerHTML = ''
    remaining.innerHTML = `${11-numGuess}`
    userInput.removeAttribute('disabled')
    startOver.removeChild(p)
    playGame = true;
})
}