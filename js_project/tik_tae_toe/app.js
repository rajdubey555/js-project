let boxes = document.querySelectorAll('.box1')
let resetBtn = document.querySelector('#reset-btn')
let newBtn = document.querySelector('#new-btn')
let msg_container = document.querySelector('.msg-container')
let msg = document.querySelector('#msg')

let count = 0;
let turnO = true;
let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]



boxes.forEach((box, index) => {
    box.addEventListener('click', () => {

        if (turnO) {

          box.innerHTML = "O";
            box.style.color = "#c1121fff"
            turnO = false;
        } else {
            box.innerHTML = "X";
            turnO = true;
        }
        box.disabled = true;
        count++
        checkWinner();
        
        // console.log("box clickkk" + index)
    })
})


function checkWinner() {
    let winnerFound = false;
    for (let pattern of winPatterns) {
        // console.log(pattern)
        //console.log(pattern[0],pattern[1],pattern[2])

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Va2 = boxes[pattern[1]].innerText;
        let pos3Va3 = boxes[pattern[2]].innerText;
        //console.log(pos1Val+ " &&" + pos1Va2 + " &&" + pos1Va3)
        if (pos1Val != "" && pos2Va2 != "" && pos3Va3 != "") {
            if (pos1Val === pos2Va2 && pos1Val === pos3Va3) {
                showWinner(pos1Val)
                winnerFound = true;
                return;
            }
        }

    }
    if(count === 9 && !winnerFound){
        draw();
    }
}


function showWinner(winner) {
    msg.innerHTML = `Congraltutions, Winner is ${winner}`
    msg_container.classList.remove("hide")
    disableBtn();

}

function draw(){
     msg.innerHTML = `Game is Draw!`;
    msg_container.classList.remove("hide")
}

function disableBtn() {
    for (let box of boxes) {
        box.disabled = true;
    }
}

function enableBtn() {
    for (let box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
    }

}

function resetgame() {
    turnO = true;
    count=0;
    enableBtn();
    msg_container.classList.add("hide")
}
resetBtn.addEventListener('click', resetgame);
newBtn.addEventListener('click', resetgame);