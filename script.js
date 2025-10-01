document.getElementById("downloadPng").addEventListener("click", () => {
  const sketchCanvas = document.getElementById("sketch-canvas");

  // Collect ALL relevant inputs
  const inputs = Array.from(document.querySelectorAll("input, textarea"))
    .filter(i => {
      if (i.type === "checkbox") return true; // include checkboxes
      return i.value.trim() !== ""; // include non-empty text/number/date/etc.
    });

  const itemsPerColumn = Math.ceil(inputs.length / 2);
  const rowHeight = 30;
  const canvasPadding = 20;
  const columnSpacing = 300;
  const sketchHeight = 420;
  const width = 800;
  const height = (itemsPerColumn * rowHeight + canvasPadding * 2 + sketchHeight + 40);

  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = width;
  tempCanvas.height = height;
  const ctx = tempCanvas.getContext("2d");

  // White background
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);

  // Title
  ctx.fillStyle = "#222";
  ctx.font = "bold 20px 'Segoe UI', sans-serif";
  ctx.fillText("Fitting Data Summary", canvasPadding, 30);

  // Start listing inputs
  ctx.font = "15px 'Segoe UI', sans-serif";
  ctx.fillStyle = "#000";
  let xPos = canvasPadding;
  let yPos = 60;

  inputs.forEach((input, index) => {
    const label = input.closest("label");
    const labelText = label ? label.firstChild.textContent.trim() : input.id || "Field";

    let value = input.value;

    if (input.type === "checkbox") {
      value = input.checked ? "Yes" : "No";
    }

    if (input.type === "date" && input.value) {
      const date = new Date(input.value);
      value = date.toLocaleDateString();
    }

    const text = `${labelText}: ${value}`;
    ctx.fillText(text, xPos, yPos);

    if ((index + 1) % itemsPerColumn === 0) {
      xPos += columnSpacing;
      yPos = 60;
    } else {
      yPos += rowHeight;
    }
  });

  // Draw sketch below the data
  ctx.drawImage(sketchCanvas, canvasPadding, yPos + 20, 400, 400);
  ctx.strokeStyle = "#999";
  ctx.strokeRect(canvasPadding, yPos + 20, 400, 400);
  ctx.font = "italic 14px 'Segoe UI', sans-serif";
  ctx.fillText("Model", canvasPadding, yPos + 18);

  // Download
  const link = document.createElement("a");
  link.download = "fitting_data.png";
  link.href = tempCanvas.toDataURL("image/png");
  link.click();
});
