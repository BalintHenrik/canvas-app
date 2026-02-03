interface Drawable {
  draw(ctx: CanvasRenderingContext2D): void;
}

type Point = {
  x: number;
  y: number;
};

class Shape {
  name: string = '';
  color: string = 'white';
  coord: Point;

  constructor(coord: Point) {
    // this.name = name;
    this.coord = coord;
  }
}

class Circle extends Shape implements Drawable {
  radius: number;

  constructor(coord: Point, radius: number, color?: string) {
    super(coord);
    this.name = 'circle';
    this.radius = radius;
    if (color) this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.arc(this.coord.x, this.coord.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.closePath();
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

class Square extends Shape implements Drawable {
  sideLength: number;

  constructor(coord: Point, sideLength: number, color?: string) {
    super(coord);
    this.name = 'square';
    this.sideLength = sideLength;
    if (color) this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.rect(this.coord.x, this.coord.y, this.sideLength, this.sideLength);
    ctx.stroke();
    ctx.closePath();
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

class Rectangle extends Shape implements Drawable {
  length: number;
  width: number;

  constructor(coord: Point, length: number, width: number, color?: string) {
    super(coord);
    this.name = 'rectangle';
    this.length = length;
    this.width = width;
    if (color) this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    ctx.rect(this.coord.x, this.coord.y, this.length, this.width);
    ctx.stroke();
    ctx.closePath();
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

class Triangle extends Shape implements Drawable {
  sideLength: number;

  constructor(coord: Point, sideLength: number, color?: string) {
    super(coord);
    this.name = 'triangle';
    this.sideLength = sideLength;
    if (color) this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const height = (Math.sqrt(3) / 2) * this.sideLength;

    ctx.beginPath();
    ctx.moveTo(this.coord.x, this.coord.y);
    ctx.lineTo(this.coord.x - this.sideLength / 2, this.coord.y + height);
    ctx.lineTo(this.coord.x + this.sideLength / 2, this.coord.y + height);
    ctx.stroke();
    ctx.closePath();
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

export class ShapeFactory {
  static create(type: string, x: number, y: number, size: number, color?: string) {
    const pos = { x, y };
    switch (type) {
      case 'circle':
        return new Circle(pos, size, color);
      case 'square':
        return new Square(pos, size, color);
      case 'rectangle':
        return new Rectangle(pos, size + size, size, color);
      case 'triangle':
        return new Triangle(pos, size, color);
      default:
        throw new Error('Unkown shape');
    }
  }
}
