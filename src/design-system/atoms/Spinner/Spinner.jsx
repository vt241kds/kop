import './Spinner.css'

export default function Spinner({ size = 'md', label = 'Завантаження' }) {
  return <span className={`ds-spinner ds-spinner--${size}`} role="status" aria-label={label} />
}
