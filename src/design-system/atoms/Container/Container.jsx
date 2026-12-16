import './Container.css'

// Центрує вміст сторінки й обмежує його ширину.
export default function Container({ children }) {
  return <div className="ds-container">{children}</div>
}
