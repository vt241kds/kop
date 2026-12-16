import './Card.css'

// Контейнер-«картка». title і actions необов'язкові, вміст — через children.
export default function Card({ title, actions, children }) {
  return (
    <section className="ds-card">
      {(title || actions) && (
        <div className="ds-card__header">
          {title && <h2 className="ds-card__title">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  )
}
