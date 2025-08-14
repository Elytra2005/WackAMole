let holes_missed = document.querySelector(".holes-missed");
let missed_text = document.querySelector(".missed-text");
let missed_state = "true";
let missedItem = document.querySelectorAll(".mole");
let missed_count = 0;

missedItem.forEach((missed) => {
   // adds the true class to each mole for tracking purpouses
   missed.classList.add(missed_state);




   // remove the true class from each mole
   missed.addEventListener("click", () => {
      missed.classList.remove(missed_state);
   });


});

// tracking the holes missed
setInterval(() => {
       missedItem.forEach((e) => {
            if(e.classList.contains(missed_state)) {
               missed_count++;
               // console.log(`${missed_count} Holes Missed`);
               missed_text.innerHTML = missed_count;
            } 

            // reset and redirect if holes missed is above a 100

            if(missed_count >= 100) {
               // console.log(`Game over ${missed_count} holes missed`);
               window.location.reload();
               window.location.href = "gameover.html";
            }
       });
},2290); // ill figure out the seconds where it will check before the new batch loads (looks like 2290 works)

