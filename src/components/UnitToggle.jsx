import { Button, Stack } from '../design-system'

export default function UnitToggle({ unit, onChange }) {
  const nextUnit = unit === 'km' ? 'mi' : 'km'

  return (
    <Stack direction="row" gap="md" align="center">
      <span>Одиниці глибини: <strong>{unit === 'km' ? 'кілометри' : 'милі'}</strong></span>
      <Button variant="secondary" size="sm" onClick={() => onChange(nextUnit)}>
        Перемкнути на {nextUnit === 'km' ? 'км' : 'милі'}
      </Button>
    </Stack>
  )
}
