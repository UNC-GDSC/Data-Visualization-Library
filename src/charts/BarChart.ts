/**
 * Bar Chart Component
 */

import { BarChartConfig, DataPoint } from '../types';
import { CanvasRenderer } from '../utils/canvas';
import { createBandScale, createLinearScale, getNiceTickValues, formatNumber } from '../utils/scales';
import { lightTheme } from '../themes';

export class BarChart {
  private canvas: HTMLCanvasElement;
  private renderer: CanvasRenderer;
  private config: BarChartConfig;
  private data: DataPoint[];

  constructor(
    canvasId: string,
    data: DataPoint[],
    config: Partial<BarChartConfig> = {}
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
      padding: config.padding || { top: 60, right: 40, bottom: 80, left: 80 },
      theme: config.theme || lightTheme,
      barPadding: config.barPadding ?? 0.2,
      showValues: config.showValues ?? true,
      horizontal: config.horizontal ?? false,
      title: config.title,
      showLegend: config.showLegend ?? false,
      showGrid: config.showGrid ?? true,
      animated: config.animated ?? false,
    };

    // Set canvas dimensions
    this.canvas.width = this.config.width;
    this.canvas.height = this.config.height;
  }

  render(): void {
    const { theme, padding, showGrid, title } = this.config;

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

    if (this.config.horizontal) {
      this.renderHorizontalBars(chartWidth, chartHeight);
    } else {
      this.renderVerticalBars(chartWidth, chartHeight);
    }
  }

  private renderVerticalBars(chartWidth: number, chartHeight: number): void {
    const { theme, padding, showGrid, showValues, barPadding } = this.config;

    // Create scales
    const xScale = createBandScale(
      this.data.map((d) => d.label),
      [0, chartWidth],
      barPadding!
    );

    const maxValue = Math.max(...this.data.map((d) => d.value));
    const yScale = createLinearScale([0, maxValue * 1.1], [chartHeight, 0]);

    // Draw grid
    if (showGrid) {
      const ticks = getNiceTickValues(0, maxValue * 1.1);
      this.renderer.drawGrid(
        padding.left,
        padding.top,
        chartWidth,
        chartHeight,
        theme!.gridColor,
        ticks.length - 1,
        0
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
    const ticks = getNiceTickValues(0, maxValue * 1.1);
    ticks.forEach((tick) => {
      const y = padding.top + yScale(tick);
      this.renderer.drawText(formatNumber(tick), padding.left - 10, y, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.axis,
        fontFamily: theme!.fontFamily,
        align: 'right',
        baseline: 'middle',
      });
    });

    // Draw bars
    this.data.forEach((point, i) => {
      const x = padding.left + (xScale(point.label) || 0);
      const barWidth = xScale.bandwidth();
      const barHeight = chartHeight - yScale(point.value);
      const y = padding.top + yScale(point.value);

      const color = point.color || theme!.colors[i % theme!.colors.length];

      this.renderer.drawRect(x, y, barWidth, barHeight, color);

      // Draw X-axis label
      this.renderer.drawText(
        point.label,
        x + barWidth / 2,
        padding.top + chartHeight + 20,
        {
          color: theme!.textColor,
          fontSize: theme!.fontSize.label,
          fontFamily: theme!.fontFamily,
          align: 'center',
        }
      );

      // Draw value on top of bar
      if (showValues) {
        this.renderer.drawText(
          formatNumber(point.value),
          x + barWidth / 2,
          y - 5,
          {
            color: theme!.textColor,
            fontSize: theme!.fontSize.label,
            fontFamily: theme!.fontFamily,
            align: 'center',
            baseline: 'bottom',
          }
        );
      }
    });
  }

  private renderHorizontalBars(chartWidth: number, chartHeight: number): void {
    const { theme, padding, showGrid, showValues, barPadding } = this.config;

    // Create scales
    const yScale = createBandScale(
      this.data.map((d) => d.label),
      [0, chartHeight],
      barPadding!
    );

    const maxValue = Math.max(...this.data.map((d) => d.value));
    const xScale = createLinearScale([0, maxValue * 1.1], [0, chartWidth]);

    // Draw grid
    if (showGrid) {
      const ticks = getNiceTickValues(0, maxValue * 1.1);
      this.renderer.drawGrid(
        padding.left,
        padding.top,
        chartWidth,
        chartHeight,
        theme!.gridColor,
        0,
        ticks.length - 1
      );
    }

    // Draw axes
    this.renderer.drawLine(
      padding.left,
      padding.top,
      padding.left,
      padding.top + chartHeight,
      theme!.textColor,
      2
    );

    this.renderer.drawLine(
      padding.left,
      padding.top + chartHeight,
      padding.left + chartWidth,
      padding.top + chartHeight,
      theme!.textColor,
      2
    );

    // Draw X-axis labels
    const ticks = getNiceTickValues(0, maxValue * 1.1);
    ticks.forEach((tick) => {
      const x = padding.left + xScale(tick);
      this.renderer.drawText(formatNumber(tick), x, padding.top + chartHeight + 20, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.axis,
        fontFamily: theme!.fontFamily,
        align: 'center',
      });
    });

    // Draw bars
    this.data.forEach((point, i) => {
      const y = padding.top + (yScale(point.label) || 0);
      const barHeight = yScale.bandwidth();
      const barWidth = xScale(point.value);
      const x = padding.left;

      const color = point.color || theme!.colors[i % theme!.colors.length];

      this.renderer.drawRect(x, y, barWidth, barHeight, color);

      // Draw Y-axis label
      this.renderer.drawText(point.label, padding.left - 10, y + barHeight / 2, {
        color: theme!.textColor,
        fontSize: theme!.fontSize.label,
        fontFamily: theme!.fontFamily,
        align: 'right',
        baseline: 'middle',
      });

      // Draw value at end of bar
      if (showValues) {
        this.renderer.drawText(
          formatNumber(point.value),
          x + barWidth + 5,
          y + barHeight / 2,
          {
            color: theme!.textColor,
            fontSize: theme!.fontSize.label,
            fontFamily: theme!.fontFamily,
            align: 'left',
            baseline: 'middle',
          }
        );
      }
    });
  }

  updateData(newData: DataPoint[]): void {
    this.data = newData;
    this.render();
  }
}
