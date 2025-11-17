/**
 * Pie Chart Component
 */

import { PieChartConfig, DataPoint } from '../types';
import { CanvasRenderer } from '../utils/canvas';
import { lightTheme } from '../themes';

export class PieChart {
  private canvas: HTMLCanvasElement;
  private renderer: CanvasRenderer;
  private config: PieChartConfig;
  private data: DataPoint[];

  constructor(
    canvasId: string,
    data: DataPoint[],
    config: Partial<PieChartConfig> = {}
  ) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id "${canvasId}" not found`);
    }

    this.canvas = canvas;
    this.renderer = new CanvasRenderer(canvas);
    this.data = data;

    // Default configuration
    this.config = {
      width: config.width || 800,
      height: config.height || 600,
      padding: config.padding || { top: 60, right: 40, bottom: 60, left: 40 },
      theme: config.theme || lightTheme,
      innerRadius: config.innerRadius ?? 0, // 0 for pie, > 0 for donut
      showPercentages: config.showPercentages ?? true,
      showLabels: config.showLabels ?? true,
      title: config.title,
      showLegend: config.showLegend ?? true,
      showGrid: config.showGrid ?? false,
      animated: config.animated ?? false,
    };

    // Set canvas dimensions
    this.canvas.width = this.config.width;
    this.canvas.height = this.config.height;
  }

  render(): void {
    const { theme, padding, title } = this.config;

    // Clear canvas
    this.renderer.clear(theme!.backgroundColor);

    // Draw title
    if (title) {
      this.renderer.drawText(title, this.config.width / 2, padding.top / 2, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.title,
        fontFamily: theme!.fontFamily,
        align: 'center',
        baseline: 'middle',
        bold: true,
      });
    }

    this.renderPie();

    // Draw legend
    if (this.config.showLegend) {
      this.renderLegend();
    }
  }

  private renderPie(): void {
    const { theme, padding, innerRadius, showPercentages, showLabels } = this.config;

    // Calculate center and radius
    const centerX = this.config.width / 2;
    const centerY = (this.config.height + padding.top - padding.bottom) / 2;
    const radius = Math.min(
      (this.config.width - padding.left - padding.right) / 2,
      (this.config.height - padding.top - padding.bottom) / 2
    ) * 0.7;

    // Calculate total
    const total = this.data.reduce((sum, d) => sum + d.value, 0);

    // Draw slices
    let currentAngle = -Math.PI / 2; // Start at top

    this.data.forEach((point, i) => {
      const sliceAngle = (point.value / total) * Math.PI * 2;
      const color = point.color || theme!.colors[i % theme!.colors.length];

      // Draw slice
      this.drawSlice(
        centerX,
        centerY,
        radius,
        innerRadius!,
        currentAngle,
        currentAngle + sliceAngle,
        color
      );

      // Draw label
      if (showLabels) {
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelRadius = innerRadius! > 0
          ? (radius + innerRadius!) / 2
          : radius * 0.7;
        const labelX = centerX + Math.cos(labelAngle) * labelRadius;
        const labelY = centerY + Math.sin(labelAngle) * labelRadius;

        const percentage = ((point.value / total) * 100).toFixed(1);
        const label = showPercentages ? `${percentage}%` : point.label;

        this.renderer.drawText(label, labelX, labelY, {
          color: this.getContrastColor(color),
          fontSize: theme!.fontSize.label,
          fontFamily: theme!.fontFamily,
          align: 'center',
          baseline: 'middle',
          bold: true,
        });
      }

      currentAngle += sliceAngle;
    });
  }

  private drawSlice(
    centerX: number,
    centerY: number,
    radius: number,
    innerRadius: number,
    startAngle: number,
    endAngle: number,
    color: string
  ): void {
    this.renderer.save();

    const ctx = (this.renderer as any).ctx;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);

    if (innerRadius > 0) {
      // Donut chart
      ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
    } else {
      // Pie chart
      ctx.lineTo(centerX, centerY);
    }

    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    // Add stroke
    ctx.strokeStyle = this.config.theme!.backgroundColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    this.renderer.restore();
  }

  private renderLegend(): void {
    const { theme, padding } = this.config;
    const legendX = padding.left + 20;
    let legendY = padding.top + 60;
    const lineHeight = 25;

    this.data.forEach((point, i) => {
      const color = point.color || theme!.colors[i % theme!.colors.length];

      // Draw color box
      this.renderer.drawRect(legendX, legendY - 10, 15, 15, color);

      // Draw label
      this.renderer.drawText(point.label, legendX + 22, legendY, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.legend,
        fontFamily: theme!.fontFamily,
        baseline: 'middle',
      });

      legendY += lineHeight;
    });
  }

  private getContrastColor(hexColor: string): string {
    // Convert hex to RGB
    const r = parseInt(hexColor.slice(1, 3), 16);
    const g = parseInt(hexColor.slice(3, 5), 16);
    const b = parseInt(hexColor.slice(5, 7), 16);

    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Return white or black based on luminance
    return luminance > 0.5 ? '#000000' : '#ffffff';
  }

  updateData(newData: DataPoint[]): void {
    this.data = newData;
    this.render();
  }
}
