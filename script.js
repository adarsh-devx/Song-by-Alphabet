let text = document.querySelector("h1");

// single audio player
let player = new Audio();

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  text.innerHTML = key;

  const validKeys = ["a","f","i","j","k","l","n","r","s","w"];
  if (!validKeys.includes(key)) return;

  // stop current sound
  player.pause();
  player.currentTime = 0;

  // load new sound
  player.src = `./sound/${key}.mp3`;
  player.play();
});