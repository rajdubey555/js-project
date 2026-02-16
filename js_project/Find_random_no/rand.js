// const frm = document.querySelector("form")

//const { createElement } = require("react");


// frm.addEventListener("submit", function (e) {
//     e.preventDefault();
//     const no = document.getElementById("no").value
//     let rand = Math.floor(Math.random() * 20) + 1;
//     const dis = document.getElementById("dis")
//      console.log(no);
//       console.log(dis);
//     console.log(rand);
//     // if(Number(no)==="" || isNaN(no)){
//     //     dis.innerHTML="plzz enter the no"
//     // }
//     // else 
//     if (Number(no) === rand) {
//         dis.innerHTML = "Congratulations! You are winning 1 crore rupees 🎉";
//     }else {
//         dis.innerHTML = "Sorry! Your number = " + no + " , Random number = " + rand;
//     }
// })//

let rand = Math.floor(Math.random() * 20) + 1;
const sub = document.querySelector('.submit')
const input = document.getElementById('no').value
const dis = document.getElementById("dis")
const starover = document.querySelector('.resultparas')

const p = document.createElement('p')

let numguess = 1

let playgame = true

if(playgame){
  sub.addEventListener('click', function(e){
     e.preventDefault()
     const guess = parseInt(input.value)
     console.log(guess)
     validguess(guess)
  })
}

function validguess(guess){

}

function checkGuess(guess){

}

function displayguess(guess){

}

function displayMessage(message){

}

function newGame(){

}

function endGame(){

}