import './Stack.css'

// Лейаут-примітив: вишиковує дітей в рядок або колонку з відступами з токенів.
export default function Stack({
  direction = 'column',
  gap = 'md',
  align,
  justify,
  wrap = false,
  children,
}) {
  const classes = [
    'ds-stack',
    `ds-stack--${direction}`,
    `ds-stack--gap-${gap}`,
    align ? `ds-stack--align-${align}` : '',
    justify ? `ds-stack--justify-${justify}` : '',
    wrap ? 'ds-stack--wrap' : '',
  ].filter(Boolean).join(' ')

  return <div className={classes}>{children}</div>
}
