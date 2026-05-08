// ==================== RENDER SIDEBAR ====================
function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `
    <h1 class="text-3xl font-bold mb-8 text-center text-blue-400">NovaDraw</h1>
    
    <div class="space-y-2 mb-8">
      <button onclick="setTool('select')" id="btn-select" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800 tool-active">
        <i class="fas fa-hand-pointer"></i> Select
      </button>
      <button onclick="setTool('pen')" id="btn-pen" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800">
        <i class="fas fa-pen"></i> Pen
      </button>
      <button onclick="addRectangle()" id="btn-rect" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800">
        <i class="fas fa-square"></i> Rectangle
      </button>
      <button onclick="addCircle()" id="btn-circle" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800">
        <i class="fas fa-circle"></i> Circle
      </button>
      <button onclick="addText()" id="btn-text" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800">
        <i class="fas fa-font"></i> Text
      </button>
      <button onclick="addStickyNote()" class="tool-btn w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-800">
        <i class="fas fa-note-sticky"></i> Sticky Note
      </button>
    </div>

    <div class="mt-auto space-y-4">
      <div>
        <label class="text-sm text-gray-400">Color</label>
        <input id="colorPicker" type="color" value="#ffffff" class="w-full h-10 bg-transparent border-0 p-1 rounded-lg cursor-pointer">
      </div>
      <div>
        <label class="text-sm text-gray-400">Brush Size</label>
        <input id="brushSize" type="range" min="1" max="50" value="5" class="w-full">
        <span id="sizeValue" class="text-xs text-gray-400">5px</span>
      </div>
    </div>
  `;

  // Color & Brush Size Event Listeners
  document.getElementById('colorPicker').addEventListener('input', (e) => {
    const canvas = getCanvas();
    if (canvas.freeDrawingBrush) canvas.freeDrawingBrush.color = e.target.value;
  });

  document.getElementById('brushSize').addEventListener('input', (e) => {
    const canvas = getCanvas();
    document.getElementById('sizeValue').textContent = e.target.value + "px";
    if (canvas.freeDrawingBrush) canvas.freeDrawingBrush.width = parseInt(e.target.value);
  });
}

// ==================== RENDER TOPBAR (Improved) ====================
function renderTopbar() {
  const topbar = document.getElementById('topbar');
  topbar.innerHTML = `
    <div class="flex items-center justify-between w-[1150px] px-4">

      <!-- Project Name -->
      <div>
        <input id="projectName" type="text" value="Your Project" 
               class="bg-transparent text-xl font-semibold focus:outline-none border-b border-gray-600 focus:border-blue-500 px-2 py-1 md:w-80">
      </div>

      <!-- All Buttons -->
      <div class="flex items-center gap-2 md:gap-7">
        
        <button onclick="undo()" class="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2 text-sm">
          <i class="fas fa-undo"></i> <span class="hidden md:inline">Undo</span>
        </button>

        <button onclick="clearCanvas()" class="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-2 text-sm">
          <i class="fas fa-trash"></i> <span class="hidden md:inline">Clear</span>
        </button>

        <button onclick="exportCanvas()" class="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg flex items-center gap-2 text-sm">
          <i class="fas fa-download"></i> <span class="hidden lg:inline">PNG</span>
        </button>

        <button onclick="saveProject()" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2 text-sm font-medium">
          <i class="fas fa-save"></i> <span class="hidden md:inline">Save</span>
        </button>

        <button onclick="exportAsJSON()" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg flex items-center gap-2 text-sm">
          <i class="fas fa-file-export"></i> <span class="hidden lg:inline">JSON</span>
        </button>

        <button onclick="loadFromFile()" class="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg flex items-center gap-2 text-sm">
          <i class="fas fa-upload"></i> <span class="hidden lg:inline">Load</span>
        </button>

      </div>
    </div>
  `;
}
// ==================== CANVAS FUNCTIONS ====================
function clearCanvas() {
  if (confirm('Clear the entire canvas?')) {
    const canvas = getCanvas();
    canvas.clear();
    canvas.setBackgroundColor('#111827', canvas.renderAll.bind(canvas));
  }
}

function exportCanvas() {
  const canvas = getCanvas();
  const link = document.createElement('a');
  link.download = `novadraw-${new Date().toISOString().slice(0,10)}.png`;
  link.href = canvas.toDataURL({ format: 'png', quality: 1 });
  link.click();
}

function undo() {
  const canvas = getCanvas();
  if (canvas._objects.length > 0) {
    canvas.remove(canvas._objects[canvas._objects.length - 1]);
    canvas.renderAll();
  }
}

// ==================== SAVE & LOAD FUNCTIONS ====================
function saveProject() {
  const canvas = getCanvas();
  const projectName = document.getElementById('projectName').value.trim() || "your Project";
  
  const projectData = {
    name: projectName,
    date: new Date().toISOString(),
    canvas: canvas.toJSON()
  };

  localStorage.setItem('novadraw_current_project', JSON.stringify(projectData));
  alert(` Project "${projectName}" saved successfully!`);
}

function exportAsJSON() {
  const canvas = getCanvas();
  const projectName = document.getElementById('projectName').value.trim() || "novadraw";
  
  const projectData = {
    name: projectName,
    date: new Date().toISOString(),
    canvas: canvas.toJSON()
  };

  const dataStr = JSON.stringify(projectData, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  
  const link = document.createElement('a');
  link.href = dataUri;
  link.download = `${projectName.replace(/\s+/g, '-')}.json`;
  link.click();
}

function loadFromFile() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
      try {
        const projectData = JSON.parse(event.target.result);
        const canvas = getCanvas();
        
        if (projectData.canvas) {
          canvas.loadFromJSON(projectData.canvas, () => {
            canvas.renderAll();
            document.getElementById('projectName').value = projectData.name || "Project Name";
            alert(` Project "${projectData.name || 'Loaded'}" loaded successfully!`);
          });
        }
      } catch (err) {
        alert(" Invalid or corrupted file");
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function loadLastProject() {
  const saved = localStorage.getItem('novadraw_current_project');
  if (saved) {
    try {
      const projectData = JSON.parse(saved);
      const canvas = getCanvas();
      if (projectData.canvas) {
        canvas.loadFromJSON(projectData.canvas, canvas.renderAll.bind(canvas));
        const nameInput = document.getElementById('projectName');
        if (nameInput) nameInput.value = projectData.name || "Project Name";
      }
    } catch (e) {
      console.log("No previous project found");
    }
  }
}

// Auto Save every 30 seconds
setInterval(() => {
  const canvas = getCanvas();
  if (canvas && canvas._objects.length > 0) {
    saveProject();
  }
}, 30000);

// ==================== KEYBOARD SHORTCUTS ====================
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const canvas = getCanvas();
      const active = canvas.getActiveObject();
      if (active) canvas.remove(active);
    }
    if (e.key.toLowerCase() === 'p') setTool('pen');
    if (e.key.toLowerCase() === 'v') setTool('select');
  });
}