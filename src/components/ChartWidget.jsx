import Widget from './Widget.jsx'
import StatusMessage from './StatusMessage.jsx'
import DistributionChart from './DistributionChart.jsx'
import ChartTypeToggle from './ChartTypeToggle.jsx'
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
    <Widget title="Розподіл подій за магнітудою">
      <ChartTypeToggle value={chartType} options={CHART_TYPES} onChange={setChartType} />
      {renderContent()}
    </Widget>
  )
}
