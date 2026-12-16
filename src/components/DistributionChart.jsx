import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  CartesianGrid, XAxis, YAxis, Tooltip,
} from 'recharts'

const CHART_VARIANTS = {
  bar: { Chart: BarChart, Series: Bar, seriesProps: { fill: 'var(--link)' } },
  line: { Chart: LineChart, Series: Line, seriesProps: { stroke: 'var(--link)', strokeWidth: 2 } },
}

export default function DistributionChart({ data, type, xKey, valueKey }) {
  const { Chart, Series, seriesProps } = CHART_VARIANTS[type]

  return (
    <ResponsiveContainer width="100%" height={280}>
      <Chart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey={xKey} stroke="var(--muted)" />
        <YAxis allowDecimals={false} stroke="var(--muted)" />
        <Tooltip
          contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
          cursor={{ fill: 'var(--hover)' }}
        />
        <Series dataKey={valueKey} name="Подій" {...seriesProps} />
      </Chart>
    </ResponsiveContainer>
  )
}
