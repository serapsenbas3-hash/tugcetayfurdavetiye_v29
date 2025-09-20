// Geri sayım (2. sayfa)
(function(){
  const weddingDate = new Date("Oct 4, 2025 19:00:00").getTime();
  const countdownEl = document.getElementById("countdown");
  if(!countdownEl) return;

  function update(){
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if(distance <= 0){
      countdownEl.textContent = 'Başladı!';
      clearInterval(timer);
      return;
    }

    countdownEl.textContent = days + 'g ' + hours + 's ' + minutes + 'd ' + seconds + 'sn ';
  }

  update();
  const timer = setInterval(update,1000);
})();