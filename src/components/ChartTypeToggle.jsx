export default function ChartTypeToggle({ value, options, onChange }) {
  return (
    <div className="chart-toggle" role="group" aria-label="Тип графіка">
      {options.map((option) => (
        <button
          key={option.value}
          className={option.value === value ? 'chart-toggle__btn chart-toggle__btn--active' : 'chart-toggle__btn'}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
