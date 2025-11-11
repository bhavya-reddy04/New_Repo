function showTime(){
    document.getElementById('CurrentTime').innerHTML = new Date().toUTCString();
}

showTime();

setInterval(function(){
    showTime();
}, 1000);
