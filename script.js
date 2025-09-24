let digitalClock = setInterval(() => {
    let date = new Date();
    console.log(date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds());
}, 1000);

setTimeout(() => {
    clearInterval(digitalClock);
    console.log("Alarm ringing");
    setTimeout(() => {
        console.log("The clock has stopped. Have a great day!");
    }, 5000);
}, 10000);