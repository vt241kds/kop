import './Grid.css'

// Адаптивна сітка: кількість колонок підлаштовується під мінімальну ширину елемента.
export default function Grid({ min = 'sm', gap = 'md', children }) {
  return <div className={`ds-grid ds-grid--min-${min} ds-grid--gap-${gap}`}>{children}</div>
}
