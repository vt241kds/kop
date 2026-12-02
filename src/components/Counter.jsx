import { useState } from 'react'

export default function Counter({ initialValue = 0, step = 1 }) {
  const [count, setCount] = useState(initialValue)

  return (
    <div className="counter">
      <button onClick={() => setCount((prev) => prev - step)}>−</button>
      <span className="counter__value">{count}</span>
      <button onClick={() => setCount((prev) => prev + step)}>+</button>
      <button onClick={() => setCount(initialValue)}>Скинути</button>
    </div>
  )
}
