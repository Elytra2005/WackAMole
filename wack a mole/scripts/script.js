let score = 0;
let scoreAddition = 50;
let score_text = document.querySelector(".score-text");
let holes_hitten = document.querySelector(".holes-score");
let level_status = document.querySelector(".status-text");
let status_value = ["Noob", "Rookie", "Decent", "Good", "Amazing", "Pro", "Hacker", "Masterd"];
let holes_hit = 0;
let mole = document.querySelectorAll(".mole");
let level_up = document.querySelector(".level-up");

// for sound purps
let lastLevel = 0;
let level = 0;



mole.forEach((moles) => {
      setInterval(() => {
               let random = Math.floor(Math.random() * 10) + 1;
               moles.id = random;
            
               function show() {
                  moles.classList.remove("hidden");
                  moles.classList.add("displayed");
                  moles.classList.add("slide-top");
               }

               function hide() {
                  moles.classList.remove("displayed");
                  moles.classList.remove("slide-top");
                  moles.classList.add("hidden"); 
               }
               
               
               if(moles.id > 6) {
                  show();
               }
               else {
                  hide();
               }


               moles.addEventListener("click", () => {
                     hide();
               });     
               
               // playLevelUp(); // updates the song (level isnt changing at all) 

         }, 2300);


    moles.addEventListener("click", () => {
          score = score + scoreAddition;
          score_text.innerHTML = score;
          holes_hitten.innerHTML = holes_hit++;  
    });
}); // for each ends here


// update score on the ui
function updateScore() {
   
     if (parseInt(score_text.innerHTML) < 100) {
         level_status.innerHTML = status_value[0]; // Noob
         level = 1;
      } else if (parseInt(score_text.innerHTML) >= 500) {
         level_status.innerHTML = status_value[1]; // Rookie
         level = 2;
      } else if (parseInt(score_text.innerHTML) >= 1000) {
         level_status.innerHTML = status_value[2]; // Decent
         level = 3;
      } else if (parseInt(score_text.innerHTML) >= 2000) {
         level_status.innerHTML = status_value[3]; // Good
         level = 4;
      } else if (parseInt(score_text.innerHTML) >= 3000) {
         level_status.innerHTML = status_value[4]; // Amazing
         level = 5;
      } else if (parseInt(score_text.innerHTML) >= 4000) {
         level_status.innerHTML = status_value[5]; // Pro
         level = 6;
      } else if (parseInt(score_text.innerHTML) >= 5000) {
         level_status.innerHTML = status_value[6]; // Hacker
         level = 7;
      } else if(parseInt(score_text.innerHTML) >= 6000) {
         level_status.innerHTML = status_value[7]; // Mastered
         level = 8;
      }

}





setInterval(() => {
      updateScore(); // updates the score on the ui

      if (level > lastLevel) {
         lastLevel = level;
         level_up.play();
      }


}, 2300);





