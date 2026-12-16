import './FormField.css'

// Підпис + поле вводу (children) + необов'язкове повідомлення про помилку.
export default function FormField({ label, error, children }) {
  return (
    <label className="ds-field">
      <span>{label}</span>
      {children}
      {error && <span className="ds-field__error">{error}</span>}
    </label>
  )
}
