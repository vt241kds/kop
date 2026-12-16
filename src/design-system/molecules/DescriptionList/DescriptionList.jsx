import './DescriptionList.css'

// Список «назва — значення». value може бути текстом або компонентом (напр. Badge).
export default function DescriptionList({ items }) {
  return (
    <dl className="ds-dl">
      {items.map((item) => (
        <div key={item.label} className="ds-dl__row">
          <dt className="ds-dl__term">{item.label}</dt>
          <dd className="ds-dl__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
