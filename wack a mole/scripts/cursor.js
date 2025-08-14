

let cursor = document.querySelector(".cursor-custom");

document.addEventListener("mousemove", (e) => {
  const offsetX = cursor.offsetWidth / 2;
  const offsetY = cursor.offsetHeight / 2;

  cursor.style.left = (e.pageX - offsetX) + "px";
  cursor.style.top = (e.pageY - offsetY) + "px";
});


// when mouse is clicked and when we release our hand
document.addEventListener("mousedown", () => {
  cursor.classList.add("slam");
});

document.addEventListener("mouseup", () => {
  cursor.classList.remove("slam");
});