let canvasInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  canvasInstance = initCanvas();
  
  renderSidebar();
  renderTopbar();
  
  // Load last saved project
  loadLastProject();
  
  setupKeyboardShortcuts();
});