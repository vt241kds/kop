import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  CartesianGrid, XAxis, YAxis, Tooltip,
} from 'recharts'

const CHART_VARIANTS = {
  bar: { Chart: BarChart, Series: Bar, seriesProps: { fill: 'var(--color-primary)' } },
  line: { Chart: LineChart, Series: Line, seriesProps: { stroke: 'var(--color-primary)', strokeWidth: 2 } },
}

export default function DistributionChart({ data, type, xKey, valueKey }) {
  const { Chart, Series, seriesProps } = CHART_VARIANTS[type]

  return (
    <ResponsiveContainer width="100%" height={280}>
      <Chart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey={xKey} stroke="var(--color-text-muted)" />
        <YAxis allowDecimals={false} stroke="var(--color-text-muted)" />
        <Tooltip
          contentStyle={{ background: 'var(--color-surface)', border: 'var(--border-width) solid var(--color-border)', color: 'var(--color-text)' }}
          cursor={{ fill: 'var(--color-surface-hover)' }}
        />
        <Series dataKey={valueKey} name="Подій" {...seriesProps} />
      </Chart>
    </ResponsiveContainer>
  )
}
