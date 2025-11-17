# Contributing to TeachViz

Thank you for your interest in contributing to TeachViz! This document provides guidelines and instructions for contributing.

## Getting Started

1. **Fork the repository**
   - Click the "Fork" button on GitHub
   - Clone your fork: `git clone https://github.com/YOUR_USERNAME/Data-Visualization-Library.git`

2. **Set up your development environment**
   ```bash
   cd Data-Visualization-Library
   npm install
   ```

3. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Building the Project

```bash
npm run build
```

This compiles TypeScript files from `src/` to `dist/`.

### Watch Mode

For active development:

```bash
npm run watch
```

### Testing Your Changes

1. Build the project
2. Run the demo server:
   ```bash
   npm run demo
   ```
3. Open `http://localhost:8080/examples/` in your browser

## Code Style Guidelines

### TypeScript

- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions focused and single-purpose
- Use TypeScript types instead of `any`

```typescript
/**
 * Creates a new bar chart
 * @param canvasId - The ID of the canvas element
 * @param data - Array of data points
 * @param config - Chart configuration options
 */
constructor(canvasId: string, data: DataPoint[], config: Partial<BarChartConfig> = {}) {
  // Implementation
}
```

### File Organization

- Chart components go in `src/charts/`
- Shared utilities go in `src/utils/`
- Types and interfaces go in `src/types/`
- Themes go in `src/themes/`

## Contribution Ideas

### Beginner-Friendly

- Add new color themes
- Improve documentation
- Add code examples
- Fix typos

### Intermediate

- Add new chart types (histogram, area chart, box plot)
- Implement tooltips on hover
- Add chart animations
- Improve accessibility (ARIA labels, keyboard navigation)

### Advanced

- Add interactive features (zoom, pan)
- Implement real-time data updates
- Add WebGL renderer for large datasets
- Create a React/Vue wrapper

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Test your changes**
   - Build the project without errors
   - Test in the demo page
   - Ensure existing functionality still works

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add feature: description of your changes"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Go to the original repository on GitHub
   - Click "New Pull Request"
   - Select your fork and branch
   - Fill out the PR template with:
     - What changes you made
     - Why you made them
     - How to test them

## PR Title Format

Use conventional commits format:

- `feat: Add histogram chart component`
- `fix: Correct pie chart percentage calculation`
- `docs: Update README with new examples`
- `style: Format code with prettier`
- `refactor: Simplify scale calculation logic`
- `test: Add unit tests for BarChart`

## Code Review Process

- Maintainers will review your PR
- Address any requested changes
- Once approved, your PR will be merged!

## Adding a New Chart Type

Here's a template for adding a new chart:

```typescript
import { ChartConfig, DataPoint } from '../types';
import { CanvasRenderer } from '../utils/canvas';
import { lightTheme } from '../themes';

export interface MyChartConfig extends ChartConfig {
  // Add chart-specific config options
  customOption?: boolean;
}

export class MyChart {
  private canvas: HTMLCanvasElement;
  private renderer: CanvasRenderer;
  private config: MyChartConfig;
  private data: DataPoint[];

  constructor(
    canvasId: string,
    data: DataPoint[],
    config: Partial<MyChartConfig> = {}
  ) {
    // Initialize canvas and renderer
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id "${canvasId}" not found`);
    }

    this.canvas = canvas;
    this.renderer = new CanvasRenderer(canvas);
    this.data = data;

    // Set default config
    this.config = {
      width: config.width || 800,
      height: config.height || 600,
      padding: config.padding || { top: 60, right: 40, bottom: 80, left: 80 },
      theme: config.theme || lightTheme,
      customOption: config.customOption ?? true,
      title: config.title,
      showLegend: config.showLegend ?? false,
      showGrid: config.showGrid ?? true,
    };

    this.canvas.width = this.config.width;
    this.canvas.height = this.config.height;
  }

  render(): void {
    // Clear canvas
    this.renderer.clear(this.config.theme!.backgroundColor);

    // Draw title if present
    if (this.config.title) {
      this.renderer.drawText(
        this.config.title,
        this.config.width / 2,
        this.config.padding.top / 2,
        {
          color: this.config.theme!.textColor,
          fontSize: this.config.theme!.fontSize.title,
          fontFamily: this.config.theme!.fontFamily,
          align: 'center',
          baseline: 'middle',
          bold: true,
        }
      );
    }

    // Implement your chart rendering logic here
  }

  updateData(newData: DataPoint[]): void {
    this.data = newData;
    this.render();
  }
}
```

Don't forget to:
1. Export your chart in `src/index.ts`
2. Add an example in `examples/demo.js`
3. Update the README
4. Add your config interface to `src/types/index.ts`

## Questions?

Feel free to open an issue for:
- Questions about the codebase
- Suggestions for improvements
- Bug reports
- Feature requests

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make TeachViz better! 🎉
