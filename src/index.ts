import { ShapeFactory, Shape } from './model/shapes.js';

let activeShapes: Shape[] = [];
let activeShape: Shape = null;

const updateHUD = () => {
  const hud = document.getElementById('window-state');
  if (hud) {
    hud.innerText = `Scroll: X:${window.scrollX}, Y:${window.scrollY}
      Inner: ${window.innerWidth}x${window.innerHeight}
      Shapes: ${activeShapes.length}
      Active shape: X:${activeShape?.coord.x.toFixed(2)} Y:${activeShape?.coord.y.toFixed(2)}
    `;
  }
};

const drawShape = (ctx: CanvasRenderingContext2D, x: number, y: number): void => {
  const shapeSelect = document.getElementById('shapes') as HTMLSelectElement;
  const sizeSelect = document.getElementById('sizes') as HTMLSelectElement;
  const colorselect = document.getElementById('colors') as HTMLSelectElement;
  const collisionCb = document.getElementById('collisions') as HTMLInputElement;

  const size = parseInt(sizeSelect.value, 10);
  const shape = ShapeFactory.create(shapeSelect.value, x, y, size, colorselect.value);

  hideError();
  if (!collisionCb.checked || (collisionCb.checked && !checkCollisions(shape, activeShapes))) {
    shape.draw(ctx);
    activeShapes.push(shape);
    activeShape = shape;
    updateHUD();
  } else {
    const error = document.getElementById('error-div');
    error.classList.remove('hidden');
  }
};

const isColliding = (s1: Shape, s2: Shape): boolean => {
  if (s1 === s2) return false;

  const b1 = s1.getBounds();
  const b2 = s2.getBounds();

  return b1.x < b2.x + b2.width && b1.x + b1.width > b2.x && b1.y < b2.y + b2.height && b1.y + b1.height > b2.y;
};

const checkCollisions = (shape: Shape, shapeList: Shape[]): boolean => {
  return shapeList.some((item) => isColliding(shape, item));
};

const hideError = () => {
  const error = document.getElementById('error-div');
  error.classList.add('hidden');
};

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');

  const drawButton = document.getElementById('draw-button') as HTMLButtonElement;
  const clearButton = document.getElementById('clear-button') as HTMLButtonElement;

  drawButton.addEventListener('click', () => {
    if (!ctx) return;
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    drawShape(ctx, x, y);
  });

  clearButton.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    activeShapes = [];
    activeShape = null;
    updateHUD();
    hideError();
  });

  canvas.addEventListener('click', (e: MouseEvent) => {
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    drawShape(ctx, x, y);
  });
});

window.addEventListener('scroll', updateHUD);
window.addEventListener('resize', updateHUD);
updateHUD();
