let whacksound = document.querySelector(".whacksound");
let molehit = document.querySelector(".mole-hit");
let moleItem = document.querySelectorAll(".mole");


// error log sounds arent sounding!

// plays funny tom sound
moleItem.forEach((molesHit) => {
   molesHit.addEventListener("click", () => {
      molehit.currentTime = 0;
      molehit.play();
   });
});


// plays the whack sound 
document.addEventListener("mousedown", () => {
   whacksound.currentTime = 0;
   whacksound.play();
});


document.addEventListener("mouseup", () => {
   whacksound.pause();
   whacksound.currentTime = 0;
});