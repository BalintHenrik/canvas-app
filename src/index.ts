import { ShapeFactory } from './model/shapes.js';

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('canvas') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');

  const shapeSelect = document.getElementById('shapes') as HTMLSelectElement;
  const sizeSelect = document.getElementById('sizes') as HTMLSelectElement;
  const colorselect = document.getElementById('colors') as HTMLSelectElement;
  const button = document.getElementById('draw-button') as HTMLButtonElement;
  button.addEventListener('click', () => {
    if (!ctx) {
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const size = parseInt(sizeSelect.value, 10);
    const shape = ShapeFactory.create(shapeSelect.value, 200, 200, size, colorselect.value);
    shape.draw(ctx);
  });
});
