var hourHeading = document.getElementById("hour");
    var minHeading = document.getElementById("min");
    var secHeading = document.getElementById("sec");
    var msecHeading = document.getElementById("msec");

    var hour = 0;
    var min = 0;
    var sec = 0;
    var msec = 0;
    var interval;

    
    function timer() {
      msec++;
      if (msec >= 100) {
        msec = 0;
        sec++;
        if (sec >= 60) {
          sec = 0;
          min++;
          if (min >= 60) {
            min = 0;
            hour++;
          }
        }
      }
      hourHeading.innerHTML = hour;
      minHeading.innerHTML = min;
      secHeading.innerHTML = sec;
      msecHeading.innerHTML = msec;
    }

    function start() {
      var startBtn = document.getElementById("btn");
      interval = setInterval(timer, 10);
      startBtn.disabled = true;
    }

    function stop() {
      var startBtn = document.getElementById("btn");
      clearInterval(interval);
      startBtn.disabled = false;
    }

    function reset() {
      stop();
      hour = 0;
      min = 0;
      sec = 0;
      msec = 0;
      hourHeading.innerText = hour;
      minHeading.innerText = min;
      secHeading.innerText = sec;
      msecHeading.innerText = msec ;
    }