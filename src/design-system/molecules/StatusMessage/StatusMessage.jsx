import './StatusMessage.css'
import Spinner from '../../atoms/Spinner/Spinner.jsx'

// Стани даних: loading (зі спінером), error, empty.
export default function StatusMessage({ type = 'empty', children }) {
  return (
    <p className={`ds-status ds-status--${type}`}>
      {type === 'loading' && <Spinner size="sm" />}
      {children}
    </p>
  )
}
