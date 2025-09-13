
export function FlipOnSwipe({containerMounted}) {

  if(!containerMounted){
    return;
  }

  let initialX = null;
  let finalX = null;
  let listenersSet = false;

  let container = document.getElementById("container");

  function startTouch(e) {
    initialX = e.touches[0].clientX;
  }

  function moveTouch(e) {
    if (initialX === null) {
      return;
    }

    finalX = e.touches[0].clientX;

    e.preventDefault();
  }

  function endTouch() {
    if (initialX - finalX !== 0 && (initialX && finalX)) {
      !container.classList.contains("no-flip")?container.classList.toggle("flipped"):container.classList.toggle("alternate");
      document.getElementById("background")?.classList.toggle("flipped-bg");

      if(document.getElementById("remove-on-swipe")){
        document.getElementById("remove-on-swipe").remove();
      }
    }

    initialX = null;
    finalX = null;
  }


  if(!listenersSet){
    container.addEventListener("touchstart", startTouch, false);
    container.addEventListener("touchmove", moveTouch, false);
    container.addEventListener("touchend", endTouch, false);
    listenersSet = true;
  }

}