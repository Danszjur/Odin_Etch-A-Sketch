const newGridBtn = document.getElementById("newGrid-btn");
const mainDiv = document.createElement("div");

function randomHexColor() {
  const hexElements = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];
  let result = "#";
  for (let i = 0; i < 6; i++) {
    result += hexElements[Math.floor(Math.random() * hexElements.length)]

  }

  return result;
}


function getGridResolution() {
  let result = prompt(`Give me the new grid:`);
  if (result <= 101) {
    return result;
  } else {
    return 0;
  }
}


newGridBtn.onclick = () => generateGrid();


function generateGrid() {
  mainDiv.innerHTML = "";
  const gridResolution = getGridResolution();

  const total = Math.pow(gridResolution, 2);


  mainDiv.id = "display";
  for (let i = 0; i < gridResolution; i++) {
    let subDivs = document.createElement("div");
    subDivs.className = "row-divs";
    subDivs.id = `row-div-${i}`;
    for (let j = 0; j < gridResolution; j++) {
      element = document.createElement("div");
      element.className = "grid-cell";
      element.id = `div-${j}`;
      element.style.backgroundColor = randomHexColor();
      addHoverEffect(element);
      subDivs.appendChild(element);
    }
    mainDiv.appendChild(subDivs);
  }

  document.body.appendChild(mainDiv);

}


function addHoverEffect(cell) {
  const opacityCountMax = 10
  cell.dataset.opacityCount = 0;
  cell.style.opacity = 0;

  cell.addEventListener("mouseenter", () => {
    let count = parseInt(cell.dataset.opacityCount);

    if (count < opacityCountMax) {
      count++;
      cell.dataset.opacityCount = count;

      cell.style.opacity = count / opacityCountMax;
    }
  })
}


