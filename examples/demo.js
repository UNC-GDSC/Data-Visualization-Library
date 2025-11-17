/**
 * Demo application for TeachViz library
 * This file demonstrates how to use the library
 */

import { BarChart, LineChart, PieChart, ScatterPlot, getTheme } from '../dist/index.js';

// Sample data for demonstrations
const barData = [
  { label: 'Math', value: 85 },
  { label: 'Science', value: 92 },
  { label: 'English', value: 78 },
  { label: 'History', value: 88 },
  { label: 'Art', value: 95 },
];

const lineData = [
  {
    name: 'Class A',
    data: [
      { x: 1, y: 65 },
      { x: 2, y: 72 },
      { x: 3, y: 78 },
      { x: 4, y: 85 },
      { x: 5, y: 90 },
      { x: 6, y: 88 },
    ],
  },
  {
    name: 'Class B',
    data: [
      { x: 1, y: 70 },
      { x: 2, y: 68 },
      { x: 3, y: 75 },
      { x: 4, y: 80 },
      { x: 5, y: 85 },
      { x: 6, y: 92 },
    ],
  },
];

const pieData = [
  { label: 'JavaScript', value: 35 },
  { label: 'Python', value: 25 },
  { label: 'Java', value: 20 },
  { label: 'C++', value: 12 },
  { label: 'Other', value: 8 },
];

const scatterData = [
  {
    name: 'Students',
    data: [
      { x: 5, y: 65 },
      { x: 7, y: 72 },
      { x: 8, y: 78 },
      { x: 6, y: 68 },
      { x: 9, y: 85 },
      { x: 10, y: 90 },
      { x: 4, y: 60 },
      { x: 8.5, y: 82 },
      { x: 7.5, y: 75 },
      { x: 9.5, y: 88 },
      { x: 6.5, y: 70 },
      { x: 5.5, y: 67 },
    ],
  },
];

// Chart instances
let barChart;
let lineChart;
let pieChart;
let scatterPlot;
let currentTheme = 'light';

// Initialize charts
function initCharts(themeName = 'light') {
  const theme = getTheme(themeName);

  // Bar Chart
  barChart = new BarChart('barChart', barData, {
    width: 700,
    height: 450,
    theme: theme,
    title: 'Student Performance by Subject',
    showGrid: true,
    showValues: true,
  });
  barChart.render();

  // Line Chart
  lineChart = new LineChart('lineChart', lineData, {
    width: 700,
    height: 450,
    theme: theme,
    title: 'Progress Over Semester',
    showGrid: true,
    showPoints: true,
    smooth: true,
    fillArea: true,
  });
  lineChart.render();

  // Pie Chart
  pieChart = new PieChart('pieChart', pieData, {
    width: 700,
    height: 450,
    theme: theme,
    title: 'Programming Language Popularity',
    showPercentages: true,
    showLabels: true,
  });
  pieChart.render();

  // Scatter Plot
  scatterPlot = new ScatterPlot('scatterPlot', scatterData, {
    width: 700,
    height: 450,
    theme: theme,
    title: 'Study Hours vs Test Score',
    showGrid: true,
    showTrendline: true,
    xLabel: 'Hours Studied',
    yLabel: 'Test Score',
    showLegend: false,
  });
  scatterPlot.render();
}

// Change theme function
window.changeTheme = function(themeName) {
  currentTheme = themeName;

  // Update button states
  document.querySelectorAll('.theme-buttons button').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(`btn-${themeName}`).classList.add('active');

  // Reinitialize charts with new theme
  initCharts(themeName);
};

// Initialize with default theme
initCharts();
