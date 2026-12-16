import '../_shared/control.css'

// Контрольований випадаючий список. options: [{ value, label }].
export default function Select({ options, size = 'md', invalid = false, className = '', ...rest }) {
  const classes = [
    'ds-control',
    `ds-control--${size}`,
    invalid ? 'ds-control--invalid' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <select className={classes} aria-invalid={invalid || undefined} {...rest}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
