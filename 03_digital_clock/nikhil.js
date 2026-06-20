const clock = document.getElementById('clock');
const date2 = document.querySelector('#date');
setInterval(function(){
    let date = new Date();
    // console.log(date);
    clock.innerHTML = date.toLocaleTimeString();
     date2.innerHTML = date.toLocaleDateString();
},1000)
