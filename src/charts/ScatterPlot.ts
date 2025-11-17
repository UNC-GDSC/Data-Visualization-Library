/**
 * Scatter Plot Component
 */

import { ScatterPlotConfig, DataSeries } from '../types';
import { CanvasRenderer } from '../utils/canvas';
import { createLinearScale, getNiceTickValues, formatNumber, calculateTrendline } from '../utils/scales';
import { lightTheme } from '../themes';

export class ScatterPlot {
  private canvas: HTMLCanvasElement;
  private renderer: CanvasRenderer;
  private config: ScatterPlotConfig;
  private series: DataSeries[];

  constructor(
    canvasId: string,
    series: DataSeries[],
    config: Partial<ScatterPlotConfig> = {}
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
      pointRadius: config.pointRadius ?? 5,
      showTrendline: config.showTrendline ?? false,
      xLabel: config.xLabel,
      yLabel: config.yLabel,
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

    this.renderScatter(chartWidth, chartHeight);

    // Draw legend
    if (this.config.showLegend && this.series.length > 1) {
      this.renderLegend();
    }
  }

  private renderScatter(chartWidth: number, chartHeight: number): void {
    const { theme, padding, showGrid, pointRadius, showTrendline, xLabel, yLabel } = this.config;

    // Flatten all data to find min/max
    const allData = this.series.flatMap((s) => s.data);
    const allXValues = allData.map((d) => (typeof d.x === 'number' ? d.x : 0));
    const allYValues = allData.map((d) => d.y);

    const minX = Math.min(...allXValues);
    const maxX = Math.max(...allXValues);
    const minY = Math.min(...allYValues);
    const maxY = Math.max(...allYValues);

    // Add some padding to the scales
    const xPadding = (maxX - minX) * 0.1;
    const yPadding = (maxY - minY) * 0.1;

    // Create scales
    const xScale = createLinearScale(
      [minX - xPadding, maxX + xPadding],
      [0, chartWidth]
    );
    const yScale = createLinearScale(
      [minY - yPadding, maxY + yPadding],
      [chartHeight, 0]
    );

    // Draw grid
    if (showGrid) {
      const yTicks = getNiceTickValues(minY - yPadding, maxY + yPadding);
      const xTicks = getNiceTickValues(minX - xPadding, maxX + xPadding);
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
    const yTicks = getNiceTickValues(minY - yPadding, maxY + yPadding);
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
    const xTicks = getNiceTickValues(minX - xPadding, maxX + xPadding);
    xTicks.forEach((tick) => {
      const x = padding.left + xScale(tick);
      this.renderer.drawText(formatNumber(tick), x, padding.top + chartHeight + 20, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.axis,
        fontFamily: theme!.fontFamily,
        align: 'center',
      });
    });

    // Draw axis labels
    if (xLabel) {
      this.renderer.drawText(
        xLabel,
        padding.left + chartWidth / 2,
        this.config.height - padding.bottom / 3,
        {
          color: theme!.textColor,
          fontSize: theme!.fontSize.label,
          fontFamily: theme!.fontFamily,
          align: 'center',
          bold: true,
        }
      );
    }

    if (yLabel) {
      this.renderer.save();
      const ctx = (this.renderer as any).ctx;
      ctx.translate(padding.left / 3, padding.top + chartHeight / 2);
      ctx.rotate(-Math.PI / 2);
      this.renderer.drawText(yLabel, 0, 0, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.label,
        fontFamily: theme!.fontFamily,
        align: 'center',
        bold: true,
      });
      this.renderer.restore();
    }

    // Draw each series
    this.series.forEach((series, seriesIndex) => {
      const color = series.color || theme!.colors[seriesIndex % theme!.colors.length];

      // Convert data to numbers for trendline calculation
      const numericData = series.data.map((d) => ({
        x: typeof d.x === 'number' ? d.x : 0,
        y: d.y,
      }));

      // Draw trendline if requested
      if (showTrendline && numericData.length > 1) {
        const { slope, intercept } = calculateTrendline(numericData);

        const x1 = minX - xPadding;
        const y1 = slope * x1 + intercept;
        const x2 = maxX + xPadding;
        const y2 = slope * x2 + intercept;

        this.renderer.drawLine(
          padding.left + xScale(x1),
          padding.top + yScale(y1),
          padding.left + xScale(x2),
          padding.top + yScale(y2),
          this.hexToRgba(color, 0.5),
          2
        );
      }

      // Draw points
      numericData.forEach((point) => {
        const x = padding.left + xScale(point.x);
        const y = padding.top + yScale(point.y);

        this.renderer.drawCircle(
          x,
          y,
          pointRadius!,
          color,
          theme!.backgroundColor,
          2
        );
      });
    });
  }

  private renderLegend(): void {
    const { theme, padding } = this.config;
    const legendX = padding.left;
    const legendY = this.config.height - padding.bottom / 2;
    let currentX = legendX;

    this.series.forEach((series, i) => {
      const color = series.color || theme!.colors[i % theme!.colors.length];

      // Draw color circle
      this.renderer.drawCircle(currentX + 6, legendY, 6, color);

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
