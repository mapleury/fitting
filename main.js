const canvas = document.getElementById("sketch-canvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let strokes = []; // store all strokes
let currentStroke = [];

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", endDraw);
canvas.addEventListener("mouseleave", endDraw);

function startDraw(e) {
  drawing = true;
  currentStroke = [];
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
  currentStroke.push({ x: e.offsetX, y: e.offsetY });
}

function draw(e) {
  if (!drawing) return;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  currentStroke.push({ x: e.offsetX, y: e.offsetY });
}

function endDraw() {
  if (drawing) {
    strokes.push(currentStroke);
    drawing = false;
  }
}

// Redraw all strokes
function redraw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  strokes.forEach(stroke => {
    if (stroke.length > 0) {
      ctx.moveTo(stroke[0].x, stroke[0].y);
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y);
      }
    }
  });
  ctx.stroke();
}

// Undo last stroke
document.getElementById("undo").addEventListener("click", () => {
  strokes.pop();
  redraw();
});

// Clear all
document.getElementById("clearCanvas").addEventListener("click", () => {
  strokes = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Download PNG
document.getElementById("downloadPng").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "sketch.png";
  link.href = canvas.toDataURL();
  link.click();
});
