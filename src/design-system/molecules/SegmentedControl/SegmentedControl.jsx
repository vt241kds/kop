import Stack from '../../atoms/Stack/Stack.jsx'
import Button from '../../atoms/Button/Button.jsx'

// Перемикач одного варіанту з кількох. Побудований з Button (стан pressed).
export default function SegmentedControl({ options, value, onChange, ariaLabel }) {
  return (
    <div role="group" aria-label={ariaLabel}>
      <Stack direction="row" gap="sm">
        {options.map((option) => (
          <Button
            key={option.value}
            size="sm"
            variant="secondary"
            pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Button>
        ))}
      </Stack>
    </div>
  )
}
