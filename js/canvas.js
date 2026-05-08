let canvas;

function initCanvas() {
  canvas = new fabric.Canvas('canvas', {
    isDrawingMode: false,
    backgroundColor: '#111827',
    width: 1400,
    height: 800,
    selection: true
  });

  // Enable free drawing brush settings
  canvas.freeDrawingBrush.color = '#ffffff';
  canvas.freeDrawingBrush.width = 5;

  return canvas;
}

function getCanvas() {
  return canvas;
}