/**
 * TeachViz - A lightweight data visualization library for teaching
 * Built with TypeScript, D3.js, and Canvas API
 */

// Export chart components
export { BarChart } from './charts/BarChart';
export { LineChart } from './charts/LineChart';
export { PieChart } from './charts/PieChart';
export { ScatterPlot } from './charts/ScatterPlot';

// Export types
export type {
  DataPoint,
  DataSeries,
  ChartConfig,
  Theme,
  BarChartConfig,
  LineChartConfig,
  PieChartConfig,
  ScatterPlotConfig,
  ChartType,
} from './types';

// Export themes
export {
  lightTheme,
  darkTheme,
  educationalTheme,
  pastelTheme,
  themes,
  getTheme,
  type ThemeName,
} from './themes';

// Export utilities
export { CanvasRenderer } from './utils/canvas';
export {
  createLinearScale,
  createBandScale,
  createPointScale,
  getNiceTickValues,
  formatNumber,
  calculateTrendline,
} from './utils/scales';
