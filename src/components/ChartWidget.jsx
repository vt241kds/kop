import { Card, SegmentedControl, Stack, StatusMessage } from '../design-system'
import DistributionChart from './DistributionChart.jsx'
import { useDashboardStore } from '../store/dashboardStore.js'
import { selectChartType, selectSetChartType } from '../store/selectors.js'
import { groupByMagnitude } from '../utils/groupByMagnitude.js'
import { CHART_TYPES } from '../constants/chart.js'

export default function ChartWidget({ earthquakes, loading }) {
  const chartType = useDashboardStore(selectChartType)
  const setChartType = useDashboardStore(selectSetChartType)

  function renderContent() {
    if (loading) return <StatusMessage type="loading">Завантаження...</StatusMessage>
    if (earthquakes.length === 0) return <StatusMessage type="empty">Немає даних для графіка</StatusMessage>

    return (
      <DistributionChart
        data={groupByMagnitude(earthquakes)}
        type={chartType}
        xKey="range"
        valueKey="count"
      />
    )
  }

  return (
    <Card title="Розподіл подій за магнітудою">
      <Stack gap="md">
        <SegmentedControl
          options={CHART_TYPES}
          value={chartType}
          onChange={setChartType}
          ariaLabel="Тип графіка"
        />
        {renderContent()}
      </Stack>
    </Card>
  )
}
