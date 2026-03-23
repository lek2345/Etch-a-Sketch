const container = document.getElementById("container");

// create grid
function createGrid(size) {
  container.innerHTML = ""; // clear old grid

  let squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    let div = document.createElement("div");
    div.classList.add("square");

    div.style.width = squareSize + "px";
    div.style.height = squareSize + "px";

    // hover effect
    div.addEventListener("mouseover", () => {
      div.style.backgroundColor = "black";
    });

    container.appendChild(div);
  }
}

// button function
function changeGrid() {
  let size = prompt("Enter grid size (max 100):");

  if (size > 100) {
    alert("Max limit is 100");
    return;
  }

  createGrid(size);
}

// default grid
createGrid(16);