export default function TextField({ label, value, onChange, placeholder }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type="text" placeholder={placeholder} value={value} onChange={onChange} />
    </label>
  )
}
