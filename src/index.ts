import { ShapeFactory } from './model/shapes.js';

let activeShapes = [];

const drawShape = (ctx: CanvasRenderingContext2D, type: string, x: number, y: number, size: number, color: string) => {
  const shape = ShapeFactory.create(type, x, y, size, color);
  shape.draw(ctx);
  activeShapes.push(shape);
  updateHUD();
};

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');

  const shapeSelect = document.getElementById('shapes') as HTMLSelectElement;
  const sizeSelect = document.getElementById('sizes') as HTMLSelectElement;
  const colorselect = document.getElementById('colors') as HTMLSelectElement;
  const drawButton = document.getElementById('draw-button') as HTMLButtonElement;
  const clearButton = document.getElementById('clear-button') as HTMLButtonElement;

  drawButton.addEventListener('click', () => {
    if (!ctx) return;
    const size = parseInt(sizeSelect.value, 10);
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    drawShape(ctx, shapeSelect.value, x, y, size, colorselect.value);
  });

  clearButton.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    activeShapes = [];
    updateHUD();
  });

  canvas.addEventListener('click', (e: MouseEvent) => {
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const size = parseInt(sizeSelect.value, 10);
    drawShape(ctx, shapeSelect.value, x, y, size, colorselect.value);
  });
});

const updateHUD = () => {
  const hud = document.getElementById('window-state');
  if (hud) {
    hud.innerText = `Scroll: X:${window.scrollX}, Y:${window.scrollY}
      Inner: ${window.innerWidth}x${window.innerHeight}
      Shapes: ${activeShapes.length}
    `;
  }
};

window.addEventListener('scroll', updateHUD);
window.addEventListener('resize', updateHUD);
updateHUD();
