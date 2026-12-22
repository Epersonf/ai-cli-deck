interface SparklineProps {
  values: readonly number[];
  max: number;
  label: string;
  width?: number;
  height?: number;
}

/** A tiny line chart of recent readings, scaled to `max`. */
export function Sparkline({ values, max, label, width = 160, height = 36 }: SparklineProps) {
  const step = values.length > 1 ? width / (values.length - 1) : width;
  const points = values.map((value, index) => `${(index * step).toFixed(1)},${(height - Math.min(1, Math.max(0, value / max)) * height).toFixed(1)}`).join(' ');
  return (
    <svg role="img" aria-label={label} data-testid="sparkline" width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 4 }}>
      <polyline fill="none" stroke="currentColor" strokeWidth="1.6" points={points} />
    </svg>
  );
}
