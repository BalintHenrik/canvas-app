type ShapeType = 'circle' | 'square' | 'rectangle' | 'triangle';
type Bounds = { x: number; y: number; width: number; height: number };

interface Drawable {
  draw(ctx: CanvasRenderingContext2D): void;
  getBounds(): Bounds;
}

type Point = {
  x: number;
  y: number;
};

export abstract class Shape implements Drawable {
  name: ShapeType;
  color: string = 'white';
  coord: Point;

  constructor(coord: Point, name: ShapeType, color: string = 'white') {
    this.coord = coord;
    this.name = name;
    this.color = color;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    ctx.beginPath();
    this.drawPath(ctx);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = this.color;
    ctx.fill();
  }

  abstract drawPath(ctx: CanvasRenderingContext2D): void;
  abstract getBounds(): Bounds;
}

class Circle extends Shape {
  radius: number;

  constructor(coord: Point, radius: number, color?: string) {
    super(coord, 'circle', color);
    this.radius = radius;
  }

  drawPath(ctx: CanvasRenderingContext2D): void {
    ctx.arc(this.coord.x, this.coord.y, this.radius, 0, Math.PI * 2);
  }

  getBounds(): Bounds {
    return {
      x: this.coord.x - this.radius,
      y: this.coord.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2,
    };
  }
}

class Square extends Shape {
  sideLength: number;

  constructor(coord: Point, sideLength: number, color?: string) {
    super(coord, 'square', color);
    this.sideLength = sideLength;
  }

  drawPath(ctx: CanvasRenderingContext2D): void {
    ctx.rect(this.coord.x, this.coord.y, this.sideLength, this.sideLength);
  }

  getBounds(): Bounds {
    return {
      x: this.coord.x,
      y: this.coord.y,
      width: this.sideLength,
      height: this.sideLength,
    };
  }
}

class Rectangle extends Shape {
  length: number;
  width: number;

  constructor(coord: Point, length: number, width: number, color?: string) {
    super(coord, 'rectangle', color);
    this.length = length;
    this.width = width;
  }

  drawPath(ctx: CanvasRenderingContext2D): void {
    ctx.rect(this.coord.x, this.coord.y, this.length, this.width);
  }

  getBounds(): Bounds {
    return {
      x: this.coord.x,
      y: this.coord.y,
      width: this.length,
      height: this.width,
    };
  }
}

class Triangle extends Shape {
  sideLength: number;

  constructor(coord: Point, sideLength: number, color?: string) {
    super(coord, 'triangle', color);
    this.sideLength = sideLength;
  }

  drawPath(ctx: CanvasRenderingContext2D): void {
    const height = (Math.sqrt(3) / 2) * this.sideLength;

    ctx.moveTo(this.coord.x, this.coord.y);
    ctx.lineTo(this.coord.x - this.sideLength / 2, this.coord.y + height);
    ctx.lineTo(this.coord.x + this.sideLength / 2, this.coord.y + height);
  }

  getBounds(): Bounds {
    return {
      x: this.coord.x - this.sideLength / 2,
      y: this.coord.y,
      width: this.sideLength,
      height: (Math.sqrt(3) / 2) * this.sideLength,
    };
  }
}

export class ShapeFactory {
  static create(type: string, x: number, y: number, size: number, color?: string): Shape & Drawable {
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
