const taskList = document.getElementById("taskList");


taskList.addEventListener("click", (e) => {

          console.log(e.target)
    if (e.target.tagName === "LI") {
        e.target.remove();
    }
});


taskList.addEventListener("touchend", (e) => {

          console.log(e.target)
    if (e.target.tagName === "LI") {
        e.target.remove();
    }
});