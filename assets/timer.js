// https://www.w3schools.com/howto/howto_js_countdown.asp
var countDownDate = new Date("Mar 4, 2027 00:00:00").getTime();

var x = setInterval(function() {

    var now = new Date().getTime();
                
    var distance = countDownDate - now;
                
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
    document.getElementById("timer").innerHTML = days + " : " + hours + " : " + minutes + " : " + seconds;
                
    if (distance < 0) {
        clearInterval(x);
        document.getElementById("timer").innerHTML = "🤫";
    }
}, 1000);