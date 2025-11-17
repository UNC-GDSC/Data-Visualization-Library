/**
 * Line Chart Component
 */

import { LineChartConfig, DataSeries } from '../types';
import { CanvasRenderer } from '../utils/canvas';
import { createLinearScale, createPointScale, getNiceTickValues, formatNumber } from '../utils/scales';
import { lightTheme } from '../themes';

export class LineChart {
  private canvas: HTMLCanvasElement;
  private renderer: CanvasRenderer;
  private config: LineChartConfig;
  private series: DataSeries[];

  constructor(
    canvasId: string,
    series: DataSeries[],
    config: Partial<LineChartConfig> = {}
  ) {
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id "${canvasId}" not found`);
    }

    this.canvas = canvas;
    this.renderer = new CanvasRenderer(canvas);
    this.series = series;

    // Default configuration
    this.config = {
      width: config.width || 800,
      height: config.height || 600,
      padding: config.padding || { top: 60, right: 40, bottom: 80, left: 80 },
      theme: config.theme || lightTheme,
      lineWidth: config.lineWidth ?? 2,
      showPoints: config.showPoints ?? true,
      smooth: config.smooth ?? false,
      fillArea: config.fillArea ?? false,
      title: config.title,
      showLegend: config.showLegend ?? true,
      showGrid: config.showGrid ?? true,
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

    // Calculate chart area
    const chartWidth = this.config.width - padding.left - padding.right;
    const chartHeight = this.config.height - padding.top - padding.bottom;

    this.renderLines(chartWidth, chartHeight);

    // Draw legend
    if (this.config.showLegend && this.series.length > 1) {
      this.renderLegend();
    }
  }

  private renderLines(chartWidth: number, chartHeight: number): void {
    const { theme, padding, showGrid, lineWidth, showPoints, smooth, fillArea } = this.config;

    // Flatten all data to find min/max
    const allData = this.series.flatMap((s) => s.data);
    const allXValues = allData.map((d) => (typeof d.x === 'number' ? d.x : 0));
    const allYValues = allData.map((d) => d.y);

    const minX = Math.min(...allXValues);
    const maxX = Math.max(...allXValues);
    const minY = Math.min(...allYValues, 0);
    const maxY = Math.max(...allYValues);

    // Create scales
    const xScale = createLinearScale([minX, maxX], [0, chartWidth]);
    const yScale = createLinearScale([minY, maxY * 1.1], [chartHeight, 0]);

    // Draw grid
    if (showGrid) {
      const yTicks = getNiceTickValues(minY, maxY * 1.1);
      const xTicks = getNiceTickValues(minX, maxX);
      this.renderer.drawGrid(
        padding.left,
        padding.top,
        chartWidth,
        chartHeight,
        theme!.gridColor,
        yTicks.length - 1,
        xTicks.length - 1
      );
    }

    // Draw axes
    this.renderer.drawLine(
      padding.left,
      padding.top + chartHeight,
      padding.left + chartWidth,
      padding.top + chartHeight,
      theme!.textColor,
      2
    );

    this.renderer.drawLine(
      padding.left,
      padding.top,
      padding.left,
      padding.top + chartHeight,
      theme!.textColor,
      2
    );

    // Draw Y-axis labels
    const yTicks = getNiceTickValues(minY, maxY * 1.1);
    yTicks.forEach((tick) => {
      const y = padding.top + yScale(tick);
      this.renderer.drawText(formatNumber(tick), padding.left - 10, y, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.axis,
        fontFamily: theme!.fontFamily,
        align: 'right',
        baseline: 'middle',
      });
    });

    // Draw X-axis labels
    const xTicks = getNiceTickValues(minX, maxX);
    xTicks.forEach((tick) => {
      const x = padding.left + xScale(tick);
      this.renderer.drawText(formatNumber(tick), x, padding.top + chartHeight + 20, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.axis,
        fontFamily: theme!.fontFamily,
        align: 'center',
      });
    });

    // Draw each series
    this.series.forEach((series, seriesIndex) => {
      const color = series.color || theme!.colors[seriesIndex % theme!.colors.length];

      // Convert data to canvas coordinates
      const points = series.data.map((d) => ({
        x: padding.left + xScale(typeof d.x === 'number' ? d.x : 0),
        y: padding.top + yScale(d.y),
      }));

      // Draw filled area
      if (fillArea) {
        const fillPoints = [
          { x: points[0].x, y: padding.top + chartHeight },
          ...points,
          { x: points[points.length - 1].x, y: padding.top + chartHeight },
        ];

        // Create semi-transparent fill color
        const fillColor = this.hexToRgba(color, 0.2);
        this.renderer.drawPath(fillPoints, color, 0, fillColor, smooth!);
      }

      // Draw line
      this.renderer.drawPath(points, color, lineWidth!, undefined, smooth!);

      // Draw points
      if (showPoints) {
        points.forEach((point) => {
          this.renderer.drawCircle(point.x, point.y, 4, color, theme!.backgroundColor, 2);
        });
      }
    });
  }

  private renderLegend(): void {
    const { theme, padding } = this.config;
    const legendX = padding.left;
    const legendY = this.config.height - padding.bottom / 2;
    let currentX = legendX;

    this.series.forEach((series, i) => {
      const color = series.color || theme!.colors[i % theme!.colors.length];

      // Draw color box
      this.renderer.drawRect(currentX, legendY - 6, 12, 12, color);

      // Draw label
      currentX += 18;
      this.renderer.drawText(series.name, currentX, legendY, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.legend,
        fontFamily: theme!.fontFamily,
        baseline: 'middle',
      });

      const textWidth = this.renderer.measureText(
        series.name,
        theme!.fontSize.legend,
        theme!.fontFamily
      ).width;
      currentX += textWidth + 20;
    });
  }

  private hexToRgba(hex: string, alpha: number): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  updateData(newSeries: DataSeries[]): void {
    this.series = newSeries;
    this.render();
  }
}
