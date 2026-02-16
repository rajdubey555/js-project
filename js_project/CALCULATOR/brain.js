const inpt = document.getElementById('inputbox')
const btn = document.querySelectorAll('button')

let string = "";
let arr = Array.from(btn);

arr.forEach( btn => {
btn.addEventListener('click',(e)  => {
if(e.target.innerHTML == '='){
    string = eval(string);
    inpt.value = string;
}
else if(e.target.innerHTML == 'AC'){
        string = "";
    inpt.value = string;
}
else if(e.target.innerHTML == 'DEL'){
    string = string.substring(0,string.length-1);
inpt.value = string;
}
else{
    string += e.target.innerHTML;
    inpt.value = string
}
})
}) 