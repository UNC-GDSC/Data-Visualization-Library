/**
 * Predefined themes for educational dashboards
 */

import { Theme } from '../types';

export const lightTheme: Theme = {
  name: 'light',
  backgroundColor: '#ffffff',
  textColor: '#333333',
  gridColor: '#e0e0e0',
  colors: [
    '#4A90E2', // Blue
    '#E94B3C', // Red
    '#50C878', // Green
    '#F5A623', // Orange
    '#9013FE', // Purple
    '#00C9A7', // Teal
    '#FF6B9D', // Pink
    '#FFC107', // Amber
  ],
  fontFamily: 'system-ui, -apple-system, sans-serif',
  fontSize: {
    title: 20,
    axis: 12,
    label: 14,
    legend: 12,
  },
};

export const darkTheme: Theme = {
  name: 'dark',
  backgroundColor: '#1e1e1e',
  textColor: '#e0e0e0',
  gridColor: '#404040',
  colors: [
    '#5DADE2', // Light Blue
    '#EC7063', // Light Red
    '#58D68D', // Light Green
    '#F8C471', // Light Orange
    '#AF7AC5', // Light Purple
    '#48C9B0', // Light Teal
    '#F1948A', // Light Pink
    '#F9E79F', // Light Yellow
  ],
  fontFamily: 'system-ui, -apple-system, sans-serif',
  fontSize: {
    title: 20,
    axis: 12,
    label: 14,
    legend: 12,
  },
};

export const educationalTheme: Theme = {
  name: 'educational',
  backgroundColor: '#f8f9fa',
  textColor: '#2c3e50',
  gridColor: '#bdc3c7',
  colors: [
    '#3498db', // Bright Blue
    '#e74c3c', // Bright Red
    '#2ecc71', // Bright Green
    '#f39c12', // Bright Orange
    '#9b59b6', // Bright Purple
    '#1abc9c', // Turquoise
    '#e67e22', // Carrot
    '#34495e', // Navy
  ],
  fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  fontSize: {
    title: 22,
    axis: 13,
    label: 15,
    legend: 13,
  },
};

export const pastelTheme: Theme = {
  name: 'pastel',
  backgroundColor: '#fefefe',
  textColor: '#5a5a5a',
  gridColor: '#e8e8e8',
  colors: [
    '#AEC6CF', // Pastel Blue
    '#FFB7B2', // Pastel Red
    '#B2E0B2', // Pastel Green
    '#FFD4A3', // Pastel Orange
    '#D4AAFF', // Pastel Purple
    '#B2E0E0', // Pastel Cyan
    '#FFCCDE', // Pastel Pink
    '#FFF4A3', // Pastel Yellow
  ],
  fontFamily: 'Georgia, "Times New Roman", serif',
  fontSize: {
    title: 20,
    axis: 12,
    label: 14,
    legend: 12,
  },
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
  educational: educationalTheme,
  pastel: pastelTheme,
};

export type ThemeName = keyof typeof themes;

export function getTheme(name: ThemeName): Theme {
  return themes[name];
}
