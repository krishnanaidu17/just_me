function toggleSound() {
  var video = document.getElementById("myVideo");
  var btn = document.getElementById("soundBtn");

  if (video.muted) {
    video.muted = false;
    video.volume = 1;
    btn.innerHTML = "🔇 Sound Off";
  } else {
    video.muted = true;
    btn.innerHTML = "🔊 Sound On";
  }
}