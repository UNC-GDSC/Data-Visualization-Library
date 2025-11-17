/**
 * Canvas rendering utilities
 */

import { Theme } from '../types';

export class CanvasRenderer {
  private ctx: CanvasRenderingContext2D;
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = ctx;
  }

  clear(backgroundColor: string): void {
    this.ctx.fillStyle = backgroundColor;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawText(
    text: string,
    x: number,
    y: number,
    options: {
      color?: string;
      fontSize?: number;
      fontFamily?: string;
      align?: CanvasTextAlign;
      baseline?: CanvasTextBaseline;
      bold?: boolean;
    } = {}
  ): void {
    const {
      color = '#000',
      fontSize = 12,
      fontFamily = 'sans-serif',
      align = 'left',
      baseline = 'alphabetic',
      bold = false,
    } = options;

    this.ctx.fillStyle = color;
    this.ctx.font = `${bold ? 'bold ' : ''}${fontSize}px ${fontFamily}`;
    this.ctx.textAlign = align;
    this.ctx.textBaseline = baseline;
    this.ctx.fillText(text, x, y);
  }

  drawLine(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: string = '#000',
    width: number = 1
  ): void {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.stroke();
  }

  drawRect(
    x: number,
    y: number,
    width: number,
    height: number,
    fill: string,
    stroke?: string,
    strokeWidth: number = 1
  ): void {
    this.ctx.fillStyle = fill;
    this.ctx.fillRect(x, y, width, height);

    if (stroke) {
      this.ctx.strokeStyle = stroke;
      this.ctx.lineWidth = strokeWidth;
      this.ctx.strokeRect(x, y, width, height);
    }
  }

  drawCircle(
    x: number,
    y: number,
    radius: number,
    fill: string,
    stroke?: string,
    strokeWidth: number = 1
  ): void {
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, Math.PI * 2);
    this.ctx.fillStyle = fill;
    this.ctx.fill();

    if (stroke) {
      this.ctx.strokeStyle = stroke;
      this.ctx.lineWidth = strokeWidth;
      this.ctx.stroke();
    }
  }

  drawPath(
    points: Array<{ x: number; y: number }>,
    stroke: string,
    width: number = 2,
    fill?: string,
    smooth: boolean = false
  ): void {
    if (points.length === 0) return;

    this.ctx.beginPath();
    this.ctx.moveTo(points[0].x, points[0].y);

    if (smooth && points.length > 2) {
      // Simple curve smoothing using quadratic curves
      for (let i = 1; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        this.ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      const last = points[points.length - 1];
      this.ctx.lineTo(last.x, last.y);
    } else {
      for (let i = 1; i < points.length; i++) {
        this.ctx.lineTo(points[i].x, points[i].y);
      }
    }

    if (fill) {
      this.ctx.fillStyle = fill;
      this.ctx.fill();
    }

    this.ctx.strokeStyle = stroke;
    this.ctx.lineWidth = width;
    this.ctx.stroke();
  }

  drawGrid(
    startX: number,
    startY: number,
    width: number,
    height: number,
    gridColor: string,
    horizontalLines: number = 5,
    verticalLines: number = 5
  ): void {
    this.ctx.strokeStyle = gridColor;
    this.ctx.lineWidth = 1;
    this.ctx.setLineDash([5, 5]);

    // Horizontal lines
    for (let i = 0; i <= horizontalLines; i++) {
      const y = startY + (height / horizontalLines) * i;
      this.ctx.beginPath();
      this.ctx.moveTo(startX, y);
      this.ctx.lineTo(startX + width, y);
      this.ctx.stroke();
    }

    // Vertical lines
    for (let i = 0; i <= verticalLines; i++) {
      const x = startX + (width / verticalLines) * i;
      this.ctx.beginPath();
      this.ctx.moveTo(x, startY);
      this.ctx.lineTo(x, startY + height);
      this.ctx.stroke();
    }

    this.ctx.setLineDash([]);
  }

  measureText(text: string, fontSize: number, fontFamily: string): TextMetrics {
    this.ctx.font = `${fontSize}px ${fontFamily}`;
    return this.ctx.measureText(text);
  }

  save(): void {
    this.ctx.save();
  }

  restore(): void {
    this.ctx.restore();
  }
}
