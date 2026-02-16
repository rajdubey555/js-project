const par = document.querySelectorAll(".button")
console.log(par)
const body = document.querySelector("body")

par.forEach(function (button) {
    button.addEventListener("click", function (e) {
        // console.log(e);
        // console.log(e.target)
        const exp = e.target.id
        switch (exp) {
            case "red": body.style.backgroundColor = "red"
            // alert("red")   
            break;
            case "blue": body.style.backgroundColor = "blue"
                break;
            case "yellow": body.style.backgroundColor = "yellow"
                break;
            case "green": body.style.backgroundColor = "green"
                break;
        }


    })
})