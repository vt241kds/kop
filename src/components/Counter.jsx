import { useState } from 'react'
import { Button, Stack } from '../design-system'

export default function Counter({ initialValue = 0, step = 1 }) {
  const [count, setCount] = useState(initialValue)

  return (
    <Stack direction="row" gap="md" align="center">
      <Button variant="secondary" size="sm" onClick={() => setCount((prev) => prev - step)}>−</Button>
      <strong>{count}</strong>
      <Button variant="secondary" size="sm" onClick={() => setCount((prev) => prev + step)}>+</Button>
      <Button variant="ghost" size="sm" onClick={() => setCount(initialValue)}>Скинути</Button>
    </Stack>
  )
}
