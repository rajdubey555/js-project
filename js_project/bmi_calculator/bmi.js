const sub =document.querySelector("#form")
sub.addEventListener("submit", function(e){
    e.preventDefault();
const height= parseInt(document.getElementById("height").value)
const weight= parseInt(document.getElementById("weight").value)
const res =document.querySelector("h1")

if (height==0 || height === "" || isNaN(height)){
res.innerHTML= "please enter a valid height,"
} 
else if (weight===0 || weight === "" || isNaN(weight)){
res.innerHTML= "please enter a valid weight,"
} 
else{  
    res.innerHTML = (weight / ((height*height)/10000)).toFixed(2)
}

})
