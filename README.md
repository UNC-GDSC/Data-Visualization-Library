# 📊 TeachViz - Data Visualization Library

A lightweight, educational data visualization library built with **TypeScript**, **D3.js**, and the **Canvas API**. Perfect for teaching frontend graph rendering and creating beautiful, interactive charts.

## ✨ Features

- 🎯 **Ready-to-use Components**: Bar, Line, Pie, and Scatter charts
- 🎨 **4 Educational Themes**: Light, Dark, Educational, and Pastel presets
- 📱 **Canvas-based Rendering**: High-performance graphics using Canvas API
- 🔧 **TypeScript First**: Full type safety and autocomplete
- 📚 **Educational Focus**: Clean, readable code perfect for learning
- 🎓 **Great for Teaching**: Excellent practice for open-source contribution flow

## 🚀 Quick Start

### Installation

```bash
npm install
npm run build
```

### Run the Demo

```bash
npm run demo
```

Then open your browser to `http://localhost:8080/examples/`

## 📖 Usage Examples

### Bar Chart

```typescript
import { BarChart } from '@teachviz/data-viz-library';

const data = [
  { label: 'Math', value: 85 },
  { label: 'Science', value: 92 },
  { label: 'English', value: 78 },
];

const chart = new BarChart('myCanvas', data, {
  width: 800,
  height: 600,
  title: 'Student Performance',
  showValues: true,
  showGrid: true,
});

chart.render();
```

### Line Chart

```typescript
import { LineChart } from '@teachviz/data-viz-library';

const series = [
  {
    name: 'Class A',
    data: [
      { x: 1, y: 65 },
      { x: 2, y: 72 },
      { x: 3, y: 78 },
    ],
  },
];

const chart = new LineChart('myCanvas', series, {
  width: 800,
  height: 600,
  title: 'Progress Over Time',
  smooth: true,
  fillArea: true,
  showPoints: true,
});

chart.render();
```

### Pie Chart

```typescript
import { PieChart } from '@teachviz/data-viz-library';

const data = [
  { label: 'JavaScript', value: 35 },
  { label: 'Python', value: 25 },
  { label: 'Java', value: 20 },
];

const chart = new PieChart('myCanvas', data, {
  width: 800,
  height: 600,
  title: 'Language Popularity',
  showPercentages: true,
  innerRadius: 60, // Creates a donut chart
});

chart.render();
```

### Scatter Plot

```typescript
import { ScatterPlot } from '@teachviz/data-viz-library';

const series = [
  {
    name: 'Students',
    data: [
      { x: 5, y: 65 },
      { x: 7, y: 72 },
      { x: 8, y: 78 },
    ],
  },
];

const chart = new ScatterPlot('myCanvas', series, {
  width: 800,
  height: 600,
  title: 'Study Hours vs Score',
  showTrendline: true,
  xLabel: 'Hours Studied',
  yLabel: 'Test Score',
});

chart.render();
```

## 🎨 Themes

TeachViz comes with 4 beautiful pre-built themes:

### Using Themes

```typescript
import { BarChart, getTheme } from '@teachviz/data-viz-library';

const chart = new BarChart('myCanvas', data, {
  theme: getTheme('educational'), // 'light' | 'dark' | 'educational' | 'pastel'
});
```

### Available Themes

- **Light**: Clean white background with vibrant colors
- **Dark**: Dark mode with high contrast
- **Educational**: Bright, engaging colors perfect for teaching
- **Pastel**: Soft, muted colors for a gentle look

### Custom Themes

```typescript
import { Theme } from '@teachviz/data-viz-library';

const customTheme: Theme = {
  name: 'custom',
  backgroundColor: '#ffffff',
  textColor: '#333333',
  gridColor: '#e0e0e0',
  colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'],
  fontFamily: 'Arial, sans-serif',
  fontSize: {
    title: 24,
    axis: 12,
    label: 14,
    legend: 12,
  },
};
```

## 📚 API Reference

### BarChartConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `width` | number | 800 | Chart width in pixels |
| `height` | number | 600 | Chart height in pixels |
| `padding` | object | `{top: 60, right: 40, bottom: 80, left: 80}` | Chart padding |
| `theme` | Theme | lightTheme | Visual theme |
| `title` | string | undefined | Chart title |
| `showGrid` | boolean | true | Show grid lines |
| `showValues` | boolean | true | Show values on bars |
| `barPadding` | number | 0.2 | Space between bars (0-1) |
| `horizontal` | boolean | false | Horizontal bar chart |

### LineChartConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `lineWidth` | number | 2 | Line thickness |
| `showPoints` | boolean | true | Show data points |
| `smooth` | boolean | false | Smooth curves |
| `fillArea` | boolean | false | Fill area under line |
| `showLegend` | boolean | true | Show legend |

### PieChartConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `innerRadius` | number | 0 | Inner radius (0 = pie, >0 = donut) |
| `showPercentages` | boolean | true | Show percentages |
| `showLabels` | boolean | true | Show labels |

### ScatterPlotConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `pointRadius` | number | 5 | Point size |
| `showTrendline` | boolean | false | Show linear regression |
| `xLabel` | string | undefined | X-axis label |
| `yLabel` | string | undefined | Y-axis label |

## 🏗️ Project Structure

```
Data-Visualization-Library/
├── src/
│   ├── charts/
│   │   ├── BarChart.ts      # Bar chart component
│   │   ├── LineChart.ts     # Line chart component
│   │   ├── PieChart.ts      # Pie chart component
│   │   └── ScatterPlot.ts   # Scatter plot component
│   ├── themes/
│   │   └── index.ts         # Theme definitions
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   ├── utils/
│   │   ├── canvas.ts        # Canvas rendering utilities
│   │   └── scales.ts        # D3 scale utilities
│   └── index.ts             # Main library export
├── examples/
│   ├── index.html           # Demo page
│   └── demo.js              # Demo application
├── package.json
├── tsconfig.json
└── README.md
```

## 🎓 Educational Use

This library is designed with education in mind:

1. **Clean Code**: Easy to read and understand
2. **TypeScript**: Learn modern type-safe development
3. **Canvas API**: Understand low-level graphics rendering
4. **D3.js Integration**: Learn data-driven transformations
5. **Open Source**: Perfect for learning git workflows and collaboration

## 🤝 Contributing

This project is perfect for learning open-source contribution workflows!

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Build and test (`npm run build`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Ideas for Contributions

- Add new chart types (histogram, area chart, etc.)
- Create more themes
- Add animations
- Improve accessibility
- Add interactive features (tooltips, zooming)
- Write tests
- Improve documentation

## 📝 License

MIT License - feel free to use this in your educational projects!

## 🌟 Features in Detail

### Canvas-based Rendering

Unlike many libraries that use SVG, TeachViz uses the Canvas API for rendering, which provides:
- Better performance for large datasets
- Pixel-perfect control
- Lower memory footprint
- Great learning opportunity for Canvas API

### D3.js Integration

We use D3.js for:
- Data scaling and transformation
- Tick generation
- Statistical calculations (trendlines, etc.)
- Color utilities

This gives you the best of both worlds: D3's powerful data handling with Canvas's rendering performance.

## 🔧 Development

### Build

```bash
npm run build
```

### Watch Mode

```bash
npm run watch
```

### Run Examples

```bash
npm run demo
```

## 📞 Support

For questions, issues, or contributions, please open an issue on GitHub!

---

Built with ❤️ for teaching and learning data visualization
