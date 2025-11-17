/**
 * Core type definitions for the data visualization library
 */

export interface DataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface DataSeries {
  name: string;
  data: Array<{ x: number | string; y: number }>;
  color?: string;
}

export interface ChartConfig {
  width: number;
  height: number;
  padding: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  theme?: Theme;
  title?: string;
  showLegend?: boolean;
  showGrid?: boolean;
  animated?: boolean;
}

export interface Theme {
  name: string;
  backgroundColor: string;
  textColor: string;
  gridColor: string;
  colors: string[];
  fontFamily: string;
  fontSize: {
    title: number;
    axis: number;
    label: number;
    legend: number;
  };
}

export interface BarChartConfig extends ChartConfig {
  barPadding?: number;
  showValues?: boolean;
  horizontal?: boolean;
}

export interface LineChartConfig extends ChartConfig {
  lineWidth?: number;
  showPoints?: boolean;
  smooth?: boolean;
  fillArea?: boolean;
}

export interface PieChartConfig extends ChartConfig {
  innerRadius?: number; // For donut charts
  showPercentages?: boolean;
  showLabels?: boolean;
}

export interface ScatterPlotConfig extends ChartConfig {
  pointRadius?: number;
  showTrendline?: boolean;
  xLabel?: string;
  yLabel?: string;
}

export type ChartType = 'bar' | 'line' | 'pie' | 'scatter';
