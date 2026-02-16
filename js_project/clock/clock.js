const T=document.querySelector('div')
setInterval(function () {
    let date = new Date();
    T.innerHTML  = date.toLocaleTimeString();
    T.style.fontSize = "40px"
},1000 )