export default function UnitToggle({ unit, onChange }) {
  const nextUnit = unit === 'km' ? 'mi' : 'km'

  return (
    <div className="toggle">
      <span>Одиниці глибини: <strong>{unit === 'km' ? 'кілометри' : 'милі'}</strong></span>
      <button onClick={() => onChange(nextUnit)}>
        Перемкнути на {nextUnit === 'km' ? 'км' : 'милі'}
      </button>
    </div>
  )
}
