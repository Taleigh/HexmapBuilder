const svg = document.getElementById("grid");

const hexSize = 30;
const width = 10;
const height = 10;

let selectedTile = "grass";
const mapData = {};

// Tile colors
const tileColors = {
  grass: "#7ec850",
  water: "#4fa3f7",
  mountain: "#8a8a8a"
};

// Handle tile selection
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedTile = btn.dataset.tile;
  });
});

// Convert hex coordinates to pixel
function hexToPixel(q, r) {
  const x = hexSize * (Math.sqrt(3) * q + Math.sqrt(3)/2 * r);
  const y = hexSize * (3/2 * r);
  return { x, y };
}

// Draw a hex polygon
function createHex(x, y, q, r) {
  const points = [];

  for (let i = 0; i < 6; i++) {
    const angle = Math.PI / 180 * (60 * i - 30);
    const px = x + hexSize * Math.cos(angle);
    const py = y + hexSize * Math.sin(angle);
    points.push(`${px},${py}`);
  }

  const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");

  polygon.setAttribute("points", points.join(" "));
  polygon.setAttribute("stroke", "#333");
  polygon.setAttribute("fill", "#ddd");

  // Click interaction
  polygon.addEventListener("click", () => {
    const key = `${q},${r}`;
    mapData[key] = selectedTile;
    polygon.setAttribute("fill", tileColors[selectedTile]);
  });

  return polygon;
}

// Draw grid
function drawGrid() {
  for (let r = 0; r < height; r++) {
    for (let q = 0; q < width; q++) {
      const { x, y } = hexToPixel(q, r);
      const hex = createHex(x + 100, y + 100, q, r);
      svg.appendChild(hex);
    }
  }
}

drawGrid();