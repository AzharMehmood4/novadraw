function setTool(tool) {
  const canvas = getCanvas();
  canvas.isDrawingMode = (tool === 'pen');

  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.classList.remove('tool-active');
  });

  const activeBtn = document.getElementById(`btn-${tool}`);
  if (activeBtn) activeBtn.classList.add('tool-active');

  if (tool === 'pen') {
    canvas.freeDrawingBrush.color = document.getElementById('colorPicker').value;
    canvas.freeDrawingBrush.width = parseInt(document.getElementById('brushSize').value);
  }
}

function addRectangle() {
  const canvas = getCanvas();
  const rect = new fabric.Rect({
    left: 150,
    top: 150,
    width: 250,
    height: 180,
    fill: 'transparent',
    stroke: document.getElementById('colorPicker').value,
    strokeWidth: 4,
    cornerSize: 10
  });
  canvas.add(rect);
  canvas.setActiveObject(rect);
}

function addCircle() {
  const canvas = getCanvas();
  const circle = new fabric.Circle({
    left: 200,
    top: 200,
    radius: 100,
    fill: 'transparent',
    stroke: document.getElementById('colorPicker').value,
    strokeWidth: 4
  });
  canvas.add(circle);
  canvas.setActiveObject(circle);
}

function addText() {
  const canvas = getCanvas();
  const text = new fabric.IText('Double click to edit', {
    left: 250,
    top: 250,
    fontSize: 32,
    fill: document.getElementById('colorPicker').value
  });
  canvas.add(text);
  canvas.setActiveObject(text);
}

function addStickyNote() {
  const canvas = getCanvas();
  const color = '#fef08c';
  
  const note = new fabric.Rect({
    left: Math.random() * 500 + 200,
    top: Math.random() * 300 + 150,
    width: 240,
    height: 200,
    fill: color,
    stroke: '#ca8a04',
    strokeWidth: 3,
    shadow: new fabric.Shadow({ color: 'rgba(0,0,0,0.4)', blur: 15 })
  });

  const text = new fabric.IText('Write something...', {
    left: note.left + 25,
    top: note.top + 25,
    fontSize: 20,
    fill: '#1f2937',
    width: 190
  });

  canvas.add(note, text);
  canvas.setActiveObject(text);
}