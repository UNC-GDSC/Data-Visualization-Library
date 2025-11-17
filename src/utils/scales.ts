/**
 * Scale utilities using D3
 */

import * as d3 from 'd3';

export function createLinearScale(
  domain: [number, number],
  range: [number, number]
): d3.ScaleLinear<number, number> {
  return d3.scaleLinear().domain(domain).range(range);
}

export function createBandScale(
  domain: string[],
  range: [number, number],
  padding: number = 0.1
): d3.ScaleBand<string> {
  return d3.scaleBand().domain(domain).range(range).padding(padding);
}

export function createPointScale(
  domain: string[],
  range: [number, number]
): d3.ScalePoint<string> {
  return d3.scalePoint().domain(domain).range(range);
}

export function getNiceTickValues(
  min: number,
  max: number,
  count: number = 5
): number[] {
  const scale = d3.scaleLinear().domain([min, max]).nice();
  return scale.ticks(count);
}

export function formatNumber(value: number): string {
  if (Math.abs(value) >= 1e6) {
    return (value / 1e6).toFixed(1) + 'M';
  } else if (Math.abs(value) >= 1e3) {
    return (value / 1e3).toFixed(1) + 'K';
  }
  return value.toFixed(0);
}

export function calculateTrendline(
  data: Array<{ x: number; y: number }>
): { slope: number; intercept: number } {
  const n = data.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (const point of data) {
    sumX += point.x;
    sumY += point.y;
    sumXY += point.x * point.y;
    sumXX += point.x * point.x;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}
